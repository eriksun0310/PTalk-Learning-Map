import kana from "@/data/guides/kana.json";
import type { GuideContent } from "./types";
import { AppLink, H3, Ja, List, P, Table } from "./ui";

/** App 內免費公開的あ行、か行諧音；其他行屬於付費內容，不放在網站上 */
const PUNS: [string, string, string][] = [
  ["あ", "a", "啊！老闆來了，快裝忙！"],
  ["い", "i", "一袋米要扛幾樓"],
  ["う", "u", "嗚嗚嗚，我的薪水呢？"],
  ["え", "e", "欸！你有沒有在聽我說話？"],
  ["お", "o", "喔？你要確欸？"],
  ["か", "ka", "我的腳麻掉了啦！（台語「腳」）"],
  ["き", "ki", "你是起笑喔？（台語「起」）"],
  ["く", "ku", "你是在哭喔？"],
  ["け", "ke", "這樣可以嗎？（「可」的台灣口語音）"],
  ["こ", "ko", "你很摳憐欸！（台語）"],
];

export const gojuon: GuideContent = {
  answer:
    "背五十音最省力的做法，是一次只學一行 5 個字，先用熟悉的中文或台語聲音記住讀音，再把長得像的字放在一起比較。先學平假名，再學片假名，兩者讀音相同、只有寫法不同。",
  sections: [
    {
      id: "chart",
      title: "平假名與片假名對照表",
      body: (
        <>
          <P>下面是 46 個基本音。每一格依序是平假名、片假名和羅馬拼音。</P>
          <div className="flex flex-col gap-2">
            {kana.rows.map((r) => (
              <div key={r.name} className="flex items-center gap-2">
                <span lang="ja" className="w-11 flex-none text-[13px] font-bold text-mute">
                  {r.name}
                </span>
                <ul className="m-0 grid flex-1 list-none grid-cols-5 gap-1.5 p-0">
                  {r.kana.map((k) => (
                    <li key={k.h} className="flex flex-col items-center rounded-xl bg-soft py-2">
                      <span lang="ja" className="text-[20px] font-bold whitespace-nowrap md:text-[24px]">
                        {k.h} {k.k}
                      </span>
                      <span className="text-[13px] text-mute">{k.r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <P>
            最後一行列出 <Ja>わ、を、ん</Ja>。<Ja>を</Ja> 的羅馬拼音寫作 wo，實際發音和 <Ja>お</Ja> 相同，主要當助詞用。
          </P>
        </>
      ),
    },
    {
      id: "puns",
      title: "用台灣諧音記 あ行、か行",
      body: (
        <>
          <P>把假名的聲音接到一句你平常真的會說的話，比單獨重複念更容易想起來。這 10 句來自我們的 App，可以直接拿去用。</P>
          <Table
            caption="あ行與か行的諧音記法"
            head={["假名", "讀音", "諧音句"]}
            rows={PUNS.map(([k, r, s]) => [<Ja key="k">{k}</Ja>, r, s])}
          />
          <P>諧音只能幫你「想起來是哪個音」，不等於標準發音。記住之後要聽日文發音跟著念，慢慢把諧音丟掉。</P>
        </>
      ),
    },
    {
      id: "confusable",
      title: "18 組最容易搞混的假名",
      body: (
        <>
          <P>多數人卡住的原因是把長得像的字看成同一個。把它們並排看，只記「差在哪一筆」。</P>
          <Table
            caption="長得像的假名與分辨方法"
            head={["假名", "怎麼分"]}
            rows={kana.confusables.map((c) => [
              <span key="l" lang="ja" className="whitespace-nowrap">
                {c.label}
              </span>,
              c.tip,
            ])}
          />
        </>
      ),
    },
    {
      id: "plan",
      title: "建議的練習順序",
      body: (
        <>
          <List
            ordered
            items={[
              "每次學一行 5 個字：聽發音、看諧音、照筆順寫。",
              "隔天先複習前一行，再學新的一行。",
              "學到長得像的字，馬上和舊的字並排比較。",
              "平假名大致認得後，用簡單單字練習念，不要等到 100% 才開始。",
              "最後學片假名，從咖啡、計程車這類外來語開始認。",
            ]}
          />
          <H3>濁音和拗音什麼時候學？</H3>
          <P>
            基本 46 音熟了再學。濁音是在原本的字右上加兩點，例如 <Ja>か</Ja> 變 <Ja>が</Ja>；拗音是加上小的{" "}
            <Ja>ゃ、ゅ、ょ</Ja>，例如 <Ja>きゃ</Ja>。沒有新的字形要背。
          </P>
          <P>
            想照著這個順序練，可以用 <AppLink id="kana5min" />；想把字寫漂亮，可以用 <AppLink id="hitofude" />。手寫練法的細節，可以看{" "}
            <a href="https://ptalkbusinessweb.vercel.app/articles/learn-kana-handwriting">平假名、片假名手寫練習</a>。
          </P>
        </>
      ),
    },
  ],
  faq: [
    { q: "五十音真的有 50 個嗎？", a: "現在常用的基本音是 46 個。名稱來自「五段、十行」的排列方式，有些位置已經沒有對應的字。" },
    { q: "平假名和片假名要先學哪個？", a: "先學平假名。日文的助詞和動詞變化都用平假名，教材也多半用它標讀音。片假名主要用在外來語。" },
    { q: "可以只學羅馬拼音嗎？", a: "不建議。羅馬拼音只適合剛開始時對照讀音，菜單、招牌和教材都不會標，太依賴反而會拖慢認字。" },
  ],
};
