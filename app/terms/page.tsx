import type { Metadata } from "next";
import { PolicyView } from "@/components/content/PolicyView";
import { getPolicy } from "@/lib/data";

const policy = getPolicy("terms");

export const metadata: Metadata = {
  title: policy.title,
  description: policy.intro,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <PolicyView policy={policy} />;
}
