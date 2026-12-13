import { morning } from "./morning";
import { archive } from "./archive";
import { apartment } from "./apartment";
import { atrium } from "./atrium";
import { garden } from "./garden";
import { crossing } from "./crossing";
import { laundry } from "./laundry";
import { line } from "./line";
import { coach } from "./coach";
import { orchard } from "./orchard";
import { pool } from "./pool";
import { platform } from "./platform";
import { shoal } from "./shoal";
import { theatre } from "./theatre";
import { signal } from "./signal";
import { relay } from "./relay";
import { shore } from "./shore";
import type { Stage } from "./stage";
import type { Reel } from "./memory";

const decks: Record<Reel, (s: Stage) => void> = {
  morning,
  archive,
  apartment,
  atrium,
  garden,
  crossing,
  laundry,
  line,
  coach,
  orchard,
  pool,
  platform,
  shoal,
  theatre,
  signal,
  relay,
  shore,
};

export function develop(s: Stage) {
  decks[s.reel](s);
}
