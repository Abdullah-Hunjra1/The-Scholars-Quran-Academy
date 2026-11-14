import { type Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { WhoWeTeachSection } from "@/components/sections/home/WhoWeTeachSection";
import { CoursesPreview } from "@/components/sections/home/CoursesPreview";
import { HowItWorksSection } from "@/components/sections/home/HowItWorksSection";
import { WhyOneToOneSection } from "@/components/sections/home/WhyOneToOneSection";
import { FounderSection } from "@/components/sections/home/FounderSection";
import { FaqPreview } from "@/components/sections/home/FaqPreview";
import { FinalCta } from "@/components/sections/home/FinalCta";

export const metadata: Metadata = buildMetadata({
  title: "Online Quran Classes for Kids & Adults | The Scholars",
  absoluteTitle: true,
  description:
    "Live one-to-one online Quran classes for children and adults worldwide. Noorani Qaida, Tajweed, Hifz, Arabic and Tafseer. Book a 3-day free trial.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhoWeTeachSection />
      <CoursesPreview />
      <HowItWorksSection />
      <WhyOneToOneSection />
      <FounderSection />
      <FaqPreview />
      <FinalCta />
    </>
  );
}
