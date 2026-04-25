import { NextResponse } from "next/server";

import { getStudents } from "@/lib/data-store";
import { predictStudentDropoutRisk, summarizePredictions } from "@/lib/ml-predictor";
import type { StudentRecord } from "@/types/student";

export async function GET(): Promise<NextResponse> {
  const students = await getStudents();
  const predictions = students
    .map((student) => predictStudentDropoutRisk(student))
    .sort((a, b) => b.riskScore - a.riskScore);

  const summary = summarizePredictions(predictions, 15);

  return NextResponse.json({
    predictions,
    summary,
    generatedAt: new Date().toISOString()
  });
}

export async function POST(request: Request): Promise<NextResponse> {
  const payload = (await request.json()) as { students?: StudentRecord[] };
  const students = Array.isArray(payload.students) ? payload.students : [];

  if (students.length === 0) {
    return NextResponse.json(
      { error: "Request body must include a non-empty students array." },
      { status: 400 }
    );
  }

  const predictions = students
    .map((student) => predictStudentDropoutRisk(student))
    .sort((a, b) => b.riskScore - a.riskScore);

  return NextResponse.json({
    predictions,
    summary: summarizePredictions(predictions, 15),
    generatedAt: new Date().toISOString()
  });
}
