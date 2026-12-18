import { encodeBytes, decodeBytes } from "./mesh-stream";
import type { BufferAttribute, BufferGeometry, TypedArray } from "three";

type Kind = "indices" | "tint" | "buffer" | "position" | "axes" | "raw";
type Chunk = {
  target: BufferAttribute;
  kind: Kind;
  bytes: Uint8Array;
  length: number;
  empty: TypedArray;
  source?: TypedArray;
};
export type PackedMesh = Chunk[];
type Indices = Uint16Array | Uint32Array;

const palette = new Int32Array(256);
const slot = (x: number) => Math.imul(x ^ (x >>> 15), 0x9e3779b1) >>> 24;
const words = (a: TypedArray) => new Uint32Array(a.buffer, a.byteOffset, a.byteLength / 4);

const quad = 254,
  literal = 255;
function read(data: Uint8Array, i: number) {
  return (data[i] << 24) | (data[i + 1] << 16) | (data[i + 2] << 8) | data[i + 3];
}
function write(data: Uint8Array, i: number, x: number) {
  data[i] = x >>> 24;
  data[i + 1] = x >>> 16;
  data[i + 2] = x >>> 8;
  data[i + 3] = x;
  return i + 4;
}
function indices(source: Indices, dst: Uint8Array) {
  let n = 0,
    prev = -1;
  for (let i = 0; i < source.length;) {
    const a = source[i++],
      d = a - prev;
    if (
      d === 1 &&
      source[i] === a + 1 &&
      source[i + 1] === a + 2 &&
      source[i + 2] === a &&
      source[i + 3] === a + 2 &&
      source[i + 4] === a + 3
    ) {
      dst[n++] = quad;
      prev = a + 3;
      i += 5;
      continue;
    }
    if (d >= -127 && d <= 126) dst[n++] = d + 127;
    else {
      dst[n++] = literal;
      n = write(dst, n, a);
    }
    prev = a;
  }
  return n;
}

function restoreIndices(data: Uint8Array, out: Indices) {
  let j = 0,
    prev = -1;
  for (let i = 0; i < data.length;) {
    const d = data[i++];
    if (d === quad) {
      out[j++] = prev + 1;
      out[j++] = prev + 2;
      out[j++] = prev + 3;
      out[j++] = prev + 1;
      out[j++] = prev + 3;
      out[j++] = prev + 4;
      prev += 4;
    } else {
      if (d === literal) {
        prev = read(data, i) >>> 0;
        i += 4;
      } else prev += d - 127;
      out[j++] = prev;
    }
  }
}

function runs(a: TypedArray, dst: Uint8Array) {
  const src = words(a),
    stride = a.BYTES_PER_ELEMENT;
  let n = 0;
  for (let i = 0; i < src.length;) {
    const x = src[i],
      y = src[i + 1];
    let count = 1;
    i += stride;
    while (i < src.length && src[i] === x && (stride === 1 || src[i + 1] === y) && count < 255) {
      i += stride;
      count++;
    }
    dst[n++] = count;
    n = write(dst, n, x);
    if (stride === 2) {
      n = write(dst, n, y);
    }
  }
  return n;
}

function restoreRuns(data: Uint8Array, out: TypedArray) {
  const dst = words(out),
    wide = out.BYTES_PER_ELEMENT === 2;
  let j = 0;
  for (let i = 0; i < data.length;) {
    const count = data[i++],
      a = read(data, i);
    i += 4;
    if (wide) {
      const b = read(data, i);
      i += 4;
      for (let k = 0; k < count; k++) {
        dst[j++] = a;
        dst[j++] = b;
      }
    } else {
      for (let k = 0; k < count; k++) dst[j++] = a;
    }
  }
}

const recent = new Int16Array(12);
function axes(src: Int16Array, out: Uint8Array) {
  recent.fill(0);
  let n = 0;
  for (let i = 0; i < src.length;) {
    const tag = n++;
    let flags = 0;
    for (let a = 0; a < 12; a += 4) {
      const v = src[i++];
      if (v === recent[a]) continue;
      if (v === recent[a + 1]) flags |= 1 << (a >> 1);
      else if (v === recent[a + 2]) flags |= 2 << (a >> 1);
      else {
        flags |= 3 << (a >> 1);
        recent[a + 2] = recent[a + 1];
        recent[a + 1] = recent[a];
        recent[a] = v;
        out[n++] = v;
        out[n++] = v >> 8;
      }
    }
    out[tag] = flags;
  }
  return n;
}
function restoreAxes(data: Uint8Array, out: Int16Array) {
  recent.fill(0);
  let j = 0;
  for (let i = 0; i < data.length;) {
    const flags = data[i++];
    for (let a = 0; a < 12; a += 4) {
      const index = (flags >> (a >> 1)) & 3;
      if (index !== 3) out[j++] = recent[a + index];
      else {
        recent[a + 2] = recent[a + 1];
        recent[a + 1] = recent[a];
        recent[a] = data[i++] | (data[i++] << 8);
        out[j++] = recent[a];
      }
    }
  }
}

