# PTalk 學習地圖 SEO／AEO 計畫

> 建立：2026-12-17。範圍：`ptalklearnweb`（主站）與 5 個周邊網站。

## 目標

**一句話：讓搜尋「五十音、N5 單字、日文 App 推薦」的台灣人，找到 PTalk 並按下載。**

| 指標 | 現況（2026-12-17） | 30 天目標 | 90 天目標 |
| --- | --- | --- | --- |
| Google 已收錄頁面 | 未知，需看 Search Console | 全部 17 頁已提交，10 頁以上收錄 | 17 頁全部收錄 |
| 非品牌搜尋曝光 | 無資料 | 開始有曝光 | 每月 1,000 次 |
| 官網下載點擊 | 沒有追蹤 | 取得完整一個月基準 | 比基準高 50% |
| App Store「五十音」名次 | 前 97 筆沒有 | 進入結果 | 前 50 |
| App Store「背日文單字」名次 | 壽司日檢第 25 | 前 20 | 前 10 |
| AI 回答提到 PTalk（固定 20 題） | 尚未測量 | 建立基準 | 至少 3 題提到 |

目標值是方向，不是保證。30 天後有真實數據時要重訂。名次以 iTunes Search API 量測，與手機實際結果可能不同。

## 要改的項目

### A. 主站（本次完成）

| # | 改什麼 | 檔案 | 為什麼 |
| --- | --- | --- | --- |
| A1 | 10 款 App 的搜尋標題與描述，放入使用者會搜的詞 | `data/app-seo.ts`、`app/apps/[id]/page.tsx` | 「○○ 介紹」沒有人會搜 |
| A2 | 首頁標題；「全部免費」改為「免費下載」 | `app/layout.tsx`、`components/HomePage.tsx` | 和買斷、訂閱說明矛盾 |
| A3 | App 頁顯示商店名稱，並寫入結構化資料 | `data/app-seo.ts`、`lib/seo.ts` | 官網名與商店名不同，搜尋引擎難以對應 |
| A4 | 每款 App 的直接回答與常見問題（頁面可見文字） | `data/app-seo.ts` | 讓人和 AI 都能直接取得答案 |
| A5 | 修正「先別下載」的錯誤內容 | `data/apps.json` | 壽司口說把適合的人列成不適合 |
| A6 | 5 篇攻略與列表頁 | `app/guides/`、`content/guides/`、`data/guides/` | 原本沒有可被搜到的內容 |
| A7 | 首頁、選單、頁尾、App 頁互相連結 | `components/` | 讓攻略被找到並導向下載 |
| A8 | 下載點擊事件與來源標記 | `components/Analytics.tsx`、`data/stores.ts`、`app/go/[id]/route.ts` | 沒有追蹤就無法判斷成效 |
| A9 | iPhone Safari 的 App 下載橫幅 | `app/apps/[id]/page.tsx` | 減少下載步驟 |
| A10 | 桌機 QR Code | `components/QrCode.tsx` | 桌機訪客無法直接安裝 |
| A11 | Search Console／Bing 驗證碼欄位 | `app/layout.tsx` | 填入環境變數即可驗證 |
| A12 | sitemap、分享圖、測試、README | 對應檔案 | 保持一致 |

### B. 周邊網站（各自的 `feat/link-learning-map` 分支）

| 網站 | 改什麼 |
| --- | --- |
| `ptalkbusinessweb` | 頁尾、產品頁、App 頁連到學習地圖 |
| `kokoweb` | 修正指到錯誤網址的 canonical，加連結 |
| `pizzatoeicweb`、`lockweb`、`ninbatoWeb` | 補 canonical、標題、描述與連結 |

`jlpt5minweb`、`roosterheroweb` 在這台電腦找不到原始碼，未處理。

### C. 需要帳號，只能由你操作

1. 合併分支並部署（主站先，周邊網站後）。
2. 買正式網域並綁到 Vercel，設定 `NEXT_PUBLIC_SITE_URL`，把 `*.vercel.app` 轉到正式網域。
3. （2026-12-17 已完成）GA4 資源「PTalk 學習地圖」，評估 ID 在 `app/layout.tsx`，隱私權政策已補上說明。
4. Search Console 與 Bing：設定 `GOOGLE_SITE_VERIFICATION`、`BING_SITE_VERIFICATION`，部署後提交 sitemap。
5. App Store Connect 產生活動連結，把其中的 `pt` 值設為 `APPLE_PROVIDER_TOKEN`。
6. App Store 行銷網址與 Google Play 網站改成 `<網域>/apps/<id>`；隱私權網址不要動。

