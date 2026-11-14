import { type Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { coursesData } from "@/data/courses";
import { PageHero } from "@/components/shared/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/shared/Reveal";
import { FinalCta } from "@/components/sections/home/FinalCta";

export const metadata: Metadata = buildMetadata({
  title: "Online Quran & Arabic Courses",
  description:
    "Explore one-to-one online courses: Noorani Qaida, Quran reading with Tajweed, Hifz, Basic Arabic and Tafseer for kids and adults. 3-day free trial.",
  path: "/courses",
});

export default function CoursesPage() {
  return (
    <>
      {/* ── 1. Page Hero ── */}
      <PageHero
        tone="ink"
        eyebrow="Courses"
        title="Online Quran and Arabic courses"
        description="Five one-to-one courses, from the first Arabic letter to understanding the meaning of the Quran. Every course begins with a 3-day free trial."
      />

      {/* ── 2. All Courses Section ── */}
      <Section
        tone="ivory"
        aria-labelledby="all-courses-heading"
        className="py-16 md:py-24"
      >
        <Container>
          <Reveal>
            <h2
              id="all-courses-heading"
              className="text-h2 font-serif font-semibold tracking-tight text-ink-900"
            >
              Choose where to start.
            </h2>
            <p className="mt-3 max-w-[65ch] font-sans text-lead leading-relaxed text-muted">
              Not sure which course fits? Tell us what the student can do today
              and we will suggest a starting point.
            </p>
          </Reveal>

          <div className="mt-12 sm:mt-16">
            <ol className="divide-y divide-line" aria-label="Available courses">
              {coursesData.map((course, index) => {
                const num = String(index + 1).padStart(2, "0");

                return (
                  <li key={course.slug}>
                    <Reveal delay={0.06 * index}>
                      <Link
                        href={`/courses/${course.slug}`}
                        className="group grid grid-cols-1 gap-6 py-10 transition-colors duration-200 sm:py-12 lg:grid-cols-12 lg:gap-10 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-gold-700 rounded-sm"
                      >
                        {/* Left column: number and course title */}
                        <div className="flex items-start gap-5 lg:col-span-5">
                          <span
                            aria-hidden="true"
                            className="font-serif text-2xl font-semibold text-gold-500 tabular-nums sm:text-3xl"
                          >
                            {num}
                          </span>
                          <h3 className="font-serif text-h3 font-semibold text-ink-900 transition-colors duration-200 group-hover:text-gold-700 sm:text-2xl">
                            {course.title}
                          </h3>
                        </div>

                        {/* Right column: startHere + description + view link */}
                        <div className="flex flex-col justify-between gap-4 lg:col-span-7">
                          <div className="space-y-2.5">
                            <p className="font-sans text-sm text-text">
                              <span className="font-semibold text-gold-700">
                                Start here if{" "}
                              </span>
                              <span className="text-muted">
                                {course.startHere}
                              </span>
                            </p>
                            <p className="max-w-[60ch] font-sans text-base leading-relaxed text-muted">
                              {course.shortDescription}
                            </p>
                          </div>

                          <div className="pt-1">
                            <span className="inline-flex items-center gap-1.5 font-sans text-[15px] font-medium text-ink-900 transition-colors duration-200 group-hover:text-gold-700">
                              <span>View course</span>
                              <ArrowRight
                                aria-hidden="true"
                                className="h-4 w-4 text-gold-500 transition-transform duration-200 group-hover:translate-x-1"
                              />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </Container>
      </Section>

      {/* ── 3. Learn with a teacher of your own Section ── */}
      <Section
        tone="sand"
        aria-labelledby="learn-heading"
        className="py-16 md:py-24"
      >
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <h2
                id="learn-heading"
                className="text-h2 font-serif font-semibold tracking-tight text-ink-900"
              >
                Learn with a teacher of your own
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-5 font-sans text-base leading-relaxed text-muted sm:text-lead">
                At The Scholars Quran Academy, every course is taught live and
                one-to-one. The teacher listens to the student, corrects
                recitation as it happens and sets the pace, so a child learning
                the letters and an adult returning to the Quran each get
                lessons that fit them.
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-4 font-sans text-base leading-relaxed text-muted sm:text-lead">
                We teach students worldwide, including the UK, USA, Canada,
                Australia and the Gulf. Tell us your time zone when you book your
                free trial and we will suggest suitable times.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ── 4. Final CTA ── */}
      <FinalCta />
    </>
  );
}
