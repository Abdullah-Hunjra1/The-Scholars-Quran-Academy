import { notFound } from "next/navigation";
import { type Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { coursesData, courseSharedCopy } from "@/data/courses";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { PageHero } from "@/components/shared/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/shared/Reveal";
import { JsonLd } from "@/components/shared/JsonLd";
import { FinalCta } from "@/components/sections/home/FinalCta";

interface CoursePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return coursesData.map((course) => ({
    slug: course.slug,
  }));
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = coursesData.find((c) => c.slug === slug);

  if (!course) {
    return buildMetadata({
      title: "Course Not Found",
      path: `/courses/${slug}`,
    });
  }

  return buildMetadata({
    title: course.metaTitle,
    description: course.metaDescription,
    path: `/courses/${course.slug}`,
  });
}

export default async function CourseDetailPage({ params }: CoursePageProps) {
  const { slug } = await params;
  const course = coursesData.find((c) => c.slug === slug);

  if (!course) {
    notFound();
  }

  const otherCourses = coursesData.filter((c) => c.slug !== course.slug);
  const waPrefillMessage = `Assalamu Alaikum, I would like to book a free trial for ${course.title}.`;
  const courseWaUrl = getWhatsAppUrl(waPrefillMessage);

  const accordionItems = course.faqs.map((faq, index) => ({
    id: `${course.slug}-faq-${index}`,
    question: faq.question,
    answer: faq.answer,
  }));

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Courses", href: "/courses" },
    { label: course.title, href: `/courses/${course.slug}` },
  ];

  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const courseUrl = `${baseUrl}/courses/${course.slug}`;

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.intro,
    url: courseUrl,
    provider: {
      "@type": "EducationalOrganization",
      name: siteConfig.name,
      url: baseUrl,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
    },
  };

  return (
    <>
      <JsonLd data={courseJsonLd} />
      {/* ── 1. Page Hero (sand tone for variety) ── */}
      <PageHero
        tone="sand"
        breadcrumbs={<Breadcrumbs items={breadcrumbItems} />}
        eyebrow="Course"
        title={course.heading}
        description={course.intro}
        actions={
          <>
            <Button href="/free-trial" variant="primary" size="lg">
              Book your free trial
            </Button>
            <Button
              href={courseWaUrl}
              external
              variant="link"
              showArrow
              className="px-2"
            >
              Chat on WhatsApp
            </Button>
          </>
        }
      />

      {/* ── 2. Course Details & At a Glance Body ── */}
      <Section
        tone="ivory"
        aria-labelledby="course-details-heading"
        className="py-16 md:py-24"
      >
        <Container>
          <h2 id="course-details-heading" className="sr-only">
            {course.title} Details
          </h2>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* ── Aside (on mobile: appears first; on desktop: sticky right column) ── */}
            <aside className="order-1 lg:order-2 lg:col-span-4">
              <div className="rounded-card border border-line bg-white p-6 shadow-xs lg:sticky lg:top-28 sm:p-8">
                <h3 className="font-serif text-h3 font-semibold text-ink-900">
                  At a glance
                </h3>

                <dl className="mt-6 divide-y divide-line/70 border-y border-line/70">
                  {courseSharedCopy.atAGlance.map((item) => (
                    <div
                      key={item.label}
                      className="flex flex-col py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <dt className="font-sans text-xs font-medium tracking-wide uppercase text-muted">
                        {item.label}
                      </dt>
                      <dd className="mt-1 font-sans text-sm font-semibold text-ink-900 sm:mt-0 sm:text-right">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 flex flex-col gap-3">
                  <Button
                    href="/free-trial"
                    variant="primary"
                    size="lg"
                    className="w-full justify-center"
                  >
                    Book your free trial
                  </Button>
                  <Button
                    href={courseWaUrl}
                    external
                    variant="link"
                    showArrow
                    className="justify-center py-2"
                  >
                    Chat on WhatsApp
                  </Button>
                </div>
              </div>
            </aside>

            {/* ── Main Column ── */}
            <div className="order-2 space-y-12 lg:order-1 lg:col-span-8 lg:space-y-16">
              {/* What you will learn */}
              <Reveal>
                <div>
                  <h2 className="font-serif text-h2 font-semibold tracking-tight text-ink-900">
                    What you will learn
                  </h2>
                  <ul className="mt-6 space-y-3.5" aria-label="Course curriculum points">
                    {course.learn.map((item) => (
                      <li key={item} className="flex items-start gap-3.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-gold-500"
                        />
                        <span className="font-sans text-base leading-relaxed text-text">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* Who this course is for */}
              <Reveal delay={0.06}>
                <div>
                  <h2 className="font-serif text-h2 font-semibold tracking-tight text-ink-900">
                    Who this course is for
                  </h2>
                  <p className="mt-4 max-w-[65ch] font-sans text-base leading-relaxed text-muted sm:text-lead">
                    {course.whoFor}
                  </p>
                </div>
              </Reveal>

              {/* How lessons work */}
              <Reveal delay={0.1}>
                <div>
                  <h2 className="font-serif text-h2 font-semibold tracking-tight text-ink-900">
                    How lessons work
                  </h2>
                  <p className="mt-4 max-w-[65ch] font-sans text-base leading-relaxed text-muted sm:text-lead">
                    {courseSharedCopy.howLessonsWork}
                  </p>
                </div>
              </Reveal>

              {/* What you need */}
              <Reveal delay={0.14}>
                <div>
                  <h2 className="font-serif text-h2 font-semibold tracking-tight text-ink-900">
                    What you need
                  </h2>
                  <p className="mt-4 max-w-[65ch] font-sans text-base leading-relaxed text-muted sm:text-lead">
                    {courseSharedCopy.whatYouNeed}
                  </p>
                </div>
              </Reveal>

              {/* Questions about {title} */}
              <Reveal delay={0.18}>
                <div>
                  <h2 className="font-serif text-h2 font-semibold tracking-tight text-ink-900">
                    Questions about {course.title}
                  </h2>
                  <div className="mt-6">
                    <Accordion items={accordionItems} />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* ── 3. Other Courses Section (ivory-100) ── */}
      <Section
        tone="sand"
        aria-labelledby="other-courses-heading"
        className="py-16 md:py-24"
      >
        <Container>
          <Reveal>
            <h2
              id="other-courses-heading"
              className="text-h2 font-serif font-semibold tracking-tight text-ink-900"
            >
              Other courses
            </h2>
          </Reveal>

          <div className="mt-10 sm:mt-12">
            <ul className="divide-y divide-line" aria-label="Other courses list">
              {otherCourses.map((other, index) => (
                <li key={other.slug}>
                  <Reveal delay={0.05 * index}>
                    <Link
                      href={`/courses/${other.slug}`}
                      className="group flex items-start justify-between gap-6 py-6 transition-colors duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-gold-700 rounded-sm"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-serif text-h3 font-semibold text-ink-900 transition-colors duration-200 group-hover:text-gold-700">
                          {other.title}
                        </p>
                        <p className="mt-1.5 max-w-[65ch] font-sans text-sm leading-relaxed text-muted">
                          {other.shortDescription}
                        </p>
                      </div>

                      <ArrowRight
                        aria-hidden="true"
                        className="mt-1 h-5 w-5 shrink-0 text-gold-500 opacity-60 transition-transform duration-200 group-hover:translate-x-1 group-hover:opacity-100"
                      />
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* ── 4. Final CTA ── */}
      <FinalCta />
    </>
  );
}
