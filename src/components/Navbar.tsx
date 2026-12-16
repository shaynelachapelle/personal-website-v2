"use client";

import { useState, useEffect, useRef } from "react";

const navLinks = [
  { label: "HOME",       href: "#",           section: "" },
  { label: "ABOUT",      href: "#about",      section: "about" },
  { label: "EXPERIENCE", href: "#experience", section: "experience" },
  { label: "PROJECTS",   href: "#projects",   section: "projects" },
  { label: "SKILLS",     href: "#skills",     section: "skills" },
  { label: "CONTACT",    href: "#contact",    section: "contact" },
];

const navStyle: React.CSSProperties = {
  backgroundImage:
    'url("/images/wavecut.png"), linear-gradient(to right, bisque, #ffd8b1)',
  backgroundAttachment: "fixed",
};

const MENU_CLOSE_MS = 150;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [hidden, setHidden] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const openRef = useRef(open);
  const holdVisibleUntil = useRef(0);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // A tap outside the header closes the menu and is not passed on to the page.
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (headerRef.current?.contains(e.target as Node)) return;
      e.preventDefault();
      e.stopPropagation();
      setOpen(false);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [open]);

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.section).filter(Boolean);

    const handleScroll = () => {
      const mid = window.scrollY + window.innerHeight / 2;
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= mid) current = id;
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Phones and short screens only (see the translate classes): hide on scroll down, reveal on scroll up.
  useEffect(() => {
    const THRESHOLD = 8;
    const HEADER_HEIGHT = 80;
    let anchorY = window.scrollY;

    const onScroll = () => {
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.min(Math.max(window.scrollY, 0), maxY);

      if (y < HEADER_HEIGHT || openRef.current || performance.now() < holdVisibleUntil.current) {
        setHidden(false);
        anchorY = y;
        return;
      }
      if (y - anchorY > THRESHOLD) {
        setHidden(true);
        anchorY = y;
      } else if (anchorY - y > THRESHOLD) {
        setHidden(false);
        anchorY = y;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-200 ease-out motion-reduce:transition-none ${
        hidden && !open
          ? "max-md:-translate-y-[calc(100%+16px)] [@media(max-height:500px)]:-translate-y-[calc(100%+16px)]"
          : ""
      }`}
      style={navStyle}
      onFocus={() => setHidden(false)}
    >
      <nav className="mx-auto h-20 flex items-center justify-evenly px-6">
        <ul className="hidden md:flex items-center justify-evenly w-full">
          {navLinks.map(({ label, href, section }) => {
            const active = activeSection === section;
            return (
              <li key={href} className="list-none">
                <a
                  href={href}
                  className={`underline-slide font-sans font-medium transition-colors duration-300 inline-flex items-center ${
                    active ? "text-[brown]" : "text-black"
                  }`}
                  style={{ fontSize: "clamp(1rem, 1vw, 1.25rem)" }}
                >
                  <span className={`transition-all duration-300 ${active ? "opacity-100 translate-x-0" : "opacity-0 translate-x-1"}`}>[</span>
                  <span>{label}</span>
                  <span className={`transition-all duration-300 ${active ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-1"}`}>]</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="md:hidden flex items-center justify-between w-full">
          <a href="#" className="font-display italic text-2xl font-medium text-black hover:text-[brown] transition-colors duration-200">SL</a>
          <button
            ref={menuButton}
            onClick={() => setOpen(!open)}
            className="relative text-2xl text-black w-8 h-8 flex items-center justify-center"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span aria-hidden="true" className={`absolute transition-all duration-200 ${open ? "opacity-0 rotate-90 scale-50" : "opacity-100 rotate-0 scale-100"}`}>☰</span>
            <span aria-hidden="true" className={`absolute transition-all duration-200 ${open ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-50"}`}>✕</span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        inert={!open}
        className={`md:hidden grid transition-[grid-template-rows,opacity] motion-reduce:transition-none ${
          open
            ? "grid-rows-[1fr] opacity-100 duration-[250ms] ease-out"
            : "grid-rows-[0fr] opacity-0 duration-150 ease-in"
        }`}
        style={navStyle}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="border-t border-dashed border-black/20 px-6 py-4 space-y-3">
            {navLinks.map(({ label, href, section }) => {
              const active = activeSection === section;
              return (
                <a
                  key={href}
                  href={href}
                  onClick={() => {
                    // Keep the header in place until the menu has finished closing.
                    holdVisibleUntil.current = performance.now() + MENU_CLOSE_MS + 50;
                    setOpen(false);
                  }}
                  className={`flex items-center font-medium transition-colors py-1 ${
                    active ? "text-[brown]" : "text-black hover:text-[brown]"
                  }`}
                >
                  <span className={`transition-all duration-300 ${active ? "opacity-100 translate-x-0" : "opacity-0 translate-x-1"}`}>[</span>
                  <span>{label}</span>
                  <span className={`transition-all duration-300 ${active ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-1"}`}>]</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="paper-edge" />
    </header>
  );
}
