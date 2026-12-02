import type { Metadata } from "next";
import { PolicyView } from "@/components/content/PolicyView";
import { getPolicy } from "@/lib/data";

const policy = getPolicy("shipping-policy");

export const metadata: Metadata = {
  title: policy.title,
  description: policy.intro,
  alternates: { canonical: "/shipping-policy" },
};

export default function ShippingPolicyPage() {
  return <PolicyView policy={policy} />;
}
