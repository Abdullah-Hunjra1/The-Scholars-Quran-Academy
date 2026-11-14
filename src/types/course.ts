export interface CourseFaq {
  question: string;
  answer: string;
}

export interface Course {
  slug: string;
  title: string;
  shortDescription: string;
  heading: string;
  intro: string;
  startHere: string;
  learn: string[];
  whoFor: string;
  metaTitle: string;
  metaDescription: string;
  faqs: CourseFaq[];
}
