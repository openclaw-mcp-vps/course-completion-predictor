import type { EngagementFeatures, StudentRecord } from "@/types/student";

const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};

const safeRatio = (numerator: number, denominator: number, fallback = 0): number => {
  if (denominator <= 0) {
    return fallback;
  }
  return clamp(numerator / denominator, 0, 1);
};

export const analyzeStudentEngagement = (
  student: StudentRecord,
  referenceDate = new Date()
): EngagementFeatures => {
  const lastActiveDate = new Date(student.lastActiveAt);
  const inactivityDays = Math.max(
    0,
    Math.round((referenceDate.getTime() - lastActiveDate.getTime()) / (1000 * 60 * 60 * 24))
  );

  const lessonCompletionRate = safeRatio(student.completedLessons, student.totalLessons);
  const assignmentSubmissionRate = safeRatio(
    student.assignmentsSubmitted,
    student.assignmentsAssigned,
    1
  );

  const expectedWatchMinutes = Math.max(student.totalLessons * 18, 1);
  const watchConsistency = safeRatio(student.watchMinutes, expectedWatchMinutes);

  const weeklyLoginBaseline = student.loginCount30d / 4 || 1;
  const loginMomentum = clamp(student.loginCount7d / weeklyLoginBaseline, 0, 2);

  const communityParticipation = clamp(student.forumPosts30d / 8, 0, 1);
  const supportFriction = clamp(student.supportTickets30d / 4, 0, 1);
  const refundIntentSignal = student.refundRequested ? 1 : 0;

  const engagementScore = clamp(
    1 -
      (inactivityDays / 30) * 0.35 -
      (1 - lessonCompletionRate) * 0.2 -
      (1 - assignmentSubmissionRate) * 0.15 -
      (1 - watchConsistency) * 0.15 -
      supportFriction * 0.1 +
      communityParticipation * 0.08 +
      (loginMomentum / 2) * 0.07,
    0,
    1
  );

  return {
    inactivityDays,
    lessonCompletionRate,
    assignmentSubmissionRate,
    watchConsistency,
    loginMomentum,
    communityParticipation,
    supportFriction,
    refundIntentSignal,
    engagementScore
  };
};
