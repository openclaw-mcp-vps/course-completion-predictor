"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

import { InterventionSuggestions } from "@/components/intervention-suggestions";
import type { PredictionSummary, StudentRiskPrediction } from "@/types/student";

type DashboardResponse = {
  predictions: StudentRiskPrediction[];
  summary: PredictionSummary;
  generatedAt: string;
};

type StudentRiskDashboardProps = {
  refreshKey: number;
};

const chartColors = {
  high: "#ef4444",
  medium: "#f59e0b",
  low: "#10b981"
};

export function StudentRiskDashboard({ refreshKey }: StudentRiskDashboardProps): React.JSX.Element {
  const [data, setData] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const controller = new AbortController();

    const load = async (): Promise<void> => {
      setLoading(true);
      setError("");
      const response = await fetch("/api/predictions", {
        cache: "no-store",
        signal: controller.signal
      });

      const payload = (await response.json()) as DashboardResponse & { error?: string };

      if (!response.ok) {
        setError(payload.error ?? "Unable to load risk predictions.");
        setLoading(false);
        return;
      }

      setData(payload);
      setLoading(false);
    };

    load().catch(() => {
      if (!controller.signal.aborted) {
        setError("Unable to load risk predictions.");
        setLoading(false);
      }
    });

    return () => controller.abort();
  }, [refreshKey]);

  const riskDistribution = useMemo(() => {
    if (!data) {
      return [];
    }

    return [
      { name: "High", value: data.summary.highRiskCount, color: chartColors.high },
      { name: "Medium", value: data.summary.mediumRiskCount, color: chartColors.medium },
      { name: "Low", value: data.summary.lowRiskCount, color: chartColors.low }
    ];
  }, [data]);

  if (loading) {
    return (
      <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
        <p className="text-sm text-slate-300">Computing dropout risk predictions...</p>
      </section>
    );
  }

  if (error || !data) {
    return (
      <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
        <p className="text-sm text-red-300">{error || "No data available."}</p>
      </section>
    );
  }

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-4">
        <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-400">Students</p>
          <p className="mt-2 text-2xl font-semibold text-white">{data.summary.totalStudents}</p>
        </article>
        <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-400">Avg Risk Score</p>
          <p className="mt-2 text-2xl font-semibold text-white">
            {(data.summary.averageRiskScore * 100).toFixed(1)}%
          </p>
        </article>
        <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-400">High Risk</p>
          <p className="mt-2 text-2xl font-semibold text-red-300">{data.summary.highRiskCount}</p>
        </article>
        <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-400">Revenue At Risk</p>
          <p className="mt-2 text-2xl font-semibold text-amber-200">
            ${data.summary.estimatedMonthlyRevenueAtRisk.toFixed(2)}
          </p>
        </article>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
          <h3 className="text-lg font-semibold text-white">Risk Distribution</h3>
          <p className="mt-1 text-sm text-slate-300">Current dropout tiers across active students.</p>
          <div className="mt-6 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskDistribution}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={48}
                  outerRadius={88}
                  paddingAngle={4}
                >
                  {riskDistribution.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid #1e293b",
                    color: "#f8fafc"
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
          <h3 className="text-lg font-semibold text-white">Top At-Risk Students</h3>
          <p className="mt-1 text-sm text-slate-300">
            Sorted by predicted dropout probability.
          </p>
          <div className="mt-6 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.predictions.slice(0, 6)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis
                  dataKey="student.fullName"
                  tick={{ fill: "#cbd5e1", fontSize: 11 }}
                  interval={0}
                  angle={-20}
                  textAnchor="end"
                  height={70}
                />
                <YAxis tick={{ fill: "#cbd5e1", fontSize: 11 }} domain={[0, 1]} />
                <Tooltip
                  formatter={(value: number) => `${(value * 100).toFixed(1)}%`}
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid #1e293b",
                    color: "#f8fafc"
                  }}
                />
                <Bar dataKey="riskScore" fill="#22c55e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>

      <InterventionSuggestions predictions={data.predictions} />

      <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
        <h3 className="text-lg font-semibold text-white">Student Risk Table</h3>
        <p className="mt-1 text-sm text-slate-300">
          Last refreshed {new Date(data.generatedAt).toLocaleString("en-US", { hour12: false })}
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-800 text-left text-sm">
            <thead>
              <tr className="text-slate-300">
                <th className="px-2 py-3 font-semibold">Student</th>
                <th className="px-2 py-3 font-semibold">Risk</th>
                <th className="px-2 py-3 font-semibold">Reasons</th>
                <th className="px-2 py-3 font-semibold">Window</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {data.predictions.map((prediction) => (
                <tr key={prediction.student.studentId}>
                  <td className="px-2 py-3">
                    <p className="font-medium text-white">{prediction.student.fullName}</p>
                    <p className="text-xs text-slate-400">{prediction.student.email}</p>
                  </td>
                  <td className="px-2 py-3">
                    <span
                      className={
                        prediction.riskLevel === "high"
                          ? "text-red-300"
                          : prediction.riskLevel === "medium"
                            ? "text-amber-300"
                            : "text-emerald-300"
                      }
                    >
                      {(prediction.riskScore * 100).toFixed(1)}% ({prediction.riskLevel})
                    </span>
                  </td>
                  <td className="px-2 py-3 text-xs text-slate-300">{prediction.reasons.join(", ")}</td>
                  <td className="px-2 py-3">{prediction.predictedDropoutWindowDays} days</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
