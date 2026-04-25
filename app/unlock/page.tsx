import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { UnlockAccessForm } from "@/components/unlock-access-form";

const stripePaymentLink = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK;

export default async function UnlockPage(): Promise<React.JSX.Element> {
  const cookieStore = await cookies();
  if (cookieStore.get("ccp_access")?.value === "granted") {
    redirect("/dashboard");
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-6 py-12 md:px-10">
      <section className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-8 md:p-10">
        <p className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-300">
          Subscription Access
        </p>
        <h1 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
          Unlock the dropout prediction dashboard
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base">
          Complete checkout, then verify with your purchase email to receive a secure cookie-based
          access token for the protected dashboard.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={stripePaymentLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Buy Access with Stripe ($15/mo)
          </a>
          <a
            href="/purchase/success"
            className="inline-flex items-center justify-center rounded-xl border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500"
          >
            I just completed checkout
          </a>
        </div>
      </section>

      <div className="mt-8">
        <UnlockAccessForm />
      </div>
    </main>
  );
}
