import Link from "next/link";
import type { GuideContent } from "./types";
import { AppLink, H3, Ja, List, P, Table } from "./ui";

export const japaneseRoadmap: GuideContent = {
  answer:
    "自學日文建議照這個順序：五十音 → N5 單字與基本句型 → 聽力和簡短會話 → N4 文法與閱讀 → N3。不用每一站都學到滿分，達到「能開始下一站」的程度就往前走，邊走邊複習。",
  sections: [
    {
      id: "overview",
      title: "路線總覽",
      body: (
        <Table
          caption="日文自學路線各階段重點"
          minWidth={620}
          head={["階段", "主要學什麼", "可以往下走的標準", "對應的 PTalk App"]}
          rows={[
            ["零基礎", "平假名、片假名、基本發音", "看到平假名能念出來，慢一點沒關係", <AppLink key="a" id="kana5min" />],
            [
              "N5",
              "生活單字、です／ます句型、助詞",
              "能自己說出「我昨天在車站買了書」這類句子",
              <span key="a">
                <AppLink id="sushitower" />、<AppLink id="sushijp" />
              </span>,
            ],
            [
              "N5–N4",
              "聽力、簡短會話、動詞變化",
              "聽得懂店員的常用問句，並能簡單回答",
              <span key="a">
                <AppLink id="ninja-pigeon" />、<AppLink id="koko" />
              </span>,
            ],
            [
              "N4",
              "て形、可能形、條件句、短文閱讀",
              "能讀懂一封簡單的信或公告",
              <span key="a">
                <AppLink id="sushijp" />、<AppLink id="ninja-pigeon" />
              </span>,
            ],
            [
              "N3",
              "抽象單字、句型差異、較長的文章",
              "能抓到日常話題文章的重點",
              <span key="a">
                <AppLink id="sushijp" />、<AppLink id="ninja-pigeon" />
              </span>,
            ],
          ]}
        />
      ),
    },
    {
      id: "zero",
      title: "第 1 站：五十音",
      body: (
        <>
          <P>先學平假名，再學片假名。不要在這一站停太久，能念出簡單單字就可以開始背 N5，字會在用的時候越來越熟。</P>
          <P>
            可以搭配我們的<Link href="/guides/gojuon">五十音諧音與易混淆字對照表</Link>。
          </P>
        </>
      ),
    },
    {
      id: "n5",
      title: "第 2 站：N5 單字和句型",
      body: (
        <>
          <P>這一站最重要的是助詞和語順。日文的動詞放在最後，助詞標示每個詞的角色：</P>
          <List
            items={[
              <span key="1">
                <Ja>私は昨日、駅で本を買いました。</Ja>（我昨天在車站買了書。）
              </span>,
              <span key="2">
                <Ja>は</Ja> 標示主題，<Ja>で</Ja> 標示動作地點，<Ja>を</Ja> 標示受詞。
              </span>,
            ]}
          />
          <P>
            單字可以從<Link href="/guides/n5-vocabulary">N5 單字表</Link>挑一類開始。單字和句型要一起學，只背單字會看得懂卻說不出來。
          </P>
        </>
      ),
    },
    {
      id: "listen-speak",
      title: "第 3 站：儘早開始聽和說",
      body: (
        <>
          <P>中文使用者看得懂漢字，所以閱讀常常跑在聽力前面，差距會越拉越大。N5 學到一半就該開始聽。</P>
          <List
            ordered
            items={[
              "先不看文字聽一次，抓出聽到的單字。",
              "看文字確認，找出沒聽出來的地方。",
              "不看文字再聽一次，然後跟著念。",
            ]}
          />
          <P>
            練法細節可以看 <a href="https://ptalkbusinessweb.vercel.app/articles/japanese-listening-practice">日文聽力怎麼練</a>。
            準備去日本的人，可以先學<Link href="/guides/travel-japanese">旅遊常用 30 句</Link>。
          </P>
        </>
      ),
    },
    {
      id: "n4-n3",
      title: "第 4 站：N4 到 N3",
      body: (
        <>
          <P>N4 的關鍵是動詞變化，尤其是て形，後面很多句型都建立在它上面。N3 開始會遇到意思接近的句型，這時要看例句比較用法，不能只背中文翻譯。</P>
          <H3>什麼時候該報考日檢？</H3>
          <P>當你能在時間內做完一份該級數的練習題，並且知道錯在哪裡，就可以報名。考試日期和報名時間每年不同，請看日檢官方公告。</P>
        </>
      ),
    },
    {
      id: "daily",
      title: "每天 20 分鐘的安排範例",
      body: (
        <>
          <Table
            caption="每天 20 分鐘的學習安排"
            head={["時間", "做什麼"]}
            rows={[
              ["5 分鐘", "複習昨天和快忘記的單字"],
              ["5 分鐘", "學少量新單字"],
              ["5 分鐘", "看一個文法點，自己造一句"],
              ["5 分鐘", "聽一段短音檔並跟著念"],
            ]}
          />
          <P>這是起步用的範例。時間不夠時，先保留複習，再刪新單字。</P>
        </>
      ),
    },
  ],
  faq: [
    { q: "自學日文到 N3 要多久？", a: "每個人的時間和基礎差很多，很難給固定答案。用每一站的標準判斷能不能往下走，比算月數可靠。" },
    { q: "可以跳過 N5、N4 直接準備 N3 嗎？", a: "可以不報考 N5 和 N4，但內容不能跳過。N3 的題目會用到前面的助詞和動詞變化。" },
    { q: "只用 App 能學會日文嗎？", a: "App 適合每天複習單字、聽力和題目。要把文法學完整，建議再搭配一本教材；要練對話，還需要真人交流。" },
  ],
};
