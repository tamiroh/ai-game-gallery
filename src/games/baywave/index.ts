import thumbnail from "./assets/thumbnail.webp?url";
import type { GameDefinition } from "../../lib/games";

export default {
  title: "Baywave",
  description:
    "Explore Hibiki by road, rail, sea and air. Follow the coast to the city lights and the mountains beyond. Collect 54 sounds along the way.",
  thumbnail,
  model: "GPT 6.3 Astra (persistent)",
  creationMinutes: 1214.3,
} satisfies GameDefinition;
