export interface CourseItem {
  slug: string;
  title: string;
  shortDescription: string;
}

export const coursesData: CourseItem[] = [
  {
    slug: "noorani-qaida",
    title: "Noorani Qaida (Basic Qaida)",
    shortDescription:
      "Master Arabic alphabet pronunciation, phonetics, and basic reading rules for beginners and children.",
  },
  {
    slug: "quran-reading-with-tajweed",
    title: "Quran Reading with Tajweed",
    shortDescription:
      "Learn fluent Quranic recitation with precise articulation points and classical Tajweed rules.",
  },
  {
    slug: "quran-memorization-hifz",
    title: "Quran Memorization (Hifz)",
    shortDescription:
      "Structured one-on-one Hifz program designed for steady retention, daily revision, and continuous evaluation.",
  },
  {
    slug: "basic-arabic-for-beginners",
    title: "Basic Arabic for Beginners",
    shortDescription:
      "Foundational Arabic language skills covering grammar, essential vocabulary, and conversational comprehension.",
  },
  {
    slug: "quran-translation-and-tafseer",
    title: "Quran Translation and Tafseer",
    shortDescription:
      "In-depth word-by-word translation and contextual understanding of Quranic verses for adult learners.",
  },
];
