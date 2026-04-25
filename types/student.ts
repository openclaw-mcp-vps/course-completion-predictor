export type RiskLevel = "low" | "medium" | "high";

export type StudentRecord = {
  studentId: string;
  fullName: string;
  email: string;
  courseId: string;
  enrolledAt: string;
  lastActiveAt: string;
  totalLessons: number;
  completedLessons: number;
  assignmentsAssigned: number;
  assignmentsSubmitted: number;
  watchMinutes: number;
  loginCount7d: number;
  loginCount30d: number;
  forumPosts30d: number;
  supportTickets30d: number;
  refundRequested: boolean;
};

export type EngagementFeatures = {
  inactivityDays: number;
  lessonCompletionRate: number;
  assignmentSubmissionRate: number;
  watchConsistency: number;
  loginMomentum: number;
  communityParticipation: number;
  supportFriction: number;
  refundIntentSignal: number;
  engagementScore: number;
};

export type InterventionSuggestion = {
  title: string;
  rationale: string;
  urgency: "immediate" | "this_week" | "this_month";
};

export type StudentRiskPrediction = {
  student: StudentRecord;
  features: EngagementFeatures;
  riskScore: number;
  riskLevel: RiskLevel;
  confidence: number;
  predictedDropoutWindowDays: number;
  reasons: string[];
  interventions: InterventionSuggestion[];
  generatedAt: string;
};

export type PredictionSummary = {
  totalStudents: number;
  highRiskCount: number;
  mediumRiskCount: number;
  lowRiskCount: number;
  averageRiskScore: number;
  estimatedMonthlyRevenueAtRisk: number;
};
