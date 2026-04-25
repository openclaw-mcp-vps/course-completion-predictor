import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

import { defaultStudents } from "@/lib/default-data";
import type { StudentRecord } from "@/types/student";

type PurchaseRecord = {
  email: string;
  purchasedAt: string;
  source: string;
  referenceId?: string;
};

const dataDir = path.join(process.cwd(), "data");
const studentsPath = path.join(dataDir, "students.json");
const purchasesPath = path.join(dataDir, "purchases.json");

const ensureDataDir = async (): Promise<void> => {
  await mkdir(dataDir, { recursive: true });
};

const readJson = async <T>(filePath: string, fallback: T): Promise<T> => {
  try {
    const content = await readFile(filePath, "utf8");
    return JSON.parse(content) as T;
  } catch {
    return fallback;
  }
};

const atomicWriteJson = async <T>(filePath: string, value: T): Promise<void> => {
  await ensureDataDir();
  const tmp = `${filePath}.tmp`;
  await writeFile(tmp, JSON.stringify(value, null, 2), "utf8");
  await rename(tmp, filePath);
};

export const getStudents = async (): Promise<StudentRecord[]> => {
  const students = await readJson<StudentRecord[]>(studentsPath, []);
  if (students.length > 0) {
    return students;
  }
  await atomicWriteJson(studentsPath, defaultStudents);
  return defaultStudents;
};

export const upsertStudents = async (incoming: StudentRecord[]): Promise<number> => {
  if (incoming.length === 0) {
    return 0;
  }

  const students = await getStudents();
  const index = new Map(students.map((student) => [student.studentId, student]));

  for (const student of incoming) {
    index.set(student.studentId, student);
  }

  const merged = Array.from(index.values());
  await atomicWriteJson(studentsPath, merged);
  return incoming.length;
};

export const getPurchases = async (): Promise<PurchaseRecord[]> => {
  return readJson<PurchaseRecord[]>(purchasesPath, []);
};

export const recordPurchase = async (purchase: PurchaseRecord): Promise<void> => {
  const purchases = await getPurchases();
  const alreadyTracked = purchases.some(
    (entry) =>
      entry.email.toLowerCase() === purchase.email.toLowerCase() &&
      entry.referenceId === purchase.referenceId
  );

  if (alreadyTracked) {
    return;
  }

  purchases.push(purchase);
  await atomicWriteJson(purchasesPath, purchases);
};

export const hasPurchaseForEmail = async (email: string): Promise<boolean> => {
  const purchases = await getPurchases();
  return purchases.some((purchase) => purchase.email.toLowerCase() === email.toLowerCase());
};
