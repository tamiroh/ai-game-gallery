import { compose } from "./field";

self.onmessage = (e: MessageEvent<number>) => {
  const clip = compose(e.data);
  self.postMessage(clip, { transfer: [clip.left.buffer, clip.right.buffer] });
};
