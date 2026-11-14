export interface StepItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const stepsData: StepItem[] = [
  {
    id: "step-1",
    number: "01",
    title: "Tell us about the student",
    description:
      "Fill in the short free-trial form or message us on WhatsApp. Share the student's age, level and time zone.",
  },
  {
    id: "step-2",
    number: "02",
    title: "We arrange your trial",
    description:
      "We reply with suitable times and introduce the tutor. Classes are scheduled around your time zone.",
  },
  {
    id: "step-3",
    number: "03",
    title: "Attend three free days",
    description:
      "Join live, one-to-one lessons for three days at no cost and see whether the teaching suits you.",
  },
  {
    id: "step-4",
    number: "04",
    title: "Choose a plan together",
    description:
      "During the trial we have a short meeting to talk about the right course, schedule and fees. Then you decide.",
  },
];
