"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export function UnlockAccessForm(): React.JSX.Element {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [email, setEmail] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const nextPath = searchParams.get("next") || "/dashboard";

  const submit = async (event: React.FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setStatusMessage("");
    setErrorMessage("");
    setSubmitting(true);

    const response = await fetch("/api/access/verify", {
      method: "POST",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify({ email })
    });

    const payload = (await response.json()) as { message?: string; error?: string };

    if (!response.ok) {
      setErrorMessage(payload.error ?? "Access verification failed.");
      setSubmitting(false);
      return;
    }

    setStatusMessage(payload.message ?? "Access unlocked.");
    setSubmitting(false);
    router.push(nextPath);
    router.refresh();
  };

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
      <h2 className="text-lg font-semibold text-white">Unlock your dashboard</h2>
      <p className="text-sm text-slate-300">
        Enter the same email used in Stripe checkout. Once the webhook confirms payment, access is
        unlocked instantly.
      </p>
      <div>
        <label htmlFor="purchase-email" className="mb-2 block text-sm font-medium text-slate-200">
          Purchase email
        </label>
        <input
          id="purchase-email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@coursebusiness.com"
          className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500"
        />
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Verifying..." : "Verify and Open Dashboard"}
      </button>
      {statusMessage ? <p className="text-sm text-emerald-300">{statusMessage}</p> : null}
      {errorMessage ? <p className="text-sm text-red-300">{errorMessage}</p> : null}
    </form>
  );
}
