/**
 * Photo set from images.unsplash.com: rooms, desks, books, a board and hands
 * writing. No identifiable faces, so nothing implies real students or teachers.
 * Every photo gets the same navy duotone (see .duotone in app/globals.css).
 */
import type { CourseCategory } from "./types";

export type Photo = { id: string; alt: string };

export const photos = {
  lectureRoom: { id: "1519452635265-7b1fbfd1e4e0", alt: "Rows of wooden seats in a lecture room" },
  library: { id: "1481627834876-b7833e8f5570", alt: "Tall bookshelves along a library aisle" },
  board: { id: "1635070041078-e363dbe005cb", alt: "A board covered with maths and physics working" },
  openBooks: { id: "1456513080510-7bf3a84b82f8", alt: "Open textbooks and a pen on a desk" },
  handWriting: { id: "1434030216411-0b793f4b4173", alt: "A hand writing notes on paper" },
  notebookDesk: { id: "1488190211105-8b0e65b80b4e", alt: "A notebook and pen on a wooden desk" },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/** Header photo for a course page, by category. */
export const coursePhoto: Record<CourseCategory, PhotoKey> = {
  School: "openBooks",
  JEE: "board",
  NEET: "notebookDesk",
  GUJCET: "handWriting",
  Foundation: "library",
};

/** Source URL at 2400px wide; next/image resizes it to the sizes each layout needs. */
export function photoSrc(key: PhotoKey) {
  return `https://images.unsplash.com/photo-${photos[key].id}?auto=format&fit=crop&w=2400&q=80`;
}

/** Ink-toned placeholder shown while a photo loads (matches the duotone shadows). */
export const blurDataURL =
  "data:image/svg+xml;base64," +
  btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="8" height="5"><rect width="8" height="5" fill="#2A3550"/></svg>`);
