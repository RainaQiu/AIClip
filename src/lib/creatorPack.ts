import { type CreatorPack, type Moment, type Platform } from "@/lib/types";

export function generateCreatorPack(moment: Moment, platform: Platform): CreatorPack {
  return moment.creatorPacks[platform];
}

