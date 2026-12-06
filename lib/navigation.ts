import { gallery } from "./content";

export type NavLink = { label: string; href: string };

/** Optional sections that only exist when they have real content. */
export type Availability = { faculty: boolean; results: boolean };

export const NO_OPTIONAL_SECTIONS: Availability = { faculty: false, results: false };

export function mainNav(available: Availability): NavLink[] {
  return [
    { label: "Courses", href: "/courses" },
    ...(available.faculty ? [{ label: "Faculty", href: "/faculty" }] : []),
    ...(available.results ? [{ label: "Results", href: "/results" }] : []),
    { label: "Admissions", href: "/admissions" },
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ];
}

export function footerNav(available: Availability): NavLink[] {
  return [
    ...mainNav(available),
    ...(gallery.length ? [{ label: "Gallery", href: "/gallery" }] : []),
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ];
}

/** Where every "Book a free demo" link points. */
export const BOOK_DEMO_HREF = "/#book-demo";

/** Always-present routes, used by the sitemap. Optional sections are added there when they have content. */
export const staticRoutes = ["/", "/courses", "/admissions", "/about", "/faq", "/contact", "/privacy", "/terms"] as const;
