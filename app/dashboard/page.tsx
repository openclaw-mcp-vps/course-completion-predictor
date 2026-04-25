"use client";

import { useState } from "react";

import { StudentRiskDashboard } from "@/components/student-risk-dashboard";
import { UploadData } from "@/components/upload-data";

export default function DashboardPage(): React.JSX.Element {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-6 py-8 md:px-10 md:py-10">
      <header className="mb-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-emerald-300">Protected Dashboard</p>
            <h1 className="mt-1 text-2xl font-semibold text-white md:text-3xl">
              Student Dropout Risk Intelligence
            </h1>
            <p className="mt-2 text-sm text-slate-300">
              Upload engagement exports, identify churn risk early, and execute targeted
              interventions.
            </p>
          </div>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-slate-500"
          >
            Back to Site
          </a>
        </div>
      </header>

      <div className="grid gap-6">
        <UploadData onUploadComplete={() => setRefreshKey((value) => value + 1)} />
        <StudentRiskDashboard refreshKey={refreshKey} />
      </div>
    </main>
  );
}
