import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { STAGE } from "@/lib/availability";
import "../review.css";

export const metadata: Metadata = {
  title: "Design review · Stack",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  alternates: { canonical: null },
};

/**
 * Internal design review. These routes exist only on preview deployments and local review builds
 * (STACK_SITE_STAGE=preview); production answers 404. Nothing here is a product claim: unreleased
 * experiences are framed as design work and mock integrations are labelled as mock-ups.
 */
export default function ReviewLayout({ children }: { children: React.ReactNode }) {
  if (STAGE === "production") notFound();
  return <div className="review">{children}</div>;
}
