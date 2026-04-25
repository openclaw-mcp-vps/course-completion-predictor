import type { StudentRiskPrediction } from "@/types/student";

type InterventionSuggestionsProps = {
  predictions: StudentRiskPrediction[];
};

const urgencyLabel = {
  immediate: "Immediate",
  this_week: "This Week",
  this_month: "This Month"
} as const;

export function InterventionSuggestions({
  predictions
}: InterventionSuggestionsProps): React.JSX.Element {
  const targeted = predictions.filter((prediction) => prediction.riskLevel !== "low").slice(0, 6);

  if (targeted.length === 0) {
    return (
      <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
        <h3 className="text-lg font-semibold text-white">Intervention Queue</h3>
        <p className="mt-2 text-sm text-slate-300">
          No medium or high-risk students right now. Keep uploading weekly engagement snapshots to
          track early warning changes.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
      <h3 className="text-lg font-semibold text-white">Intervention Queue</h3>
      <p className="mt-2 text-sm text-slate-300">
        Prioritized outreach for students with active churn signals.
      </p>
      <div className="mt-5 space-y-4">
        {targeted.map((prediction) => (
          <article
            key={prediction.student.studentId}
            className="rounded-xl border border-slate-800 bg-slate-950/70 p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-white">{prediction.student.fullName}</p>
              <p className="text-xs text-slate-300">
                Risk {(prediction.riskScore * 100).toFixed(1)}% • {prediction.riskLevel.toUpperCase()}
              </p>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-200">
              {prediction.interventions.slice(0, 2).map((intervention) => (
                <li key={intervention.title}>
                  <span className="font-semibold text-emerald-300">
                    {urgencyLabel[intervention.urgency]}:
                  </span>{" "}
                  {intervention.title} - {intervention.rationale}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
