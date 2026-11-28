import { type Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { privacyPolicyData } from "@/data/legal";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How The Scholars Quran Academy collects, uses and protects the details you send through our website forms, WhatsApp and email.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return <LegalPage document={privacyPolicyData} path="/privacy-policy" />;
}
