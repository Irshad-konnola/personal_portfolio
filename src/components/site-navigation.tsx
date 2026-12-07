"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const links = [
  { href: "/work", label: "Work" },
  { href: "/about#experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
];

export function SiteNavigation() {
  const pathname = usePathname();
  const disclosure = useRef<HTMLDetailsElement>(null);
  const previousPathname = useRef(pathname);
  useEffect(() => {
    if (previousPathname.current !== pathname && disclosure.current) {
      disclosure.current.open = false;
    }
    previousPathname.current = pathname;
  }, [pathname]);
  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (
        disclosure.current &&
        !disclosure.current.contains(event.target as Node)
      ) {
        disclosure.current.open = false;
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);
  function current(href: string) {
    return !href.includes("#") &&
      (pathname === href || (href === "/work" && pathname.startsWith("/work/")))
      ? ("page" as const)
      : undefined;
  }
  return (
    <>
      <nav className="desktop-navigation" aria-label="Main navigation">
        {links.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={current(href)}>
            {label}
          </Link>
        ))}
      </nav>
      <div className="header-actions">
        <Link href="/contact" className="nav-contact">
          Let’s talk
        </Link>
        <details
          ref={disclosure}
          className="mobile-navigation"
          onKeyDown={(event) => {
            if (event.key === "Escape" && event.currentTarget.open) {
              event.currentTarget.open = false;
              event.currentTarget.querySelector("summary")?.focus();
            }
          }}
        >
          <summary
            role="button"
            aria-label="Toggle navigation"
            aria-controls="mobile-navigation-links"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              aria-hidden="true"
            >
              <path
                className="menu-open-icon"
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                className="menu-close-icon"
                d="M5 5l14 14M19 5L5 19"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </summary>
          <nav
            id="mobile-navigation-links"
            aria-label="Mobile navigation"
            onClick={(event) => {
              if (
                (event.target as HTMLElement).closest("a") &&
                disclosure.current
              ) {
                disclosure.current.open = false;
              }
            }}
          >
            {links.map(({ href, label }) => (
              <Link key={href} href={href} aria-current={current(href)}>
                {label}
              </Link>
            ))}
            <Link href="/tencio" aria-current={current("/tencio")}>
              Tencio
            </Link>
            <Link href="/contact" aria-current={current("/contact")}>
              Contact
            </Link>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          </nav>
        </details>
      </div>
    </>
  );
}
