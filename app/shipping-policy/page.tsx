import type { Metadata } from "next";
import { PolicyView } from "@/components/content/PolicyView";
import { getPolicy } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

const policy = getPolicy("shipping-policy");

export const metadata: Metadata = pageMetadata({
  title: policy.title,
  description: policy.intro,
  path: "/shipping-policy",
});

export default function ShippingPolicyPage() {
  return <PolicyView policy={policy} />;
}
