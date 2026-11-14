export type FaqGroup = "Getting started" | "Classes" | "Fees and location";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  group: FaqGroup;
  /** Show on the home page FAQ preview */
  featured: boolean;
  /** Show on the free trial page FAQ section */
  showOnTrialPage?: boolean;
}

export const faqsData: FaqItem[] = [
  // ── Group: Getting started ──
  {
    id: "how-to-book",
    question: "How do I book the free trial?",
    answer:
      "Message us on WhatsApp or email us with the student's name, age, country and preferred times, and we will reply with suitable slots. Our free trial page explains what to include.",
    group: "Getting started",
    featured: false,
    showOnTrialPage: false,
  },
  {
    id: "free-trial",
    question: "Is the free trial really free?",
    answer:
      "Yes. The 3-day trial costs nothing. At the end we talk about the right course and schedule, and you decide whether to continue.",
    group: "Getting started",
    featured: true,
    showOnTrialPage: true,
  },
  {
    id: "after-trial",
    question: "What happens after the free trial?",
    answer:
      "We have a short meeting to talk about the right course, schedule and fees. You then decide whether to continue.",
    group: "Getting started",
    featured: false,
    showOnTrialPage: false,
  },
  {
    id: "who-can-join",
    question: "Who can join?",
    answer:
      "Children and adults, including complete beginners. If the student cannot yet read Arabic letters, we begin with Noorani Qaida.",
    group: "Getting started",
    featured: true,
    showOnTrialPage: false,
  },

  // ── Group: Classes ──
  {
    id: "one-to-one",
    question: "Are the classes one-to-one?",
    answer:
      "Yes. Every lesson is a private session between one student and one teacher.",
    group: "Classes",
    featured: false,
    showOnTrialPage: false,
  },
  {
    id: "courses-offered",
    question: "Which courses do you offer?",
    answer:
      "Noorani Qaida, Quran reading with Tajweed, Quran memorisation (Hifz), Basic Arabic for beginners, and Quran translation and Tafseer. See the courses page for details.",
    group: "Classes",
    featured: false,
    showOnTrialPage: false,
  },
  {
    id: "requirements",
    question: "What do I need for online classes?",
    answer:
      "A phone, tablet or computer with a stable internet connection and a working microphone. A camera is helpful. We will tell you how to join when we confirm your time.",
    group: "Classes",
    featured: true,
    showOnTrialPage: true,
  },

  // ── Group: Fees and location ──
  {
    id: "cost",
    question: "How much do classes cost?",
    answer:
      "Fees depend on the course, the student's level and how many classes per week. We discuss them with you personally during the free trial, so you can decide with the full picture.",
    group: "Fees and location",
    featured: true,
    showOnTrialPage: true,
  },
  {
    id: "outside-pakistan",
    question: "Can I learn if I live outside Pakistan?",
    answer:
      "Yes. We teach students worldwide, including the UK, USA, Canada, Australia and the Gulf. Give us your time zone when you book and we will suggest suitable times.",
    group: "Fees and location",
    featured: true,
    showOnTrialPage: false,
  },
];
