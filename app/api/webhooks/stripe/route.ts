import { createHmac, timingSafeEqual } from "node:crypto";

import { NextResponse } from "next/server";

import { recordPurchase } from "@/lib/data-store";

type StripeSignature = {
  timestamp: string;
  signatures: string[];
};

const parseSignatureHeader = (header: string | null): StripeSignature | null => {
  if (!header) {
    return null;
  }

  const items = header.split(",").map((segment) => segment.trim());
  const timestamp = items.find((item) => item.startsWith("t="))?.slice(2);
  const signatures = items
    .filter((item) => item.startsWith("v1="))
    .map((item) => item.slice(3))
    .filter(Boolean);

  if (!timestamp || signatures.length === 0) {
    return null;
  }

  return { timestamp, signatures };
};

const verifyStripeSignature = (payload: string, header: string | null, secret: string): boolean => {
  const parsed = parseSignatureHeader(header);
  if (!parsed) {
    return false;
  }

  const signedPayload = `${parsed.timestamp}.${payload}`;
  const expected = createHmac("sha256", secret).update(signedPayload, "utf8").digest("hex");

  return parsed.signatures.some((signature) => {
    try {
      return timingSafeEqual(Buffer.from(signature, "hex"), Buffer.from(expected, "hex"));
    } catch {
      return false;
    }
  });
};

const extractCheckoutEmail = (event: Record<string, unknown>): string | null => {
  const data = event.data as { object?: Record<string, unknown> } | undefined;
  const object = data?.object;

  if (!object) {
    return null;
  }

  const customerDetails = object.customer_details as Record<string, unknown> | undefined;
  const customerEmail = customerDetails?.email ?? object.customer_email;

  return typeof customerEmail === "string" && customerEmail.length > 0
    ? customerEmail.toLowerCase()
    : null;
};

export async function POST(request: Request): Promise<NextResponse> {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!secret) {
    return NextResponse.json(
      { error: "STRIPE_WEBHOOK_SECRET is not configured." },
      { status: 500 }
    );
  }

  const rawBody = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!verifyStripeSignature(rawBody, signature, secret)) {
    return NextResponse.json({ error: "Invalid Stripe signature." }, { status: 400 });
  }

  const event = JSON.parse(rawBody) as Record<string, unknown>;
  const eventType = event.type;

  if (
    eventType === "checkout.session.completed" ||
    eventType === "checkout.session.async_payment_succeeded"
  ) {
    const email = extractCheckoutEmail(event);
    const data = event.data as { object?: Record<string, unknown> } | undefined;
    const object = data?.object;
    const sessionId =
      typeof object?.id === "string" && object.id.length > 0 ? object.id : undefined;

    if (email) {
      await recordPurchase({
        email,
        purchasedAt: new Date().toISOString(),
        source: "stripe",
        referenceId: sessionId
      });
    }
  }

  return NextResponse.json({ received: true });
}
