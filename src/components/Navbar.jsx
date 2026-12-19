import React, { useEffect, useState } from "react";
import { Link } from "react-scroll";

// Single source of truth for the nav items. Add or reorder links here.
const NAV_LINKS = [
  { to: "home", label: "Home" },
  { to: "about", label: "About" },
  { to: "skills", label: "Skills" },
  { to: "experience", label: "Experience" },
  { to: "portfolio", label: "Portfolio" },
];

// Roughly the height of the sticky navbar, so sections don't hide beneath it.
const SCROLL_OFFSET = -80;

const scrollProps = {
  spy: true,
  smooth: true,
  duration: 500,
  offset: SCROLL_OFFSET,
};

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add a blurred background once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled || isOpen
          ? "bg-black/60 backdrop-blur-md border-b border-white/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4"
      >
        {/* Logo */}
        <Link
          to="home"
          href="#home"
          {...scrollProps}
          spy={false}
          className="block h-10 w-10 cursor-pointer"
          aria-label="Back to top"
        >
          <img
            src="/logo.png"
            alt="Logo"
            className="h-full w-full object-contain"
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 text-white md:flex">
          {NAV_LINKS.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                href={`#${to}`}
                {...scrollProps}
                activeClass="!text-blue-400 after:!scale-x-100"
                className="relative cursor-pointer pb-1 transition-colors hover:text-blue-400 focus-visible:outline-none focus-visible:text-blue-400 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-blue-400 after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <Link
          to="contact"
          href="#contact"
          {...scrollProps}
          className="hidden cursor-pointer rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 md:inline-block"
        >
          Contact me
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen((o) => !o)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300 md:hidden"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {isOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 ease-out ${
          isOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 pb-6 pt-2 text-white">
          {NAV_LINKS.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                href={`#${to}`}
                {...scrollProps}
                onClick={closeMenu}
                activeClass="!text-blue-400"
                tabIndex={isOpen ? 0 : -1}
                className="block cursor-pointer rounded-md px-3 py-3 transition-colors hover:bg-white/5 hover:text-blue-400"
              >
                {label}
              </Link>
            </li>
          ))}
          <li className="pt-3">
            <Link
              to="contact"
              href="#contact"
              {...scrollProps}
              onClick={closeMenu}
              tabIndex={isOpen ? 0 : -1}
              className="block cursor-pointer rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-3 text-center font-medium text-white shadow-lg"
            >
              Contact me
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Navbar;