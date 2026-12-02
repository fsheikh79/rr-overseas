import type { Metadata } from "next";
import { PolicyView } from "@/components/content/PolicyView";
import { getPolicy } from "@/lib/data";

const policy = getPolicy("privacy");

export const metadata: Metadata = {
  title: policy.title,
  description: policy.intro,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <PolicyView policy={policy} />;
}
