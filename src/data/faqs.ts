export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  /** Show on the home page FAQ preview */
  featured: boolean;
  /** Show on the free trial page FAQ section */
  showOnTrialPage?: boolean;
}

export const faqsData: FaqItem[] = [
  {
    id: "free-trial",
    question: "Is the free trial really free?",
    answer:
      "Yes. The 3-day trial costs nothing. At the end we talk about the right course and schedule, and you decide whether to continue.",
    featured: true,
    showOnTrialPage: true,
  },
  {
    id: "cost",
    question: "How much do classes cost?",
    answer:
      "Fees depend on the course, the student's level and how many classes per week. We discuss them with you personally during the free trial, so you can decide with the full picture.",
    featured: true,
    showOnTrialPage: true,
  },
  {
    id: "who-can-join",
    question: "Who can join?",
    answer:
      "Children and adults, including complete beginners. If the student cannot yet read Arabic letters, we begin with Noorani Qaida.",
    featured: true,
    showOnTrialPage: false,
  },
  {
    id: "requirements",
    question: "What do I need for online classes?",
    answer:
      "A phone, tablet or computer with a stable internet connection and a working microphone. A camera is helpful. We will tell you how to join when we confirm your time.",
    featured: true,
    showOnTrialPage: true,
  },
  {
    id: "outside-pakistan",
    question: "Can I learn if I live outside Pakistan?",
    answer:
      "Yes. We teach students worldwide, including the UK, USA, Canada, Australia and the Gulf. Give us your time zone when you book and we will suggest suitable times.",
    featured: true,
    showOnTrialPage: false,
  },
  {
    id: "one-to-one",
    question: "Are the classes one-to-one?",
    answer:
      "Yes. Every lesson is a private session between one student and one teacher.",
    featured: false,
    showOnTrialPage: false,
  },
];
