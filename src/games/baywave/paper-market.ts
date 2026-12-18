import { mailSquare } from "./mail-square";
import { usedBookMarket } from "./used-books";
import { Grounds } from "./grounds";
import type { Scenery } from "./scenery";
import { moonPost } from "./square-sites";
import { moonBook } from "./moon-book";
export function paperMarket(s: Scenery) {
  const g = new Grounds(s, moonPost.x - 12.731, moonPost.z);
  const update = moonBook(g);
  usedBookMarket(g);
  mailSquare(g);
  g.finish(576);
  return update;
}
