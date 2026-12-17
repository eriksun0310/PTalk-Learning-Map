import guidesJson from "@/data/guides.json";

export type GuideMeta = {
  slug: string;
  title: string;
  /** 列表、麵包屑與分享圖用的短標題 */
  short: string;
  description: string;
  published: string;
  updated: string;
  /** 文末推薦的 App id，第一個是主推 */
  apps: string[];
};

export const guides = guidesJson as GuideMeta[];

export function getGuide(slug: string): GuideMeta | undefined {
  return guides.find((g) => g.slug === slug);
}

export function guidesForApp(appId: string): GuideMeta[] {
  return guides.filter((g) => g.apps.includes(appId));
}
