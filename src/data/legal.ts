export const LEGAL_LAST_UPDATED = "28 November 2026";

export interface LegalInlineLink {
  before: string;
  label: string;
  href: string;
  after: string;
}

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  list?: string[];
  afterListParagraphs?: string[];
  inlineLink?: LegalInlineLink;
}

export interface LegalDocument {
  title: string;
  heroDescription: string;
  sections: LegalSection[];
}

export const privacyPolicyData: LegalDocument = {
  title: "Privacy Policy",
  heroDescription: "How we handle the details you send us.",
  sections: [
    {
      id: "who-we-are",
      heading: "Who we are",
      paragraphs: [
        'This website is run by The Scholars Quran Academy, an online academy based in Islamabad, Pakistan, offering live one-to-one Quran and Arabic classes. In this policy, "we" and "us" mean the academy.',
      ],
    },
    {
      id: "what-we-collect",
      heading: "What we collect",
      paragraphs: ["We collect only what you choose to send us."],
      list: [
        "Through the free trial form: your name, the student's name and age, your email address, WhatsApp number, country, time zone, preferred days and times, the course you are interested in, and any notes you add.",
        "Through the contact form: your name, email address, optional WhatsApp number and your message.",
        "Through WhatsApp or email: the details you include in your messages.",
      ],
      afterListParagraphs: [
        "We do not ask for payment details on this website.",
      ],
    },
    {
      id: "why-we-use-your-details",
      heading: "Why we use your details",
      paragraphs: [
        "We use your details to reply to your request, arrange the free trial, plan lessons that suit the student, and contact you about classes. We do not sell your details.",
      ],
    },
    {
      id: "children",
      heading: "Children",
      paragraphs: [
        "Our forms are meant to be filled in by a parent, guardian or adult. We ask for a child's name and age only so we can plan suitable lessons. If you believe a child has sent us details without a parent's knowledge, contact us and we will delete them.",
      ],
    },
    {
      id: "who-we-share-it-with",
      heading: "Who we share it with",
      paragraphs: [
        "We share details only with the services that help us run the website and receive your messages: our website hosting provider (Vercel) and our email delivery provider (Resend). They process the data on our behalf and may do so in other countries. Messages sent through WhatsApp are handled by WhatsApp under its own privacy policy.",
      ],
    },
    {
      id: "cookies-and-analytics",
      heading: "Cookies and analytics",
      paragraphs: [
        "At the time of writing, this website does not use advertising or tracking cookies and does not run analytics. If that changes, we will update this page.",
      ],
    },
    {
      id: "how-long-we-keep-it",
      heading: "How long we keep it",
      paragraphs: [
        "We keep your details for as long as needed for the purposes above, for example while we arrange your trial or teach the student. You can ask us to delete them at any time.",
      ],
    },
    {
      id: "your-choices",
      heading: "Your choices",
      paragraphs: [
        "You can ask to see, correct or delete the details we hold about you, or ask us to stop contacting you, by emailing us or messaging us on WhatsApp.",
      ],
    },
    {
      id: "security",
      heading: "Security",
      paragraphs: [
        "We take reasonable steps to protect the details you send us. No method of sending data over the internet is completely secure.",
      ],
    },
    {
      id: "changes-to-this-policy",
      heading: "Changes to this policy",
      paragraphs: [
        "We may update this policy. The date at the top shows when it was last changed.",
      ],
    },
  ],
};

export const termsOfUseData: LegalDocument = {
  title: "Terms of Use",
  heroDescription: "The terms for using our website and joining our classes.",
  sections: [
    {
      id: "about-these-terms",
      heading: "About these terms",
      paragraphs: [
        "These terms apply when you use the website of The Scholars Quran Academy or join our online classes. By using the website you agree to them. If you do not agree, please do not use the website.",
      ],
    },
    {
      id: "our-classes",
      heading: "Our classes",
      paragraphs: [
        "We offer live one-to-one online lessons in Noorani Qaida, Quran reading with Tajweed, Hifz, Basic Arabic and Quran translation and Tafseer. Course descriptions on this website are general. The course, schedule and plan for each student are agreed with you personally.",
      ],
    },
    {
      id: "free-trial",
      heading: "Free trial",
      paragraphs: [
        "New students can try classes free for three days. The trial is free of charge and you are under no obligation to continue. At the end we hold a short meeting to talk about the right course, schedule and fees.",
      ],
    },
    {
      id: "fees-and-payment",
      heading: "Fees and payment",
      paragraphs: [
        "Fees are not listed on this website. We discuss them with you personally during the free trial and agree them with you before you continue beyond it. Details such as payment method, schedule and cancellation are shared with you at that time.",
      ],
    },
    {
      id: "what-we-need-from-you",
      heading: "What we need from you",
      paragraphs: [
        "Students need a phone, tablet or computer with a stable internet connection and a working microphone. Please give us accurate information when you contact us. For children, a parent or guardian should arrange the classes.",
      ],
    },
    {
      id: "respectful-conduct",
      heading: "Respectful conduct",
      paragraphs: [
        "We ask students and parents to treat teachers and one another with respect. We may stop lessons if behaviour makes teaching impossible.",
      ],
    },
    {
      id: "website-content",
      heading: "Website content",
      paragraphs: [
        "The text, design, logo and images on this website belong to The Scholars Quran Academy or are used with permission. Please do not copy or reuse them without asking us first.",
      ],
    },
    {
      id: "accuracy-and-results",
      heading: "Accuracy and results",
      paragraphs: [
        "We try to keep this website accurate and available, but we do not promise it will always be error-free or uninterrupted. Learning depends on many things, including the student's practice, so we cannot guarantee specific results.",
      ],
    },
    {
      id: "limits-of-responsibility",
      heading: "Limits of responsibility",
      paragraphs: [
        "To the extent the law allows, we are not responsible for losses that result from using the website or from technical problems outside our control.",
      ],
    },
    {
      id: "privacy",
      heading: "Privacy",
      inlineLink: {
        before: "How we handle your details is explained in our ",
        label: "Privacy Policy",
        href: "/privacy-policy",
        after: ".",
      },
    },
    {
      id: "changes-to-these-terms",
      heading: "Changes to these terms",
      paragraphs: [
        "We may update these terms. The date at the top shows the latest version. Continuing to use the website after a change means you accept it.",
      ],
    },
  ],
};
