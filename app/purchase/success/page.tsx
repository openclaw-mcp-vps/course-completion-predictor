export default function PurchaseSuccessPage(): React.JSX.Element {
  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-6 py-16 md:px-10">
      <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 md:p-10">
        <h1 className="text-3xl font-semibold text-white md:text-4xl">Purchase received</h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-300 md:text-base">
          Your Stripe checkout is complete. If webhook delivery is configured, your purchase email
          is now eligible for dashboard access.
        </p>
        <ol className="mt-6 list-decimal space-y-2 pl-5 text-sm text-slate-200">
          <li>Return to the unlock page.</li>
          <li>Enter the same email used at checkout.</li>
          <li>Open your protected risk dashboard.</li>
        </ol>
        <a
          href="/unlock"
          className="mt-8 inline-flex items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
        >
          Go to Unlock Page
        </a>
      </section>
    </main>
  );
}
