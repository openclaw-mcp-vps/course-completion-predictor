import type { Metadata } from "next";

import "./globals.css";

const siteUrl = "https://course-completion-predictor.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Course Completion Predictor",
    template: "%s | Course Completion Predictor"
  },
  description:
    "Predict which students will drop out early, launch targeted interventions, and recover course revenue before churn happens.",
  keywords: [
    "course completion",
    "dropout prediction",
    "student retention",
    "creator education analytics",
    "online course analytics"
  ],
  openGraph: {
    title: "Course Completion Predictor",
    description:
      "Use engagement analytics to identify at-risk students and trigger interventions before they disappear.",
    type: "website",
    url: siteUrl,
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Course Completion Predictor dashboard preview"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Course Completion Predictor",
    description:
      "Predict early drop-off risk and improve completion rates with actionable intervention playbooks.",
    images: ["/og-image.svg"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>): React.JSX.Element {
  return (
    <html lang="en">
      <body className="bg-[#0d1117] text-slate-100 antialiased">{children}</body>
    </html>
  );
}
