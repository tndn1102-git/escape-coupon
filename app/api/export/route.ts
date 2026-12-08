// 전체 데이터 내보내기 — 2026-12 Cloudflare D1 이전용. WEEKLY_SECRET 필수.
//   curl -X POST https://<도메인>/api/export -H "authorization: Bearer $WEEKLY_SECRET"
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { authorizeSecret } from "@/lib/issue";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!authorizeSecret(request)) {
    return NextResponse.json({ ok: false, message: "인증 실패" }, { status: 401 });
  }
  const [stores, themes, campaigns, coupons, referrals, logs] = await Promise.all([
    prisma.store.findMany(),
    prisma.theme.findMany(),
    prisma.campaign.findMany(),
    prisma.coupon.findMany(),
    prisma.referral.findMany(),
    prisma.log.findMany(),
  ]);
  return NextResponse.json({
    ok: true,
    exportedAt: new Date().toISOString(),
    counts: { stores: stores.length, themes: themes.length, campaigns: campaigns.length, coupons: coupons.length, referrals: referrals.length, logs: logs.length },
    data: { Store: stores, Theme: themes, Campaign: campaigns, Coupon: coupons, Referral: referrals, Log: logs },
  });
}
