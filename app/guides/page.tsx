import type { Metadata } from "next";
import { GuideCards } from "@/components/GuideList";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { guides } from "@/lib/guides";

const title = "日文學習攻略：五十音、單字表、自學路線與旅遊日文";
const description = "PTalk 整理的日文學習資料：五十音對照表、N5 單字表、自學路線、App 比較與旅遊常用句，全部免費閱讀。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides" },
  openGraph: { type: "website", locale: "zh_TW", title, description, url: "/guides", images: ["/og/default.png"] },
};

export default function GuidesPage() {
  return (
    <>
      <SiteHeader back />
      <main className="mx-auto flex w-full max-w-[1200px] flex-col gap-8 px-5 py-9 md:gap-10 md:px-10 md:py-16">
        <div className="flex flex-col gap-3">
          <h1 className="m-0 text-[32px] font-black md:text-[48px]">學習攻略</h1>
          <p className="m-0 text-base leading-[1.8] text-sub md:text-[18px]">可以直接查、直接用的日文學習資料。</p>
        </div>
        <GuideCards items={guides} as="h2" />
      </main>
      <SiteFooter />
    </>
  );
}
