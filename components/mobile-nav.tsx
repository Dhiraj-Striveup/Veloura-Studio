"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "#treatments", label: "Treatments" },
  { href: "#salon", label: "The Salon" },
  { href: "#gallery", label: "Gallery" },
  { href: "#faq", label: "FAQ" },
  { href: "#booking", label: "Book" }
];

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={isOpen}
        aria-controls="nav-menu"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="sr-only">Toggle menu</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      <div className={`nav-menu ${isOpen ? "is-open" : ""}`} id="nav-menu">
        {links.map((link) => (
          <Link href={link.href} key={link.href} onClick={() => setIsOpen(false)}>
            {link.label}
          </Link>
        ))}
      </div>
    </>
  );
}
