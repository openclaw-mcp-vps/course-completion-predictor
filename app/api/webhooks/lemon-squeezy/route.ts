import { NextResponse } from "next/server";

import { recordPurchase } from "@/lib/data-store";

const extractLemonEmail = (payload: Record<string, unknown>): string | null => {
  const data = payload.data as { attributes?: Record<string, unknown> } | undefined;
  const attributes = data?.attributes;

  const email =
    attributes?.user_email ?? attributes?.customer_email ?? attributes?.email ?? payload.email;

  return typeof email === "string" && email.length > 0 ? email.toLowerCase() : null;
};

export async function POST(request: Request): Promise<NextResponse> {
  const payload = (await request.json()) as Record<string, unknown>;
  const email = extractLemonEmail(payload);

  if (email) {
    await recordPurchase({
      email,
      purchasedAt: new Date().toISOString(),
      source: "lemon-squeezy"
    });
  }

  return NextResponse.json({
    received: true,
    recordedPurchase: Boolean(email)
  });
}
