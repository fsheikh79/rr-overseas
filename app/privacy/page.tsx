import type { Metadata } from "next";
import { PolicyView } from "@/components/content/PolicyView";
import { getPolicy } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

const policy = getPolicy("privacy");

export const metadata: Metadata = pageMetadata({
  title: policy.title,
  description: policy.intro,
  path: "/privacy",
});

export default function PrivacyPage() {
  return <PolicyView policy={policy} />;
}
