export const siteConfig = {
  name: "The Scholars Quran Academy",
  shortName: "The Scholars",
  description:
    "Online live one-to-one Quran and Arabic classes for kids and adults worldwide. Learn Noorani Qaida, Tajweed, Hifz, and Arabic from certified tutors.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  allowIndexing: process.env.ALLOW_INDEXING === "true",

  contact: {
    whatsapp: {
      number: "923418466031", // Pure digits for wa.me
      display: "+92 341 8466031",
      defaultMessage:
        "Assalamu Alaikum, I would like to know more about your online Quran classes.",
    },
    email: "thescholarsquranacademy713@gmail.com",
    address: {
      sector: "H-10",
      city: "Islamabad",
      country: "Pakistan",
      formatted: "H-10, Islamabad, Pakistan",
      scope: "Online classes worldwide",
    },
  },

  socials: {
    instagram: "https://www.instagram.com/scholarsquranacademy",
    // TODO(content): Add official Facebook URL once confirmed by client.
    facebook: null as string | null,
  },

  // TODO(content): Set hasBrandLogo to true when public/brand/logo.png is placed
  hasBrandLogo: false,

  trial: {
    duration: "3 days",
    isFree: true,
    description: "3 days, free",
  },

  // TODO(content): Replace founder details and photo when owner provides official profile
  founder: {
    name: "TODO(content): Founder & Head Tutor",
    role: "Founder & Lead Quran Instructor",
    bio: "TODO(content): Experienced Quran and Arabic tutor dedicated to personalized one-on-one Islamic education.",
    photo: null as string | null, // Expected at /brand/founder.jpg
    // TODO(confirm): Confirm founder formal Islamic qualifications and certifications
    qualifications: "TODO(confirm): Certified in Tajweed and Islamic Studies",
  },

  // Items awaiting official confirmation from the academy owner
  confirmations: {
    // TODO(confirm): Confirm male and female tutors are both available
    maleAndFemaleTutors: true,
    // TODO(confirm): Confirm teaching languages supported
    teachingLanguages: ["English", "Urdu", "Arabic"] as const,
    // TODO(confirm): Confirm academy operating and class schedule hours
    workingHours: "24/7 flexible scheduling across global timezones",
  },
} as const;

export type SiteConfig = typeof siteConfig;
