import type { StudentRecord } from "@/types/student";

const daysAgo = (days: number): string => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - days);
  return date.toISOString();
};

export const defaultStudents: StudentRecord[] = [
  {
    studentId: "s-1001",
    fullName: "Arianna Miles",
    email: "arianna@example.com",
    courseId: "creator-growth-masterclass",
    enrolledAt: daysAgo(48),
    lastActiveAt: daysAgo(1),
    totalLessons: 42,
    completedLessons: 31,
    assignmentsAssigned: 8,
    assignmentsSubmitted: 6,
    watchMinutes: 910,
    loginCount7d: 6,
    loginCount30d: 18,
    forumPosts30d: 7,
    supportTickets30d: 0,
    refundRequested: false
  },
  {
    studentId: "s-1002",
    fullName: "Ben Calder",
    email: "ben.calder@example.com",
    courseId: "creator-growth-masterclass",
    enrolledAt: daysAgo(35),
    lastActiveAt: daysAgo(9),
    totalLessons: 42,
    completedLessons: 9,
    assignmentsAssigned: 8,
    assignmentsSubmitted: 1,
    watchMinutes: 220,
    loginCount7d: 0,
    loginCount30d: 4,
    forumPosts30d: 0,
    supportTickets30d: 2,
    refundRequested: true
  },
  {
    studentId: "s-1003",
    fullName: "Camila Dorsey",
    email: "camila@example.com",
    courseId: "creator-growth-masterclass",
    enrolledAt: daysAgo(62),
    lastActiveAt: daysAgo(3),
    totalLessons: 42,
    completedLessons: 26,
    assignmentsAssigned: 8,
    assignmentsSubmitted: 5,
    watchMinutes: 760,
    loginCount7d: 4,
    loginCount30d: 11,
    forumPosts30d: 3,
    supportTickets30d: 1,
    refundRequested: false
  },
  {
    studentId: "s-1004",
    fullName: "Devin Hall",
    email: "devin.hall@example.com",
    courseId: "creator-growth-masterclass",
    enrolledAt: daysAgo(20),
    lastActiveAt: daysAgo(12),
    totalLessons: 42,
    completedLessons: 5,
    assignmentsAssigned: 8,
    assignmentsSubmitted: 0,
    watchMinutes: 145,
    loginCount7d: 0,
    loginCount30d: 2,
    forumPosts30d: 0,
    supportTickets30d: 3,
    refundRequested: false
  },
  {
    studentId: "s-1005",
    fullName: "Elliot Ramos",
    email: "elliot@example.com",
    courseId: "creator-growth-masterclass",
    enrolledAt: daysAgo(55),
    lastActiveAt: daysAgo(2),
    totalLessons: 42,
    completedLessons: 37,
    assignmentsAssigned: 8,
    assignmentsSubmitted: 8,
    watchMinutes: 1080,
    loginCount7d: 8,
    loginCount30d: 20,
    forumPosts30d: 5,
    supportTickets30d: 0,
    refundRequested: false
  }
];
