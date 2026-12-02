import type { Metadata } from "next";
import { PolicyView } from "@/components/content/PolicyView";
import { getPolicy } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

const policy = getPolicy("terms");

export const metadata: Metadata = pageMetadata({
  title: policy.title,
  description: policy.intro,
  path: "/terms",
});

export default function TermsPage() {
  return <PolicyView policy={policy} />;
}
