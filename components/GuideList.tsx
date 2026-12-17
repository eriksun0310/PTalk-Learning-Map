import Link from "next/link";
import { guides, type GuideMeta } from "@/lib/guides";

export function GuideCards({ items, as: H = "h3" }: { items: GuideMeta[]; as?: "h2" | "h3" }) {
  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2 md:gap-4">
      {items.map((g) => (
        <li key={g.slug}>
          <Link
            href={`/guides/${g.slug}`}
            className="flex h-full flex-col gap-1.5 rounded-2xl bg-soft p-[18px] no-underline md:p-6"
          >
            <H className="m-0 text-[17px] font-bold md:text-[19px]">{g.short}</H>
            <span className="text-sm leading-relaxed text-sub md:text-[15px]">{g.description}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** 首頁與 App 頁的攻略區塊 */
export function GuideList({ title = "學習攻略", items = guides }: { title?: string; items?: GuideMeta[] }) {
  return (
    <section className="border-t border-line" aria-labelledby="guides-title">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-5 py-10 md:gap-7 md:px-10 md:py-16">
        <h2 id="guides-title" className="m-0 text-[22px] font-black md:text-[32px]">
          {title}
        </h2>
        <GuideCards items={items} />
      </div>
    </section>
  );
}
