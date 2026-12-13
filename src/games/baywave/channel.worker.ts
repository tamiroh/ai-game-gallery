import { waterways } from "./channel";

const grid = waterways();
self.postMessage(grid, { transfer: [grid.buffer] });
