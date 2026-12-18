const dictionary = new Uint32Array(16384);
function signature(data: Uint8Array, i: number) {
  return data[i] | (data[i + 1] << 8) | (data[i + 2] << 16) | (data[i + 3] << 24);
}
function span(data: Uint8Array, n: number, len: number) {
  while (len >= 255) {
    data[n++] = 255;
    len -= 255;
  }
  data[n++] = len;
  return n;
}
export function encodeBytes(src: Uint8Array, length: number, out: Uint8Array) {
  dictionary.fill(0);
  let p = 0,
    base = 0,
    n = 0,
    skipped = 0;
  while (p + 4 <= length) {
    const code = signature(src, p);
    const key = Math.imul(0x9e3779b1, code) >>> 18;
    const previous = dictionary[key];
    dictionary[key] = p;
    const jump = p - previous;
    if (!jump || jump > 65535 || signature(src, previous) !== code) {
      p += 3 + (skipped++ >> 6);
      continue;
    }
    let i = p;
    while (i > base && i > jump && src[i - 1] === src[i - 1 - jump]) i--;
    let end = p + 4;
    while (end < length && src[end] === src[end - jump]) end++;
    n = span(out, n, i - base);
    for (let j = base; j < i; j++) out[n++] = src[j];
    out[n++] = jump;
    out[n++] = jump >> 8;
    n = span(out, n, end - i - 4);
    base = p = end;
    skipped = 0;
  }
  if (base < length) {
    n = span(out, n, length - base);
    for (let j = base; j < length; j++) out[n++] = src[j];
  }
  return n;
}
export function decodeBytes(data: Uint8Array, scratch: Uint8Array) {
  let i = 0,
    j = 0;
  while (i < data.length) {
    let size = 0,
      b: number;
    do {
      b = data[i++];
      size += b;
    } while (b === 255);
    for (let q = 0; q < size; q++) scratch[j++] = data[i++];
    if (i === data.length) break;
    const jump = data[i++] | (data[i++] << 8);
    size = 4;
    do {
      b = data[i++];
      size += b;
    } while (b === 255);
    const start = j - jump;
    for (let q = 0; q < size; q++) scratch[j++] = scratch[start + q];
  }
}
