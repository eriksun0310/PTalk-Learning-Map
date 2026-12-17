import type { GuideContent } from "./types";
import { gojuon } from "./gojuon";
import { n5Vocabulary } from "./n5-vocabulary";
import { japaneseRoadmap } from "./japanese-roadmap";
import { appComparison } from "./japanese-app-comparison";
import { travelJapanese } from "./travel-japanese";

/** key 對應 data/guides.json 的 slug（測試會檢查一一對應） */
export const guideContent: Record<string, GuideContent> = {
  gojuon,
  "n5-vocabulary": n5Vocabulary,
  "japanese-roadmap": japaneseRoadmap,
  "japanese-app-comparison": appComparison,
  "travel-japanese": travelJapanese,
};
