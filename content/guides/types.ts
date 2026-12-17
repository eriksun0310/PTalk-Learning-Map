import type { ReactNode } from "react";

export type GuideContent = {
  /** 開頭的直接回答 */
  answer: string;
  sections: { id: string; title: string; body: ReactNode }[];
  faq: { q: string; a: string }[];
};
