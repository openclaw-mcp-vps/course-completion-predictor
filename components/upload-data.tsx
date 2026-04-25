"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const uploadSchema = z.object({
  file: z.custom<FileList>((value) => value instanceof FileList && value.length > 0, {
    message: "Select a CSV file before uploading."
  })
});

type UploadFormValues = z.infer<typeof uploadSchema>;

type UploadDataProps = {
  onUploadComplete?: () => void;
};

export function UploadData({ onUploadComplete }: UploadDataProps): React.JSX.Element {
  const [serverMessage, setServerMessage] = useState<string>("");
  const [serverError, setServerError] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<UploadFormValues>({
    resolver: zodResolver(uploadSchema)
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerMessage("");
    setServerError("");

    const csvFile = values.file.item(0);
    if (!csvFile) {
      setServerError("Select a CSV file before uploading.");
      return;
    }

    const formData = new FormData();
    formData.append("file", csvFile);

    const response = await fetch("/api/students", {
      method: "POST",
      body: formData
    });

    const payload = (await response.json()) as { message?: string; error?: string };

    if (!response.ok) {
      setServerError(payload.error ?? "Upload failed.");
      return;
    }

    setServerMessage(payload.message ?? "Upload complete.");
    reset();
    onUploadComplete?.();
  });

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-white">Upload Student Engagement CSV</h2>
        <p className="mt-2 text-sm text-slate-300">
          Required columns: fullName, email, totalLessons, completedLessons, assignmentsAssigned,
          assignmentsSubmitted, watchMinutes, loginCount7d, loginCount30d, forumPosts30d,
          supportTickets30d, refundRequested.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label htmlFor="file" className="mb-2 block text-sm font-medium text-slate-200">
            CSV file
          </label>
          <input
            id="file"
            type="file"
            accept=".csv,text/csv"
            className="block w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm text-slate-100 file:mr-4 file:rounded-md file:border-0 file:bg-emerald-500 file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-slate-950 hover:file:bg-emerald-400"
            {...register("file")}
          />
          {errors.file ? <p className="mt-2 text-sm text-red-300">{errors.file.message}</p> : null}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Uploading..." : "Ingest CSV"}
        </button>
      </form>

      {serverMessage ? <p className="mt-4 text-sm text-emerald-300">{serverMessage}</p> : null}
      {serverError ? <p className="mt-4 text-sm text-red-300">{serverError}</p> : null}
    </section>
  );
}
