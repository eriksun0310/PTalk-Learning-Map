import QR from "qrcode";
import { SITE_URL } from "@/lib/site";

/** 桌機用：手機掃描後經 /go/<id> 開到對應商店 */
export async function QrCode({ appId, name }: { appId: string; name: string }) {
  const svg = await QR.toString(`${SITE_URL}/go/${appId}?from=qr`, {
    type: "svg",
    margin: 1,
    color: { dark: "#17181a", light: "#ffffff" },
  });
  return (
    <div className="hidden items-center gap-4 md:flex">
      <div
        role="img"
        aria-label={`${name} 下載 QR Code`}
        className="h-[112px] w-[112px] flex-none rounded-xl border border-line p-1.5"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <p className="m-0 text-sm leading-relaxed text-mute">
        用手機相機掃描，
        <br />
        直接開啟商店下載。
      </p>
    </div>
  );
}
