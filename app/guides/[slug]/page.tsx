import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppBadge } from "@/components/AppBadge";
import { Faq } from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { guideContent } from "@/content/guides";
import { isReleased } from "@/data/stores";
import { getApp, howOf } from "@/lib/apps";
import { getGuide, guides } from "@/lib/guides";
import { guideJsonLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  const image = `/og/guide-${g.slug}.png`;
  return {
    title: { absolute: `${g.title}｜PTalk` },
    description: g.description,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: {
      type: "article",
      locale: "zh_TW",
      title: g.title,
      description: g.description,
      url: `/guides/${g.slug}`,
      images: [image],
      publishedTime: g.published,
      modifiedTime: g.updated,
    },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const { answer, sections, faq } = guideContent[g.slug];
  const others = guides.filter((x) => x.slug !== g.slug);

  return (
    <>
      <JsonLd data={guideJsonLd(g)} />
      <SiteHeader back />
      <main className="mx-auto w-full max-w-[800px] px-5 py-8 md:py-14">
        <article className="flex flex-col gap-10 md:gap-14">
          <header className="flex flex-col gap-4">
            <nav aria-label="麵包屑" className="text-sm text-mute">
              <Link href="/guides">學習攻略</Link>
            </nav>
            <h1 className="m-0 text-[30px] leading-[1.3] font-black md:text-[42px]">{g.title}</h1>
            <p className="m-0 text-[13px] text-mute">
              PTalk 編輯・最後更新 <time dateTime={g.updated}>{g.updated}</time>
            </p>
            <p className="m-0 rounded-2xl bg-salmon-soft p-5 text-[17px] leading-[1.8] md:p-6 md:text-[18px]">{answer}</p>
            <nav aria-label="本頁目錄">
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0 text-[14px]">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="inline-flex min-h-10 items-center rounded-full bg-soft px-4 no-underline"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </header>

          {sections.map((s) => (
            <section key={s.id} id={s.id} className="flex scroll-mt-4 flex-col gap-4">
              <h2 className="m-0 text-[24px] leading-[1.35] font-black md:text-[30px]">{s.title}</h2>
              {s.body}
            </section>
          ))}

          <section aria-labelledby="faq-title" className="flex flex-col gap-4">
            <h2 id="faq-title" className="m-0 text-[24px] font-black md:text-[30px]">
              常見問題
            </h2>
            <Faq items={faq} />
          </section>

          <section aria-labelledby="apps-title" className="flex flex-col gap-4">
            <h2 id="apps-title" className="m-0 text-[24px] font-black md:text-[30px]">
              用 App 練習
            </h2>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {g.apps.map((id) => {
                const a = getApp(id)!;
                return (
                  <li key={id} className="flex flex-wrap items-center gap-3 rounded-2xl bg-soft p-4">
                    <AppBadge app={a} size={52} radius={13} />
                    <span className="flex min-w-[140px] flex-1 flex-col">
                      <Link href={`/apps/${id}`} className="text-[17px] font-bold">
                        {a.name}
                      </Link>
                      <span className="text-sm text-mute">{howOf(id)}</span>
                    </span>
                    {isReleased(id) && (
                      <a
                        href={`/go/${id}?from=guide-${g.slug}`}
                        data-download={id}
                        data-store="auto"
                        data-from={`guide-${g.slug}`}
                        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-salmon px-5 text-[15px] font-bold text-white no-underline hover:bg-salmon-dark hover:text-white"
                      >
                        <Icon name="download" size={18} />
                        免費下載
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>

          <nav aria-label="其他攻略" className="flex flex-col gap-3 border-t border-line pt-8">
            <h2 className="m-0 text-[20px] font-black">其他攻略</h2>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/guides/${o.slug}`}>{o.short}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
