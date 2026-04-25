/**
 * Legacy compatibility module.
 *
 * This codebase intentionally avoids heavy ORMs (including Prisma) to keep
 * deployment and build behavior deterministic on serverless platforms.
 *
 * If older code imports from "@/lib/prisma", migrate it to direct storage
 * helpers in "@/lib/data-store".
 */
export const prismaNotUsed = true;
