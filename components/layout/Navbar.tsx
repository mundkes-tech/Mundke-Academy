"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { BOOK_DEMO_HREF, type NavLink } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { buttonClasses } from "@/components/ui/Button";
import { Logo } from "./Logo";

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

type ListProps = { links: NavLink[]; variant: "desktop" | "mobile"; onNavigate?: () => void };

function LinkList({ links, variant, onNavigate, pathname }: ListProps & { pathname: string | null }) {
  if (variant === "desktop") {
    return (
      <ul className="flex items-center gap-7">
        {links.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "link-quiet inline-flex min-h-11 items-center text-[0.95rem]",
                  active ? "text-ink underline decoration-accent!" : "text-ink-soft hover:text-ink",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }
  return (
    <ul>
      {links.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <li key={item.href} className="border-b border-line">
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn("flex min-h-14 items-center font-serif text-2xl", active ? "text-accent-ink" : "text-ink")}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Reads the pathname (request data), so it sits in its own Suspense boundary. */
function ActiveLinkList(props: ListProps) {
  return <LinkList {...props} pathname={usePathname()} />;
}

function NavLinks(props: ListProps) {
  return (
    <Suspense fallback={<LinkList {...props} pathname={null} />}>
      <ActiveLinkList {...props} />
    </Suspense>
  );
}

export function Navbar({ links }: { links: NavLink[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const mobileLinks = [{ label: "Home", href: "/" }, ...links, { label: "Login", href: "/login" }];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-paper/95 backdrop-blur-sm transition-colors duration-300",
        scrolled || open ? "border-line" : "border-transparent",
      )}
    >
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-3">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <NavLinks links={links} variant="desktop" />
        </nav>

        <div className="flex items-center gap-2 sm:gap-5">
          <Link href="/login" className="link-quiet hidden min-h-11 items-center text-[0.95rem] text-muted hover:text-ink lg:inline-flex">
            Login
          </Link>
          <Link href={BOOK_DEMO_HREF} className={buttonClasses({ size: "sm" })}>
            <span className="sm:hidden">Free demo</span>
            <span className="hidden sm:inline">Book a free demo</span>
          </Link>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-md text-ink lg:hidden"
          >
            {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
          </button>
        </div>
      </div>

      <div id={menuId} ref={panelRef} hidden={!open} className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-paper lg:hidden">
        <nav aria-label="Mobile" className="wrap py-4">
          <NavLinks links={mobileLinks} variant="mobile" onNavigate={close} />
          <Link href={BOOK_DEMO_HREF} onClick={close} className={buttonClasses({ className: "mt-8 w-full" })}>
            Book a free demo
          </Link>
        </nav>
      </div>
    </header>
  );
}
