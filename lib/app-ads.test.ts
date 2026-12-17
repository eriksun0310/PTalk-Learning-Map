import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

// 商店的「網站」欄位指向本站，AdMob 會到本站根目錄找 app-ads.txt；刪掉會影響各 App 的廣告收入
it("app-ads.txt 存在且為 PTalk 的 AdMob 發布商 ID", () => {
  expect(readFileSync("public/app-ads.txt", "utf8")).toContain("google.com, pub-7018554061213551, DIRECT, f08c47fec0942fa0");
});
