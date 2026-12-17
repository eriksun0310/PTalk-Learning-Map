import { NextResponse, type NextRequest } from "next/server";
import { androidUrl, campaignOf, iosUrl, isReleased } from "@/data/stores";
import { getApp } from "@/lib/apps";
import { detectPlatform } from "@/lib/platform";

/** /go/<id>?from=<來源>：依裝置轉到對應商店並帶上來源；其他裝置回該 App 的介紹頁 */
export async function GET(
  request: NextRequest,
  ctx: { params: Promise<{ id: string }> },
) {
  const { id } = await ctx.params;
  if (!getApp(id)) return NextResponse.redirect(new URL("/", request.url), 302);

  const from = campaignOf(request.nextUrl.searchParams.get("from"));
  const platform = detectPlatform(request.headers.get("user-agent") ?? "");
  const store =
    !isReleased(id) ? null : platform === "ios" ? iosUrl(id, from) : platform === "android" ? androidUrl(id, from) : null;

  const res = NextResponse.redirect(store ?? new URL(`/apps/${id}`, request.url), 302);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("Vary", "User-Agent");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}
