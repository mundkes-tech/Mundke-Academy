/**
 * Page copy that is not stored in the database. Write plainly: short, concrete
 * sentences, no superlatives, no invented numbers or policies (see CLAUDE.md).
 */
import type { PhotoKey } from "./images";

export const admissionSteps = [
  { title: "Enquire", text: "Call, send a WhatsApp message or fill in the form. We call you back to talk about the student's class and goals." },
  { title: "Free demo class", text: "The student attends a regular class with a batch, at no cost, before you decide anything." },
  { title: "Counselling", text: "We talk through the right course and batch timing with the student and a parent." },
  { title: "Join", text: "Complete the admission form, agree the fee and payment schedule, and start classes." },
];

export const admissionDocuments = [
  "Latest mark sheet or school report card",
  "A photo ID of the student (school ID or Aadhaar card)",
  "Two passport-size photographs",
  "A parent's phone number and email address",
];

/**
 * Photos of real classes and events. Leave empty until the institute has its own;
 * while empty, the /gallery page returns 404 and is not linked anywhere.
 */
export const gallery: { photo: PhotoKey; caption: string }[] = [];

/** Plain facts that are true by definition, shown under the hero buttons. */
export const heroFacts = ["Classes 8 to 12", "GSEB and CBSE", "JEE", "NEET", "GUJCET"];

/** The typographic strip under the hero. */
export const teachStrip = ["Class 8", "Class 9", "Class 10", "Class 11 Science", "Class 12 Science", "JEE", "NEET", "GUJCET"];

/** Generic example week for "A typical week". Not a real timetable: actual timings are confirmed at admission. */
export type WeekBlock = { kind: "class" | "doubt" | "test"; label: string };
export const sampleWeek: { day: string; short: string; blocks: WeekBlock[] }[] = [
  { day: "Monday", short: "Mon", blocks: [{ kind: "class", label: "Class" }] },
  { day: "Tuesday", short: "Tue", blocks: [{ kind: "class", label: "Class" }, { kind: "doubt", label: "Doubt session" }] },
  { day: "Wednesday", short: "Wed", blocks: [{ kind: "class", label: "Class" }] },
  { day: "Thursday", short: "Thu", blocks: [{ kind: "class", label: "Class" }, { kind: "doubt", label: "Doubt session" }] },
  { day: "Friday", short: "Fri", blocks: [{ kind: "class", label: "Class" }] },
  { day: "Saturday", short: "Sat", blocks: [{ kind: "test", label: "Weekly test" }, { kind: "doubt", label: "Test review" }] },
];

export const classOptions = ["Class 8", "Class 9", "Class 10", "Class 11", "Class 12"] as const;

export const preferredTimes = ["Morning", "Afternoon", "Evening", "Weekend"] as const;

export const NOT_SURE_COURSE = "Not sure yet";
