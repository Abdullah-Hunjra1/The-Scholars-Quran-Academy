import type { Course } from "@/types/course";

export type { Course, CourseFaq } from "@/types/course";
export type CourseItem = Course;

export const courseSharedCopy = {
  howLessonsWork:
    "Every lesson is live and one-to-one. Your teacher listens, corrects as you go and guides what to practise before the next lesson. You begin with a 3-day free trial, and fees are discussed with you personally during it.",
  whatYouNeed:
    "A phone, tablet or computer with a stable internet connection and a working microphone. A camera is helpful.",
  atAGlance: [
    { label: "Format", value: "Live, one-to-one, online" },
    { label: "Suitable for", value: "Children and adults" },
    { label: "Start with", value: "3-day free trial" },
    { label: "Fees", value: "Discussed personally during the trial" },
  ] as const,
};

export const coursesData: Course[] = [
  {
    slug: "noorani-qaida",
    title: "Noorani Qaida (Basic Qaida)",
    shortDescription:
      "Master Arabic alphabet pronunciation, phonetics, and basic reading rules for beginners and children.",
    heading: "Noorani Qaida online, one-to-one",
    intro:
      "Noorani Qaida is the first step to reading the Quran. In private live lessons, your teacher takes the student through the Arabic letters and sounds one stage at a time, until they are ready to begin reading the Quran.",
    startHere: "You cannot yet read Arabic letters.",
    learn: [
      "The Arabic letters, their shapes and their sounds",
      "Short vowels (harakat) and how they change a sound",
      "Tanween, sukoon and shaddah",
      "Long vowels and elongation (madd) at a beginner level",
      "Joining letters to read full words and short phrases",
    ],
    whoFor:
      "Children and adults who have never read Arabic script, and anyone who wants to rebuild a weak foundation before moving on to Quran reading.",
    metaTitle: "Noorani Qaida Online Classes",
    metaDescription:
      "One-to-one online Noorani Qaida classes for kids and adults. Learn the Arabic letters, sounds and vowels step by step. Book a 3-day free trial.",
    faqs: [
      {
        question: "Is Noorani Qaida only for children?",
        answer:
          "No. It is the foundation for any beginner, child or adult, who cannot yet read Arabic script.",
      },
      {
        question: "How long does it take to finish?",
        answer:
          "It depends on the student's age, how much they practise and how often they attend. Your teacher will give you a realistic idea after the free trial.",
      },
    ],
  },
  {
    slug: "quran-reading-with-tajweed",
    title: "Quran Reading with Tajweed",
    shortDescription:
      "Learn fluent Quranic recitation with precise articulation points and classical Tajweed rules.",
    heading: "Learn Quran reading with Tajweed online",
    intro:
      "Once the letters are secure, the next step is reading the Quran correctly. In one-to-one lessons the teacher listens to every recitation and corrects pronunciation and Tajweed as you read.",
    startHere:
      "You can read Arabic letters and want to read the Quran correctly.",
    learn: [
      "Reading the Quran fluently from the Mushaf",
      "Pronouncing each letter from its correct point of articulation (makharij)",
      "Core Tajweed rules, introduced gradually and practised in recitation",
      "Stopping and starting rules at a beginner level, as the student progresses",
      "Steady, confident recitation built through regular practice",
    ],
    whoFor:
      "Students who can read Arabic letters and want to read the Quran properly, and readers who learned without Tajweed and want to correct their recitation.",
    metaTitle: "Online Tajweed Classes",
    metaDescription:
      "Learn to read the Quran with Tajweed in live one-to-one online lessons for children and adults. Correct pronunciation and recitation. Free 3-day trial.",
    faqs: [
      {
        question: "Can I join if I already read the Quran?",
        answer:
          "Yes. Your teacher will first listen to your recitation, then plan lessons around the areas that need work.",
      },
      {
        question: "Do I need to finish Noorani Qaida first?",
        answer:
          "If you can read Arabic letters and short words, you can start here. If not, we begin with Noorani Qaida.",
      },
    ],
  },
  {
    slug: "quran-memorization-hifz",
    title: "Quran Memorization (Hifz)",
    shortDescription:
      "Structured one-on-one Hifz program designed for steady retention, daily revision, and continuous evaluation.",
    heading: "Quran memorisation (Hifz) online",
    intro:
      "Hifz is a long commitment, and it goes best with a steady routine and a teacher who checks every lesson. In one-to-one classes, the student memorises new portions, revises earlier ones and recites to the teacher at each session.",
    startHere: "You read the Quran fluently and want to memorise.",
    learn: [
      "Memorising new portions at a pace the student can sustain",
      "Regular revision of what has already been memorised",
      "Correct recitation and Tajweed while memorising",
      "A clear routine for daily practice and review at home",
      "Recitation heard and corrected by the teacher in every lesson",
    ],
    whoFor:
      "Children and adults who can already read the Quran with reasonable fluency and want to begin memorising, whether a short surah or a long-term Hifz journey.",
    metaTitle: "Online Quran Hifz Classes",
    metaDescription:
      "Online Hifz classes with live one-to-one teaching for children and adults. Memorise, revise and recite with correct Tajweed. Book a 3-day free trial.",
    faqs: [
      {
        question: "Can adults memorise the Quran?",
        answer:
          "Yes. Adults can begin at any stage, and the plan is built around the time you can give each day.",
      },
      {
        question: "How do I begin Hifz?",
        answer:
          "Start with the free trial. Your teacher will listen to your reading and recitation and suggest where to begin.",
      },
    ],
  },
  {
    slug: "basic-arabic-for-beginners",
    title: "Basic Arabic for Beginners",
    shortDescription:
      "Foundational Arabic language skills covering grammar, essential vocabulary, and conversational comprehension.",
    heading: "Basic Arabic for beginners, online",
    intro:
      "Learn the foundations of the Arabic language in private lessons: letters, everyday words, simple sentences and the vocabulary you meet when reading the Quran.",
    startHere: "You want to learn the language from zero.",
    learn: [
      "Arabic reading and writing basics",
      "Everyday and Quranic vocabulary",
      "Simple sentence structure",
      "Listening and speaking practice at a beginner level",
      "Understanding common words used in prayer and in the Quran",
    ],
    whoFor:
      "Beginners of any age, and Quran readers who want to start understanding the words they recite.",
    metaTitle: "Online Arabic for Beginners",
    metaDescription:
      "Online Arabic classes for beginners with a live one-to-one teacher. Learn letters, vocabulary and simple sentences. Children and adults. 3-day free trial.",
    faqs: [
      {
        question: "Do I need to know any Arabic already?",
        answer: "No. This course starts from zero.",
      },
      {
        question: "Will it help me understand the Quran?",
        answer:
          "It builds the vocabulary and foundations that make the Quran easier to follow. For meaning verse by verse, see our Quran Translation and Tafseer course.",
      },
    ],
  },
  {
    slug: "quran-translation-and-tafseer",
    title: "Quran Translation and Tafseer",
    shortDescription:
      "In-depth word-by-word translation and contextual understanding of Quranic verses for adult learners.",
    heading: "Quran translation and Tafseer online",
    intro:
      "Understand what you recite. In private lessons the teacher goes through the meaning of the Quran with the student, explaining the background and message of the verses.",
    startHere: "You can read the Quran and want to understand it.",
    learn: [
      "The meaning of the verses in clear, simple language",
      "The background and context of the verses",
      "Key themes and lessons from each passage",
      "How to reflect on the Quran and apply it in daily life",
    ],
    whoFor:
      "Students who can already read the Quran and want to understand what they recite. No earlier study of Tafseer is needed.",
    metaTitle: "Online Quran Tafseer Classes",
    metaDescription:
      "Study Quran translation and Tafseer online in one-to-one lessons. Understand the meaning, context and message of the verses. Book a 3-day free trial.",
    faqs: [
      {
        question: "Do I need to read Arabic first?",
        answer:
          "Being able to read the Quran is helpful. If you are not there yet, your teacher can suggest where to begin.",
      },
      {
        question: "Is this suitable for children?",
        answer:
          "It suits older children and adults. Your teacher will adjust the explanation to the student's age.",
      },
    ],
  },
];
