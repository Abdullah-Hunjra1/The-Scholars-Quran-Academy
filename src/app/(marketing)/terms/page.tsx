import { type Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { termsOfUseData } from "@/data/legal";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Use",
  description:
    "The terms for using The Scholars Quran Academy website and joining our online Quran classes, including the free trial.",
  path: "/terms",
});

export default function TermsPage() {
  return <LegalPage document={termsOfUseData} path="/terms" />;
}
