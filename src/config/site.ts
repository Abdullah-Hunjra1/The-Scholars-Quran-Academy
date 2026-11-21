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
    instagram: "https://www.instagram.com/thescholarsquranacademy",
    facebook: "https://www.facebook.com/thescholarsquranacademy" as string | null,
  },

  hasBrandLogo: true,

  trial: {
    duration: "3 days",
    isFree: true,
    description: "3 days, free",
  },

  founder: {
    name: "Hafiz Okasha Saif",
    role: "Founder & Lead Quran Instructor",
    bio: "Hafiz Okasha Saif is the founder of The Scholars Quran Academy and a Quran tutor who teaches students one-to-one.",
    photo: "/brand/founder.jpg" as string | null,
    qualification: "M.Phil Islamic Studies, Punjab University",
  },

  // Items awaiting official confirmation from the academy owner
  confirmations: {
    // TODO(confirm): Confirm male and female tutors are both available
    maleAndFemaleTutors: false,
    // TODO(confirm): Confirm teaching languages supported
    teachingLanguages: false,
    // TODO(confirm): Confirm academy operating and class schedule hours
    workingHours: false,
    founderQualifications: true,
  },
} as const;

export type SiteConfig = typeof siteConfig;