### D. 上線後的例行工作

| 頻率 | 工作 |
| --- | --- |
| 每週 | 2–3 支短影音（YouTube Shorts、Threads、IG），連結用 `/go/<id>?from=shorts` 這類格式 |
| 每週 | 看下載點擊與 Search Console 查詢字 |
| 每兩週 | 依查詢字更新一篇既有攻略，或新增一篇；不要大量生成 |
| 每月 | 用下面 20 題問 ChatGPT、Gemini、Perplexity，記錄是否提到 PTalk |
| 每季 | 重新查核「日文 App 怎麼選」的競品資料 |

## AI 能見度追蹤題目

1. 推薦背五十音的 App
2. 五十音怎麼背最快
3. 有沒有用中文諧音背五十音的方法
4. 平假名長得很像的字怎麼分
5. 推薦背日文單字的 App
6. 日檢 N5 單字有哪些
7. 有沒有玩遊戲背日文單字的 App
8. 日檢單字 App 免費的有哪些
9. 零基礎自學日文的順序
10. 日文自學到 N3 要怎麼規劃
11. 日文聽力練習 App 推薦
12. 日文文法練習 App 推薦
13. 日文口說練習 App 推薦
14. 去日本旅遊要會哪些日文
15. 日文手寫練習 App 推薦
16. 台灣人做的日文學習 App
17. 多益單字 App 推薦
18. 多益聽力練習 App 推薦
19. 讀書時鎖手機的 App
20. PTalk 是什麼

## 刻意不做

- **`llms.txt`、FAQPage 標記**：Google 表示 AI 搜尋不使用 `llms.txt`；FAQ 搜尋結果已於 2026 年 5 月停用。
- **評分標記**：不把商店評分寫進結構化資料。
- **公開全部諧音句**：只放 App 內免費的あ行、か行 10 句，其餘是付費內容。
- **重複的教學文**：商務站已有「五十音手寫」「N5 單字怎麼背」「聽力怎麼練」，主站只做不重疊的對照表、單字表、路線、比較與旅遊句。

## 商店「網站」欄位（2026-12-17）

商店的網站欄位指向本站的 App 介紹頁。**`public/app-ads.txt` 不能刪**：AdMob 會到商店填的網站根目錄找這個檔案。換正式網域時，新網域根目錄也要有，並一起更新商店欄位。

| App | 新網址（`https://p-talk-learning-map.vercel.app` 之後） | Google Play | App Store 行銷 URL | 原本的網址 |
| --- | --- | --- | --- | --- |
| 諧音五十音 | `/apps/kana5min` | 已改 | 下次送新版時改 | `https://ptalkbusinessweb.vercel.app/` |
| 壽司轉珠 | `/apps/sushitower` | 已改 | 下次送新版時改 | `https://ptalkbusinessweb.vercel.app/` |
| 日日一字 | `/apps/hitofude` | 已改 | 下次送新版時改 | `https://ptalkbusinessweb.vercel.app/` |
| 壽司日檢 | `/apps/sushijp` | 已改 | 下次送新版時改 | `https://jlpt5minweb.vercel.app` |
| 忍者信鴿 | `/apps/ninja-pigeon` | 已改 | 下次送新版時改 | `https://ninbato-web.vercel.app` |
| KOKO | `/apps/koko` | 已改 | 下次送新版時改 | `https://kokoweb-two.vercel.app/` |
| 披薩多益 | `/apps/pizzatoeic` | 已改 | 下次送新版時改 | `https://pizzatoeicweb-pearl.vercel.app/` |
| 公雞超人 | `/apps/rooster-hero` | 已改 | 下次送新版時改 | `https://roosterheroweb-ten.vercel.app/` |
| Lock In | `/apps/lockin` | 審查中，通過後改 | 2.9 審查中，再下一版改 | `https://lockweb-8fd2.vercel.app/` |
| 壽司口說 | `/apps/sushispeak` | 審查中，通過後改 | 1.0 審查中，再下一版改 | 未查 |

App Store 已上架的版本會鎖住行銷 URL，只有新版本能改。支援 URL 與隱私權政策網址不要動。
