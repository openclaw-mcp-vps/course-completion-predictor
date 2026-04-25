import { randomUUID } from "node:crypto";
import { Readable } from "node:stream";

import csv from "csv-parser";
import { NextResponse } from "next/server";

import { getStudents, upsertStudents } from "@/lib/data-store";
import type { StudentRecord } from "@/types/student";

const asString = (value: unknown): string => {
  if (typeof value === "string") {
    return value.trim();
  }
  if (typeof value === "number") {
    return String(value);
  }
  return "";
};

const asNumber = (value: unknown): number => {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : 0;
  }

  const normalized = asString(value).replace(/,/g, "");
  const parsed = Number.parseFloat(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
};

const asBoolean = (value: unknown): boolean => {
  if (typeof value === "boolean") {
    return value;
  }
  const normalized = asString(value).toLowerCase();
  return ["true", "1", "yes", "y", "refund", "requested"].includes(normalized);
};

const normalizeStudent = (raw: Record<string, unknown>): StudentRecord | null => {
  const email = asString(raw.email ?? raw.student_email ?? raw.contact_email).toLowerCase();
  const fullName = asString(raw.fullName ?? raw.full_name ?? raw.name);
  const courseId = asString(raw.courseId ?? raw.course_id ?? raw.course ?? "default-course");

  if (!email || !fullName) {
    return null;
  }

  const studentId =
    asString(raw.studentId ?? raw.student_id ?? raw.id) ||
    `${courseId}-${email.split("@")[0]}-${randomUUID().slice(0, 8)}`;

  const nowIso = new Date().toISOString();

  return {
    studentId,
    fullName,
    email,
    courseId,
    enrolledAt: asString(raw.enrolledAt ?? raw.enrolled_at) || nowIso,
    lastActiveAt: asString(raw.lastActiveAt ?? raw.last_active_at) || nowIso,
    totalLessons: Math.max(asNumber(raw.totalLessons ?? raw.total_lessons ?? 0), 0),
    completedLessons: Math.max(asNumber(raw.completedLessons ?? raw.completed_lessons ?? 0), 0),
    assignmentsAssigned: Math.max(
      asNumber(raw.assignmentsAssigned ?? raw.assignments_assigned ?? 0),
      0
    ),
    assignmentsSubmitted: Math.max(
      asNumber(raw.assignmentsSubmitted ?? raw.assignments_submitted ?? 0),
      0
    ),
    watchMinutes: Math.max(asNumber(raw.watchMinutes ?? raw.watch_minutes ?? 0), 0),
    loginCount7d: Math.max(asNumber(raw.loginCount7d ?? raw.login_count_7d ?? 0), 0),
    loginCount30d: Math.max(asNumber(raw.loginCount30d ?? raw.login_count_30d ?? 0), 0),
    forumPosts30d: Math.max(asNumber(raw.forumPosts30d ?? raw.forum_posts_30d ?? 0), 0),
    supportTickets30d: Math.max(
      asNumber(raw.supportTickets30d ?? raw.support_tickets_30d ?? 0),
      0
    ),
    refundRequested: asBoolean(raw.refundRequested ?? raw.refund_requested ?? false)
  };
};

const parseCsvFile = async (file: File): Promise<StudentRecord[]> => {
  const buffer = Buffer.from(await file.arrayBuffer());

  return new Promise((resolve, reject) => {
    const students: StudentRecord[] = [];

    Readable.from([buffer])
      .pipe(csv())
      .on("data", (row: Record<string, unknown>) => {
        const student = normalizeStudent(row);
        if (student) {
          students.push(student);
        }
      })
      .on("end", () => resolve(students))
      .on("error", (error) => reject(error));
  });
};

export async function GET(): Promise<NextResponse> {
  const students = await getStudents();
  return NextResponse.json({ students, count: students.length });
}

export async function POST(request: Request): Promise<NextResponse> {
  const contentType = request.headers.get("content-type") || "";

  if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();
    const fileEntry = formData.get("file");

    if (!(fileEntry instanceof File)) {
      return NextResponse.json({ error: "A CSV file is required." }, { status: 400 });
    }

    const students = await parseCsvFile(fileEntry);
    const inserted = await upsertStudents(students);

    return NextResponse.json({
      message: `Ingested ${inserted} student records from CSV.`,
      inserted,
      students
    });
  }

  const payload = (await request.json()) as unknown;
  const records = Array.isArray(payload)
    ? payload
    : Array.isArray((payload as { students?: unknown[] })?.students)
      ? ((payload as { students: unknown[] }).students as unknown[])
      : [payload];

  const students = records
    .map((record) => normalizeStudent((record as Record<string, unknown>) ?? {}))
    .filter((student): student is StudentRecord => student !== null);

  if (students.length === 0) {
    return NextResponse.json(
      {
        error:
          "No valid student records were found. Include at least fullName and email for each record."
      },
      { status: 400 }
    );
  }

  const inserted = await upsertStudents(students);
  return NextResponse.json({
    message: `Stored ${inserted} student records.`,
    inserted,
    students
  });
}
