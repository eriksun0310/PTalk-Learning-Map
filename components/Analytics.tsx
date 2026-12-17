"use client";

import Script from "next/script";
import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * GA4：有 gaId 才載入（由 layout 決定，只有正式站會傳）。
 * 有 data-download 的連結被點擊時送出 download_click（app_id、store、placement）。
 */
export function Analytics({ gaId }: { gaId?: string }) {
  useEffect(() => {
    if (!gaId) return;
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-download]") : null;
      if (!link) return;
      window.gtag?.("event", "download_click", {
        app_id: link.dataset.download,
        store: link.dataset.store,
        placement: link.dataset.from,
        transport_type: "beacon",
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [gaId]);

  if (!gaId) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',${JSON.stringify(gaId)});`}
      </Script>
    </>
  );
}
