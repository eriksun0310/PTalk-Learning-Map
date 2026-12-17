import { describe, expect, it } from "vitest";
import { guideContent } from "../content/guides";
import { appSeo } from "../data/app-seo";
import { androidUrl, campaignOf, iosUrl } from "../data/stores";
import { apps, getApp } from "./apps";
import { guides } from "./guides";
import { appTitle } from "./seo";

describe("攻略", () => {
  it("清單與內容一一對應，推薦的 App 都存在", () => {
    expect(Object.keys(guideContent).sort()).toEqual(guides.map((g) => g.slug).sort());
    for (const g of guides) for (const id of g.apps) expect(getApp(id), `${g.slug}:${id}`).toBeDefined();
  });

  it("段落 id 不重複，且來源標記符合格式", () => {
    for (const g of guides) {
      const ids = guideContent[g.slug].sections.map((s) => s.id);
      expect(new Set(ids).size, g.slug).toBe(ids.length);
      expect(campaignOf(`guide-${g.slug}`)).toBe(`guide-${g.slug}`);
    }
  });
});

describe("App 搜尋文字", () => {
  it("每款 App 都有，標題不重複", () => {
    expect(Object.keys(appSeo).sort()).toEqual(apps.map((a) => a.id).sort());
    expect(new Set(apps.map(appTitle)).size).toBe(apps.length);
  });
});

describe("商店連結來源", () => {
  it("不合格的來源改成 web", () => {
    expect(campaignOf("a&b=1")).toBe("web");
    expect(campaignOf(null)).toBe("web");
  });

  it("Google Play 帶 referrer；沒有來源時是乾淨網址", () => {
    const url = new URL(androidUrl("sushijp", "qr")!);
    expect(new URLSearchParams(url.searchParams.get("referrer")!).get("utm_campaign")).toBe("qr");
    expect(androidUrl("sushijp")).not.toContain("referrer");
  });

  it("App Store 有 provider token 才加活動參數", () => {
    delete process.env.APPLE_PROVIDER_TOKEN;
    expect(iosUrl("sushijp", "qr")).not.toContain("?");
    process.env.APPLE_PROVIDER_TOKEN = "123";
    expect(iosUrl("sushijp", "qr")).toContain("pt=123&ct=qr&mt=8");
    delete process.env.APPLE_PROVIDER_TOKEN;
  });
});
