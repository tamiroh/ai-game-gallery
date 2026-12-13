import type { Reel } from "./memory";

type Print = HTMLCanvasElement | Blob;
const roll = new Map<Reel, Print>();
let library: Promise<IDBDatabase | undefined> | undefined;
let discard = false;

function open() {
  return (library ??= new Promise<IDBDatabase | undefined>((finish) => {
    try {
      const request = indexedDB.open("baywave.side-b", 1);
      request.onupgradeneeded = () => request.result.createObjectStore("frames", { keyPath: "reel" });
      request.onblocked = request.onerror = () => finish(undefined);
      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => db.close();
        const list = db.transaction("frames").objectStore("frames").getAll();
        list.onerror = () => finish(db);
        list.onsuccess = () => {
          if (!discard) {
            for (const row of list.result) {
              if (!row || roll.has(row.reel)) continue;
              if (row.image instanceof ArrayBuffer) {
                roll.set(row.reel, new Blob([row.image], { type: "image/jpeg" }));
              } else if (row.image instanceof Blob && row.image.type === "image/jpeg") {
                roll.set(row.reel, row.image);
              }
            }
          }
          finish(db);
        };
      };
    } catch {
      finish(undefined);
    }
  }));
}

async function write(change: (store: IDBObjectStore) => void) {
  try {
    const db = await open();
    if (db) change(db.transaction("frames", "readwrite").objectStore("frames"));
  } catch {}
}

export function clearFilm() {
  discard = true;
  roll.clear();
  void write((store) => store.clear());
}

export async function visitFilm(room: Reel, ready: (image?: Print) => void) {
  await open();
  ready(roll.get(room));
}

export function expose(room: Reel, view: HTMLCanvasElement) {
  if (!view.width || !view.height) return;
  const frame = document.createElement("canvas");
  const ctx = frame.getContext("2d", { alpha: false });
  if (!ctx) return;
  const scale = Math.min(352 / view.width, 280 / view.height);
  frame.width = Math.max(1, Math.round(view.width * scale));
  frame.height = Math.max(1, Math.round(view.height * scale));
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(view, 0, 0, frame.width, frame.height);
  roll.set(room, frame);
  frame.toBlob(
    async (image) => {
      if (!image || roll.get(room) !== frame) return;
      roll.set(room, image);
      const bytes = await image.arrayBuffer().catch(() => undefined);
      if (!bytes) return;
      void write((store) => {
        if (roll.get(room) === image) store.put({ reel: room, image: bytes });
      });
    },
    "image/jpeg",
    0.83,
  );
}
