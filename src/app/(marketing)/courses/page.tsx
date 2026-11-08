import { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { coursesData } from "@/data/courses";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Online Quran & Arabic Courses",
  description:
    "Explore our live one-to-one courses including Noorani Qaida, Quran Reading with Tajweed, Hifz, Arabic, and Tafseer.",
  path: "/courses",
});

export default function CoursesPage() {
  return (
    <Section tone="ivory">
      <Container>
        <SectionHeading
          eyebrow="Curriculum"
          title="Our Online Quran Courses"
          description="Tailored one-on-one sessions for learners of all ages and proficiency levels."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {coursesData.map((course) => (
            <div
              key={course.slug}
              className="rounded-card border-line flex flex-col justify-between border bg-white p-6"
            >
              <div>
                <h3 className="text-ink-900 mb-2 font-serif text-xl font-semibold">
                  {course.title}
                </h3>
                <p className="text-body text-muted mb-6 text-sm leading-relaxed">
                  {course.shortDescription}
                </p>
              </div>
              <Link
                href={`/courses/${course.slug}`}
                className="text-gold-700 hover:text-ink-900 inline-flex items-center gap-1 font-sans text-sm font-semibold transition-colors"
              >
                Learn More &rarr;
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
