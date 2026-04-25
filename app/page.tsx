const stripePaymentLink = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK;

const faqs = [
  {
    question: "How does prediction quality improve over time?",
    answer:
      "The model scores each student using engagement decay, assignment momentum, and support friction signals. As more student history is uploaded, your intervention timing and thresholds become more precise."
  },
  {
    question: "Do I need a data team to use this?",
    answer:
      "No. Upload a CSV export from your course platform or push student activity through API. The dashboard returns risk levels, dropout windows, and next-step interventions automatically."
  },
  {
    question: "What does the $15 plan include?",
    answer:
      "One workspace, unlimited student uploads, risk scoring, intervention recommendations, and webhook-based purchase access controls for your team dashboard."
  },
  {
    question: "Can I use this with Teachable or Thinkific exports?",
    answer:
      "Yes. The ingestion endpoint accepts normalized CSV columns, and you can map platform-specific fields before upload if your export headers differ."
  }
];

export default function HomePage(): React.JSX.Element {
  return (
    <main className="min-h-screen bg-[#0d1117]">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 pb-16 pt-12 md:px-10 md:pt-16">
        <header className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/40 p-8 md:p-12">
          <p className="mb-4 inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-emerald-300">
            Education Analytics SaaS
          </p>
          <h1 className="max-w-3xl text-3xl font-semibold leading-tight text-white md:text-5xl">
            Predict which students will drop out early and intervene before refunds happen.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
            Course Completion Predictor analyzes student engagement patterns and flags the exact
            learners likely to disengage in the next 7 to 21 days. You get a prioritized queue,
            intervention steps, and a live risk dashboard in minutes.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={stripePaymentLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Buy Access for $15/mo
            </a>
            <a
              href="/unlock"
              className="inline-flex items-center justify-center rounded-xl border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500"
            >
              I Already Purchased
            </a>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-lg font-semibold text-white">The Problem</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Most creator courses only convert 3-15% of enrolled students into completions.
              Low completion drives refund risk, poor testimonials, and weaker launches.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-lg font-semibold text-white">The Solution</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Detect disengagement before churn with risk scores powered by inactivity trends,
              assignment velocity, watch consistency, and support friction.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-lg font-semibold text-white">Why It Pays</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Recover at-risk students before they refund, improve social proof through more
              completions, and protect launch revenue with proactive retention workflows.
            </p>
          </article>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8 md:p-10">
          <h2 className="text-2xl font-semibold text-white md:text-3xl">What You Get</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
                Risk Prediction Engine
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Scores each learner by dropout probability, risk level, and expected churn window.
                Prioritizes who needs intervention first.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
                Intervention Playbooks
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Generates specific actions: reactivation messages, milestone resets, office hours,
                and support escalation for each risk pattern.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
                API + CSV Ingestion
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Upload exports from your course platform or post student activity records via API.
                The dashboard updates with fresh risk projections instantly.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
                Revenue-at-Risk View
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Quantifies expected monthly revenue exposure so you can tie retention efforts to
                business outcomes, not guesswork.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950/30 to-slate-950 p-8 md:p-10">
          <h2 className="text-2xl font-semibold text-white md:text-3xl">Simple Pricing</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base">
            Built for independent creators and education teams that need retention intelligence
            without enterprise overhead.
          </p>
          <div className="mt-6 max-w-xl rounded-2xl border border-emerald-500/40 bg-slate-900/70 p-6">
            <p className="text-sm uppercase tracking-wide text-emerald-300">Growth Plan</p>
            <p className="mt-2 text-4xl font-semibold text-white">
              $15<span className="text-lg font-medium text-slate-300">/month</span>
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              <li>Unlimited student records</li>
              <li>Dropout risk scoring and ranking</li>
              <li>Intervention recommendation engine</li>
              <li>CSV and API ingestion</li>
              <li>Protected dashboard access</li>
            </ul>
            <a
              href={stripePaymentLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Start Subscription
            </a>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8 md:p-10">
          <h2 className="text-2xl font-semibold text-white md:text-3xl">FAQ</h2>
          <div className="mt-6 grid gap-4">
            {faqs.map((faq) => (
              <article key={faq.question} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <h3 className="text-base font-semibold text-white">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
