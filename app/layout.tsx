import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Noto_Sans_TC } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { apps } from "@/lib/apps";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const noto = Noto_Sans_TC({
  variable: "--font-noto",
  weight: ["400", "500", "700", "900"],
  display: "swap",
  preload: false,
});

const plex = IBM_Plex_Mono({
  variable: "--font-plex",
  weight: ["500"],
  subsets: ["latin"],
  display: "swap",
});

const jpCount = apps.filter((a) => a.language === "jp").length;
const enCount = apps.filter((a) => a.language === "en").length;
const supportCount = apps.filter((a) => a.language === "none").length;
const HOME_TITLE = "日文學習 App 推薦：五十音、日檢、會話與多益｜PTalk 學習地圖";
const DESCRIPTION = `PTalk 是台灣團隊開發的語言學習 App 系列，共 ${apps.length} 款：日文 ${jpCount} 款（零基礎到 N1）、英文多益 ${enCount} 款、學習輔助 ${supportCount} 款。回答一個問題，告訴你現在該下載哪一款。`;

// 評估 ID 本來就公開在網頁裡。只在 Vercel 正式站載入，本機與預覽版不會混進數據
const GA_ID =
  process.env.NEXT_PUBLIC_GA_ID ?? (process.env.VERCEL_ENV === "production" ? "G-BJPK5NHG9Y" : undefined);

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s｜${SITE_NAME}`,
  },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    ...(process.env.BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
      : {}),
  },
  openGraph: {
    type: "website",
    locale: "zh_TW",
    siteName: SITE_NAME,
    title: HOME_TITLE,
    description: DESCRIPTION,
    url: "/",
    images: ["/og/default.png"],
  },
  twitter: { card: "summary_large_image", images: ["/og/default.png"] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant" className={`${noto.variable} ${plex.variable}`}>
      <body className="flex min-h-screen flex-col font-sans text-ink antialiased">
        {children}
        <Analytics gaId={GA_ID} />
      </body>
    </html>
  );
}
