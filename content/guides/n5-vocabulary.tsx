import Image from "next/image";
import n5 from "@/data/guides/n5.json";
import type { GuideContent } from "./types";
import { AppLink, P } from "./ui";

type Word = { jp: string; kana: string; zh: string; img?: string };
type Category = { id: string; label: string; words: Word[] };

const categories = n5 as Category[];
const total = categories.reduce((n, c) => n + c.words.length, 0);

function Words({ words }: { words: Word[] }) {
  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-x-8 p-0 sm:grid-cols-2">
      {words.map((w) => (
        <li key={w.jp + w.kana} className="flex items-center gap-3 border-b border-line py-2">
          <span className="flex min-w-0 flex-1 flex-col">
            <span lang="ja" className="text-[17px] font-bold">
              {w.jp}
            </span>
            {w.kana !== w.jp && (
              <span lang="ja" className="text-[13px] text-mute">
                {w.kana}
              </span>
            )}
          </span>
          <span className="text-right text-[15px] text-sub">{w.zh}</span>
          {w.img && (
            <Image src={`/words/${w.img}.webp`} alt="" width={44} height={44} unoptimized className="h-11 w-11 flex-none" />
          )}
        </li>
      ))}
    </ul>
  );
}

export const n5Vocabulary: GuideContent = {
  answer: `這裡整理了 ${total} 個 N5 程度的日文基礎單字，分成 ${categories.length} 類，每個字都附假名和中文。日檢官方沒有公布單字清單，所以這是學習用的整理，不是官方範圍。`,
  sections: [
    {
      id: "how",
      title: "怎麼用這份單字表",
      body: (
        <>
          <P>先背每天會碰到的類別：時間、食物、場所和動詞。一次挑一類，先遮住中文自己說意思，再遮住日文試著念出來。</P>
          <P>
            想用玩的記，<AppLink id="sushitower" /> 收錄了表中附插圖的 79 個字；想照記憶曲線複習並往 N4 以上前進，用{" "}
            <AppLink id="sushijp" />。要背多少、怎麼安排，可以看{" "}
            <a href="https://ptalkbusinessweb.vercel.app/articles/jlpt-n5-vocabulary">N5 單字要背多少</a>。
          </P>
        </>
      ),
    },
    ...categories.map((c) => ({
      id: c.id,
      title: `${c.label}（${c.words.length} 字）`,
      body: <Words words={c.words} />,
    })),
  ],
  faq: [
    { q: "背完這 530 個字就能通過 N5 嗎？", a: "不一定。N5 還會考文法、閱讀和聽力，單字也可能出現表外的字。這份表適合用來打底。" },
    { q: "自動詞和他動詞差在哪裡？", a: "他動詞前面通常有「を」接受詞，例如「ドアを開ける」是人去開門；自動詞描述狀態變化，例如「ドアが開く」是門開了。" },
    { q: "漢字一定要背嗎？", a: "先記讀音和意思。很多漢字中文使用者看得懂，但讀音不同，聽力和念出來才是容易失分的地方。" },
  ],
};
