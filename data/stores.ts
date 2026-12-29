/**
 * 各 App 的商店連結與上架狀態。
 * released=false 的 App 在網站上顯示「即將上架」，不放下載按鈕。
 * 審核通過後：補上 iosId（若還是空字串）並把 released 改成 true。
 * 只有 Android 先上架時：released 改 true、加 iosPending: true；iPhone 通過後拿掉 iosPending。
 */
export type StoreInfo = {
  /** App Store 數字 id；空字串＝尚未取得 */
  iosId: string;
  /** Google Play 套件名稱 */
  androidPackage: string;
  released: boolean;
  /** iPhone 版還在審核（只有 Android 已上架）；true 時不給 App Store 連結 */
  iosPending?: boolean;
};

export const stores: Record<string, StoreInfo> = {
  kana5min: {
    iosId: "6827398112",
    androidPackage: "com.ptalk.kana5min",
    released: true, // Google Play 2026-11-06、App Store 2026-11 已上架
  },
  sushitower: {
    iosId: "6829225447",
    androidPackage: "com.ptalk.kaitensushi",
    released: true, // Google Play 2026-11-06、App Store 已上架
  },
  sushijp: {
    iosId: "6774095306",
    androidPackage: "com.ptalk.sushijp",
    released: true,
  },
  "ninja-pigeon": {
    iosId: "6782623839",
    androidPackage: "com.ptalk.ninjapigeon",
    released: true,
  },
  hitofude: {
    iosId: "6799118226",
    androidPackage: "com.ptalk.hitofude",
    released: true,
  },
  koko: {
    iosId: "6790465413",
    androidPackage: "com.ptalk.koko",
    released: true,
  },
  pizzatoeic: {
    iosId: "6790264861",
    androidPackage: "com.ptalk.pizzatoeic",
    released: true,
  },
  "rooster-hero": {
    iosId: "6792789892",
    androidPackage: "com.ptalk.roosterhero",
    released: true,
  },
  lockin: {
    iosId: "6789834810",
    androidPackage: "com.ptalk.lock",
    released: true, // Google Play 2026-12 上架
  },
  sushispeak: {
    iosId: "6831479919",
    androidPackage: "com.ptalk.sushispeak",
    released: true, // App Store、Google Play 2026-12 已上架
  },
};

/** 來源標記只留小寫英數與連字號，最長 30 字；不合格就當作 web */
export function campaignOf(raw: string | null | undefined): string {
  return raw && /^[a-z0-9-]{1,30}$/.test(raw) ? raw : "web";
}

/**
 * App Store 連結。給 campaign 且有設定 APPLE_PROVIDER_TOKEN（App Store Connect 產生的 pt 值）時，
 * 加上活動參數，下載來源會出現在 App Analytics。
 */
export function iosUrl(id: string, campaign?: string): string | null {
  const s = stores[id];
  if (!s || !s.iosId || s.iosPending) return null;
  const base = `https://apps.apple.com/app/id${s.iosId}`;
  const pt = process.env.APPLE_PROVIDER_TOKEN;
  return campaign && pt ? `${base}?${new URLSearchParams({ pt, ct: campaign, mt: "8" })}` : base;
}

/** Google Play 連結。給 campaign 時加上 referrer，來源會出現在 Play Console。 */
export function androidUrl(id: string, campaign?: string): string | null {
  const s = stores[id];
  if (!s || !s.androidPackage) return null;
  const base = `https://play.google.com/store/apps/details?id=${s.androidPackage}`;
  if (!campaign) return base;
  const referrer = new URLSearchParams({
    utm_source: "ptalk-map",
    utm_medium: "website",
    utm_campaign: campaign,
  }).toString();
  return `${base}&referrer=${encodeURIComponent(referrer)}`;
}

export function isReleased(id: string): boolean {
  return Boolean(stores[id]?.released);
}
