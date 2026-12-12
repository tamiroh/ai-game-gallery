import thumbnail from "./thumbnail.webp?url";
import type { GameDefinition } from "../../lib/games";

export default {
  title: "Sunwake",
  description:
    "Fly a scarlet racer across the Azure Isles. Thread golden rings and roll to the beat as the sky turns from blue to starlight.",
  thumbnail,
  model: "GPT-6",
  creationMinutes: 34,
} satisfies GameDefinition;
