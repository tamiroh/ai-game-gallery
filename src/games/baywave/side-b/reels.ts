import { lowtide } from "./lowtide";
import { darkroom } from "./darkroom";
import { market } from "./market";
import { corridor } from "./corridor";
import { pendulum } from "./pendulum";
import { guide } from "./lantern";
import { sender } from "./sender";
import { flight } from "./flight";
import { press } from "./press";
import { globe } from "./globe";
import { solstice } from "./solstice";
import { shop } from "./shop";
import { sounder } from "./sounder";
import { tide } from "./tide";
import { kettle } from "./kettle";
import { estate } from "./estate";
import { post } from "./post";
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
  lowtide,
  darkroom,
  market,
  corridor,
  pendulum,
  sender,
  flight,
  press,
  globe,
  solstice,
  shop,
  sounder,
  tide,
  kettle,
  estate,
  post,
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
  guide(s);
}
