"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FiMenu, FiMusic, FiX } from "react-icons/fi";
import { group, navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";
import ThemeToggle from "./ThemeToggle";
import { useSpotifyPlayer } from "./PersistentSpotifyPlayer";

export default function Navbar() {
  const pathname = usePathname();
  const { isOpen, toggleOpen } = useSpotifyPlayer();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors duration-200",
        scrolled
          ? "border-line bg-canvas/92 backdrop-blur-md"
          : "border-transparent bg-canvas/80 backdrop-blur-sm",
      )}
    >
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <span className="relative h-9 w-9 overflow-hidden rounded-full border border-line bg-cream">
            <Image
              src={group.logo}
              alt={`${group.shortName} crest`}
              fill
              sizes="36px"
              className="object-cover"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-semibold tracking-tight text-ink">
              {group.shortName}
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-editorial text-ink-subtle">
              BCS Gospel
            </span>
          </span>
        </Link>

        {/* Quiet Editorial Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1 text-xs font-semibold uppercase tracking-refined transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                  active
                    ? "text-ink"
                    : "text-ink-subtle hover:text-ink",
                )}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-1 h-[1.5px] bg-gold" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleOpen}
            aria-label={isOpen ? "Hide music player" : "Open music player"}
            className={cn(
              "hidden h-9 items-center gap-2 rounded-full border px-4 text-[11px] font-semibold uppercase tracking-refined transition-colors sm:inline-flex",
              isOpen
                ? "border-crimson bg-crimson text-cream"
                : "border-line text-ink-muted hover:border-line-strong hover:text-ink",
            )}
          >
            <FiMusic className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isOpen ? "Playing" : "Listen"}</span>
          </button>

          <ThemeToggle />

          <Link
            href="/contact"
            className="hidden h-9 items-center rounded-full bg-sapphire-deep px-5 text-[11px] font-semibold uppercase tracking-refined text-cream transition-colors hover:bg-sapphire dark:bg-gold dark:text-sapphire-deep dark:hover:bg-gold-light sm:inline-flex"
          >
            Bookings
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink md:hidden"
          >
            {mobileOpen ? (
              <FiX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <FiMenu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-line bg-canvas px-5 py-6 md:hidden"
        >
          <div className="flex flex-col divide-y divide-line">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "py-3.5 font-display text-2xl font-medium transition-colors",
                    active ? "text-sapphire dark:text-gold-light" : "text-ink",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                toggleOpen();
              }}
              className="btn-secondary flex-1"
            >
              <FiMusic className="h-3.5 w-3.5" aria-hidden="true" />
              Listen
            </button>
            <Link href="/contact" className="btn-primary flex-1">
              Bookings
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
