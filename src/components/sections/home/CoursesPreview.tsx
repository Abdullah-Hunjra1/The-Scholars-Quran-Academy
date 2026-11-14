import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/shared/Reveal";
import { coursesData } from "@/data/courses";

/** Zero-pads a number to two digits: 1 → "01" */
function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function CoursesPreview() {
  return (
    <Section
      tone="sand"
      aria-labelledby="courses-heading"
      className="py-16 md:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[340px_1fr] lg:gap-16 xl:grid-cols-[380px_1fr]">
          {/* ── Left: sticky label column ── */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <span className="mb-3 inline-block font-sans text-xs font-bold tracking-[0.18em] uppercase text-gold-700 sm:text-sm">
                Courses
              </span>
              <h2
                id="courses-heading"
                className="text-h2 font-serif font-semibold tracking-tight text-ink-900"
              >
                From the first letter to the meaning of the Quran.
              </h2>
              <p className="mt-4 max-w-[48ch] font-sans text-base leading-relaxed text-muted">
                Start where you are. Each course is taught one-to-one, so the
                pace follows the student.
              </p>
              <div className="mt-8">
                <Button href="/courses" variant="link" showArrow>
                  View all courses
                </Button>
              </div>
            </Reveal>
          </div>

          {/* ── Right: numbered course rows ── */}
          <Reveal delay={0.08}>
            <ol className="divide-y divide-line" aria-label="Course list">
              {coursesData.map((course, index) => (
                <li key={course.slug}>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="group flex items-start gap-5 py-6 transition-colors duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-gold-700 rounded-sm"
                  >
                    {/* Numeral */}
                    <span
                      aria-hidden="true"
                      className="mt-0.5 w-9 shrink-0 font-serif text-sm font-semibold tabular-nums text-gold-500"
                    >
                      {pad(index + 1)}
                    </span>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <p className="relative inline-block font-serif text-h3 font-semibold text-ink-900 transition-colors duration-200 group-hover:text-gold-700">
                        {course.title}
                        {/* Growing gold underline on hover */}
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 left-0 h-px w-0 bg-gold-700 transition-all duration-300 group-hover:w-full"
                        />
                      </p>
                      <p className="mt-1.5 font-sans text-sm leading-relaxed text-muted">
                        {course.shortDescription}
                      </p>
                    </div>

                    {/* Arrow */}
                    <ArrowRight
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0 text-gold-500 opacity-60 transition-transform duration-200 group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
