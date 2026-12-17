import Link from "next/link";

/** 隱私權政策放在公司網站，商店後台也是連到那裡 */
const PRIVACY_URL = "https://ptalkbusinessweb.vercel.app/privacy";

export function SiteFooter({ full = false }: { full?: boolean }) {
  return (
    <footer className="on-dark mt-auto bg-ink text-white">
      <div
        className={`mx-auto flex max-w-[1200px] flex-wrap justify-between gap-4 px-5 text-ontone md:px-10 ${
          full ? "py-8 text-sm md:py-14 md:text-[15px]" : "py-7 text-[13px] md:py-10 md:text-sm"
        }`}
      >
        <div className="flex flex-col gap-2">
          <span className="text-[20px] font-black text-white md:text-[22px]">PTalk</span>
          {full && <span className="hidden md:inline">一天幾分鐘，把語言學起來。</span>}
        </div>
        <nav aria-label="頁尾選單" className="flex flex-col gap-2">
          <Link href="/guides" className="text-ontone hover:text-white">
            學習攻略
          </Link>
          <Link href="/#apps" className="text-ontone hover:text-white">
            全部 App
          </Link>
          <a href={PRIVACY_URL} className="text-ontone hover:text-white">
            隱私權政策
          </a>
        </nav>
        <div className="flex flex-col gap-2 md:items-end">
          <a href="mailto:connect.ptalk@gmail.com" className="text-ontone hover:text-white">
            connect.ptalk@gmail.com
          </a>
          <a
            href="https://www.threads.com/@ptalk.design"
            rel="me noopener"
            className="text-ontone hover:text-white"
          >
            Threads @ptalk.design
          </a>
        </div>
      </div>
    </footer>
  );
}
