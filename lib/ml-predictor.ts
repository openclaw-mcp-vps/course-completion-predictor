import { Matrix } from "ml-matrix";

import { analyzeStudentEngagement } from "@/lib/engagement-analyzer";
import type {
  InterventionSuggestion,
  PredictionSummary,
  RiskLevel,
  StudentRecord,
  StudentRiskPrediction
} from "@/types/student";

const MODEL_WEIGHTS = Matrix.columnVector([
  -1.65,
  2.35,
  1.8,
  1.45,
  1.1,
  0.9,
  0.95,
  1.55,
  0.7
]);

const sigmoid = (value: number): number => {
  return 1 / (1 + Math.exp(-value));
};

const riskLevelForScore = (score: number): RiskLevel => {
  if (score >= 0.7) {
    return "high";
  }
  if (score >= 0.4) {
    return "medium";
  }
  return "low";
};

const buildReasons = (student: StudentRecord): string[] => {
  const features = analyzeStudentEngagement(student);
  const reasons: string[] = [];

  if (features.inactivityDays >= 7) {
    reasons.push(`${features.inactivityDays} days since last activity`);
  }
  if (features.lessonCompletionRate < 0.35) {
    reasons.push("low lesson completion progress");
  }
  if (features.assignmentSubmissionRate < 0.5) {
    reasons.push("missing assignment momentum");
  }
  if (features.watchConsistency < 0.45) {
    reasons.push("video watch time below expected pace");
  }
  if (features.supportFriction > 0.5) {
    reasons.push("multiple support blockers in the last 30 days");
  }
  if (features.refundIntentSignal > 0) {
    reasons.push("refund intent detected");
  }

  if (reasons.length === 0) {
    reasons.push("stable engagement and healthy completion pace");
  }

  return reasons;
};

const buildInterventions = (
  student: StudentRecord,
  riskScore: number
): InterventionSuggestion[] => {
  const features = analyzeStudentEngagement(student);
  const suggestions: InterventionSuggestion[] = [];

  if (features.inactivityDays >= 5) {
    suggestions.push({
      title: "48-hour reactivation sequence",
      rationale:
        "Send a short win-focused email and SMS with one lesson checkpoint to restart momentum.",
      urgency: "immediate"
    });
  }

  if (features.lessonCompletionRate < 0.45) {
    suggestions.push({
      title: "Scope down this week's milestone",
      rationale:
        "Offer a simplified 3-lesson path so the student can hit a visible outcome quickly.",
      urgency: "this_week"
    });
  }

  if (features.assignmentSubmissionRate < 0.5) {
    suggestions.push({
      title: "Assignment rescue office hour",
      rationale:
        "Invite student to a live working session focused on the next assignment submission.",
      urgency: "this_week"
    });
  }

  if (features.supportFriction >= 0.5) {
    suggestions.push({
      title: "Priority support callback",
      rationale:
        "Resolve blockers by phone or live chat and convert unresolved tickets into action steps.",
      urgency: "immediate"
    });
  }

  if (student.refundRequested) {
    suggestions.push({
      title: "Save-at-risk retention offer",
      rationale:
        "Provide a personalized plan extension and accountability check-ins before refund window closes.",
      urgency: "immediate"
    });
  }

  if (riskScore < 0.4) {
    suggestions.push({
      title: "Keep momentum with weekly wins",
      rationale:
        "Congratulate progress and recommend one advanced module to maintain commitment.",
      urgency: "this_month"
    });
  }

  return suggestions.slice(0, 4);
};

export const predictStudentDropoutRisk = (student: StudentRecord): StudentRiskPrediction => {
  const features = analyzeStudentEngagement(student);

  const featureVector = Matrix.rowVector([
    1,
    Math.min(features.inactivityDays / 21, 1),
    1 - features.lessonCompletionRate,
    1 - features.assignmentSubmissionRate,
    1 - features.watchConsistency,
    1 - Math.min(features.loginMomentum / 2, 1),
    features.supportFriction,
    features.refundIntentSignal,
    1 - features.communityParticipation
  ]);

  const logit = featureVector.mmul(MODEL_WEIGHTS).get(0, 0);
  const riskScore = Number(sigmoid(logit).toFixed(4));
  const riskLevel = riskLevelForScore(riskScore);
  const confidence = Number((Math.abs(riskScore - 0.5) * 2).toFixed(4));

  return {
    student,
    features,
    riskScore,
    riskLevel,
    confidence,
    predictedDropoutWindowDays:
      riskLevel === "high" ? 7 : riskLevel === "medium" ? 21 : 45,
    reasons: buildReasons(student),
    interventions: buildInterventions(student, riskScore),
    generatedAt: new Date().toISOString()
  };
};

export const summarizePredictions = (
  predictions: StudentRiskPrediction[],
  monthlyCourseValue = 15
): PredictionSummary => {
  const totalStudents = predictions.length;
  const highRiskCount = predictions.filter((prediction) => prediction.riskLevel === "high").length;
  const mediumRiskCount = predictions.filter((prediction) => prediction.riskLevel === "medium").length;
  const lowRiskCount = predictions.filter((prediction) => prediction.riskLevel === "low").length;

  const averageRiskScore =
    totalStudents === 0
      ? 0
      : predictions.reduce((sum, prediction) => sum + prediction.riskScore, 0) / totalStudents;

  const estimatedMonthlyRevenueAtRisk = predictions.reduce((sum, prediction) => {
    return sum + prediction.riskScore * monthlyCourseValue;
  }, 0);

  return {
    totalStudents,
    highRiskCount,
    mediumRiskCount,
    lowRiskCount,
    averageRiskScore: Number(averageRiskScore.toFixed(4)),
    estimatedMonthlyRevenueAtRisk: Number(estimatedMonthlyRevenueAtRisk.toFixed(2))
  };
};
