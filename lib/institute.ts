/**
 * Branding config: the single source of truth for the institute's identity.
 * Every component reads name, location, contact details and editable copy from
 * here. To re-brand the site, edit this file.
 *
 * Rule: never put invented facts here (student counts, results, years, awards).
 * Optional items left empty are hidden in the UI.
 */

export const institute = {
  name: "Mundke Academy",
  tagline: "Coaching Institute",
  description:
    "Mundke Academy is a coaching institute in Surat, Gujarat, for classes 8 to 12 (GSEB and CBSE), JEE, NEET and GUJCET.",

  location: {
    city: "Surat",
    region: "Gujarat",
    country: "IN",
    countryName: "India",
  },
  visitNote: "Visit by appointment: call or message us for directions.",

  /** Fill these in. Empty values are hidden everywhere (no empty tel: or mailto: links). */
  phone: "" as string, // shown as written, for example "+91 98xxx xxxxx"
  email: "" as string, // for example "info@example.com"
  whatsapp: "" as string, // digits with country code, no "+" or spaces, for example "9198xxxxxxxx"
  whatsappMessage: "Hello Mundke Academy, I would like to know about your courses and book a free demo class.",

  /** Optional. Add only real profiles: { label: "Instagram", platform: "instagram", href: "https://..." } */
  social: [] as { label: string; platform: "instagram" | "youtube" | "facebook" | "linkedin"; href: string }[],

  /** Optional office hours, for example { days: "Monday to Saturday", time: "4 pm to 8 pm" }. */
  hours: [] as { days: string; time: string }[],

  /** Optional top bar. Leave text empty to hide it. */
  announcement: { text: "" as string, href: "/admissions" },

  /** Optional figures. Add only verified numbers; the block is hidden while empty. */
  stats: [] as { value: string; label: string }[],

  /** Line in the footer. Set to "" to remove it. */
  demoNotice: "Demo website. Details to be confirmed by the institute." as string,

  /** What the institute teaches, shown on the home and about pages. */
  programmes: [
    { name: "Classes 8 to 10", detail: "GSEB and CBSE. Mathematics, Science and English.", category: "School" },
    { name: "Classes 11 and 12 Science", detail: "GSEB and CBSE. Physics, Chemistry, Mathematics and Biology.", category: "School" },
    { name: "JEE", detail: "JEE Main, with a foundation course from class 9.", category: "JEE" },
    { name: "NEET", detail: "NEET-UG, with a foundation course from class 9.", category: "NEET" },
    { name: "GUJCET", detail: "Gujarat Common Entrance Test for class 12 Science students.", category: "GUJCET" },
    { name: "Foundation and Olympiad", detail: "Problem solving for classes 8 to 10.", category: "Foundation" },
  ],

  /** How classes are run. Keep it to what the institute actually does. */
  howClassesRun: [
    { title: "Regular classes", text: "Classes run on a fixed timetable through the academic year, in small groups." },
    { title: "Weekly tests", text: "A short test on the week's chapters, checked and returned with comments." },
    { title: "Doubt sessions", text: "Set time after class to ask questions one to one." },
    { title: "Parent updates", text: "Attendance and test marks are shared with parents, with a meeting when needed." },
  ],
} as const;


/** tel: link for the phone number, or null when no number is set. */
export function phoneHref() {
  const digits = institute.phone.replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : null;
}

/** wa.me link with a prefilled message, or null when no WhatsApp number is set. */
export function whatsappLink(message: string = institute.whatsappMessage) {
  const number = institute.whatsapp.replace(/\D/g, "");
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : null;
}

export function locationLabel() {
  return `${institute.location.city}, ${institute.location.region}`;
}
