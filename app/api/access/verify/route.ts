import { NextResponse } from "next/server";
import { z } from "zod";

import { hasPurchaseForEmail } from "@/lib/data-store";

const verifySchema = z.object({
  email: z.string().email()
});

export async function POST(request: Request): Promise<NextResponse> {
  const payload = (await request.json()) as unknown;
  const parsed = verifySchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: "Please enter a valid purchase email." }, { status: 400 });
  }

  const hasPurchase = await hasPurchaseForEmail(parsed.data.email);

  if (!hasPurchase) {
    return NextResponse.json(
      {
        error:
          "No completed Stripe purchase was found for that email yet. If payment just finished, wait 30 seconds and try again."
      },
      { status: 402 }
    );
  }

  const response = NextResponse.json({ ok: true, message: "Access unlocked." });
  response.cookies.set({
    name: "ccp_access",
    value: "granted",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30
  });

  return response;
}