function positions(array: TypedArray, dst: Uint8Array) {
  palette.fill(0);
  const src = words(array);
  let n = 0;
  for (let i = 0; i < src.length; i++) {
    const x = src[i] | 0;
    const h = slot(x);
    if (h !== literal && palette[h] === x) dst[n++] = h;
    else {
      dst[n++] = literal;
      n = write(dst, n, x);
      palette[h] = x;
    }
  }
  return n;
}
function restorePositions(data: Uint8Array, out: TypedArray) {
  palette.fill(0);
  const dst = words(out);
  let j = 0;
  for (let i = 0; i < data.length;) {
    const h = data[i++];
    if (h === literal) {
      const x = read(data, i);
      i += 4;
      dst[j++] = x;
      palette[slot(x)] = x;
    } else dst[j++] = palette[h];
  }
}
function reserve(available: Uint8Array, length: number) {
  return available.length >= length ? available : new Uint8Array(Math.ceil(length / 65536) * 65536);
}
const bytesOf = (a: TypedArray) => new Uint8Array(a.buffer, a.byteOffset, a.byteLength);

export class MeshStorage {
  private work: Uint8Array = new Uint8Array(0);
  private block: Uint8Array = new Uint8Array(0);
  defer(geometry: BufferGeometry) {
    const data = this.pack(geometry);
    if (!data) return;
    restore(data);
    for (const { target } of data) target.onUpload(discard);
  }
  pack(geometry: BufferGeometry, far?: BufferGeometry) {
    const { position, tint, normal, uv } = geometry.attributes;
    if (position.count < 768) return;
    const chunks: PackedMesh = [];
    const add = (target: BufferAttribute, kind: Kind) => {
      const a = target.array;
      if (!a.length) return;
      const size = kind === "indices" ? a.length * 5 : Math.ceil(a.byteLength * 1.25) + 2;
      this.work = reserve(this.work, size);
      let length = 0;
      let out = this.work;
      let n: number;
      if (kind === "axes") n = axes(a as Int16Array, out);
      else if (kind === "position") n = positions(a, out);
      else if (kind === "buffer") n = encodeBytes(bytesOf(a), a.byteLength, out);
      else {
        length = kind === "indices" ? indices(a as Indices, this.work) : runs(a, this.work);
        if (length > a.byteLength) n = length;
        else {
          out = this.block = reserve(this.block, length + Math.ceil(length / 255) + 1);
          n = encodeBytes(this.work, length, out);
        }
      }
      const empty = emptyLike(a);
      chunks.push(
        lazy(
          n > a.byteLength * 0.887
            ? { target, kind: "raw", bytes: bytesOf(a), length: 0, empty }
            : { target, kind, bytes: out.slice(0, n), length, empty },
        ),
      );
    };
    add(tint as BufferAttribute, "tint");
    add(normal as BufferAttribute, "buffer");
    add(uv as BufferAttribute, "buffer");
    if (position.array instanceof Int16Array) add(position as BufferAttribute, "axes");
    else if (position.array instanceof Float32Array) add(position as BufferAttribute, "position");
    if (geometry.index) add(geometry.index, "indices");
    if (far?.index) add(far.index, "indices");
    return chunks.length ? chunks : undefined;
  }
}
let unpacked: Uint8Array = new Uint8Array(0);
function expand({ target, kind, empty, bytes, length }: Chunk) {
  const ctor = empty.constructor as {
    new (length: number): TypedArray;
    new (data: ArrayBufferLike, offset: number, n: number): TypedArray;
  };
  if (kind === "raw") return new ctor(bytes.buffer, bytes.byteOffset, target.count * target.itemSize);
  const out = new ctor(target.count * target.itemSize);
  if (kind === "axes") restoreAxes(bytes, out as Int16Array);
  else if (kind === "position") restorePositions(bytes, out);
  else if (kind === "buffer") decodeBytes(bytes, bytesOf(out));
  else {
    unpacked = reserve(unpacked, length);
    const stream = unpacked.subarray(0, length);
    decodeBytes(bytes, stream);
    if (kind === "indices") restoreIndices(stream, out as Indices);
    else restoreRuns(stream, out);
  }
  return out;
}

function lazy(chunk: Chunk) {
  chunk.source = chunk.empty;
  Object.defineProperty(chunk.target, "array", {
    configurable: true,
    enumerable: true,
    get: () => (chunk.source ??= expand(chunk)),
    set: (value: TypedArray) => {
      chunk.source = value;
    },
  });
  return chunk;
}
export function restore(chunks: PackedMesh) {
  for (const chunk of chunks) chunk.source = undefined;
}
export function release(chunks: PackedMesh) {
  for (const chunk of chunks) chunk.source = chunk.empty;
}
const blank = new Map<TypedArray["constructor"], TypedArray>();
function emptyLike(a: TypedArray) {
  let out = blank.get(a.constructor);
  if (!out) blank.set(a.constructor, (out = a.slice(0, 0)));
  return out;
}
export function uploaded(this: BufferAttribute) {
  this.array = emptyLike(this.array);
}

function discard(this: BufferAttribute) {
  Object.defineProperty(this, "array", { writable: true, value: emptyLike(this.array) });
}
