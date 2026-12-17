import Link from "next/link";
import type { ReactNode } from "react";
import { getApp } from "@/lib/apps";

export const P = ({ children }: { children: ReactNode }) => (
  <p className="m-0 text-base leading-[1.9] text-sub md:text-[17px]">{children}</p>
);

export const H3 = ({ children }: { children: ReactNode }) => (
  <h3 className="m-0 mt-3 text-[18px] font-bold md:text-[21px]">{children}</h3>
);

export const List = ({ items, ordered }: { items: ReactNode[]; ordered?: boolean }) => {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag
      className={`m-0 flex flex-col gap-2 pl-6 text-base leading-[1.8] text-sub md:text-[17px] ${
        ordered ? "list-decimal" : "list-disc"
      }`}
    >
      {items.map((it, i) => (
        <li key={i}>{it}</li>
      ))}
    </Tag>
  );
};

/** 第一欄是列標題；日文欄位用 <Ja> 包起來 */
export function Table({
  caption,
  head,
  rows,
  minWidth = 0,
}: {
  caption: string;
  head: string[];
  rows: ReactNode[][];
  minWidth?: number;
}) {
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full border-collapse text-left text-[15px]" style={minWidth ? { minWidth } : undefined}>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-edge text-mute">
            {head.map((h) => (
              <th key={h} scope="col" className="py-2.5 pr-4 font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-line align-top">
              {r.map((c, j) =>
                j === 0 ? (
                  <th key={j} scope="row" className="py-2.5 pr-4 font-bold">
                    {c}
                  </th>
                ) : (
                  <td key={j} className="py-2.5 pr-4 leading-relaxed text-sub">
                    {c}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const Ja = ({ children }: { children: ReactNode }) => <span lang="ja">{children}</span>;

export function AppLink({ id }: { id: string }) {
  return <Link href={`/apps/${id}`}>{getApp(id)!.name}</Link>;
}
