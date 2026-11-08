import { notFound } from "next/navigation";
import { Metadata } from "next";
import { coursesData } from "@/data/courses";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { buildMetadata } from "@/lib/seo";

interface CourseDetailPageProps {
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
}: CourseDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = coursesData.find((c) => c.slug === slug);
  if (!course) {
    return buildMetadata({ title: "Course Not Found" });
  }

  return buildMetadata({
    title: course.title,
    description: course.shortDescription,
    path: `/courses/${course.slug}`,
  });
}

export default async function CourseDetailPage({
  params,
}: CourseDetailPageProps) {
  const { slug } = await params;
  const course = coursesData.find((c) => c.slug === slug);

  if (!course) {
    notFound();
  }

  return (
    <Section tone="ivory">
      <Container className="max-w-3xl">
        <span className="text-gold-700 mb-2 block font-sans text-xs font-bold tracking-[0.2em] uppercase sm:text-sm">
          Course Overview
        </span>
        <h1 className="text-h1 text-ink-900 mb-6 font-serif">{course.title}</h1>
        <p className="text-lead text-muted mb-8 leading-relaxed">
          {course.shortDescription}
        </p>

        <div className="bg-ivory-100/70 border-line rounded-card mb-8 border p-6">
          <p className="text-body text-text">
            Full syllabus and course schedule details will be introduced in
            Phase 3. Sign up for a free 3-day trial to experience personalized
            live instruction.
          </p>
        </div>

        <div className="flex gap-4">
          <Button href="/free-trial" variant="primary" size="lg">
            Book 3-Day Free Trial
          </Button>
          <Button href="/courses" variant="outline" size="lg">
            Back to All Courses
          </Button>
        </div>
      </Container>
    </Section>
  );
}
