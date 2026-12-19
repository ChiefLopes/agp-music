"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { album, group, navLinks } from "@/lib/data";
import { useScrollPosition } from "@/lib/useScrollPosition";
import Button from "@/components/ui/Button";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { useSpotifyPlayer } from "@/components/ui/PersistentSpotifyPlayer";
import { platforms } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { easeEditorial } from "@/lib/motion";

export default function Navbar() {
  const pathname = usePathname();
  const scrolled = useScrollPosition(16);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const { isOpen: isPlayerOpen, toggleOpen: togglePlayer } = useSpotifyPlayer();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b-2 transition-colors duration-200",
          scrolled || open
            ? "border-outline bg-canvas/95 backdrop-blur-md"
            : "border-transparent bg-canvas/75 backdrop-blur-sm",
        )}
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        {/* Thin tricolor brand bar along top edge */}
        <div className="grid h-1 w-full grid-cols-3" aria-hidden="true">
          <div className="bg-sapphire" />
          <div className="bg-crimson" />
          <div className="bg-gold" />
        </div>

        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-8"
        >
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            aria-label={`${group.fullName} — Home`}
          >
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-outline shadow-cartoon-sm transition-transform duration-150 group-hover:-rotate-6 sm:h-11 sm:w-11">
              <Image
                src={group.logo}
                alt="AGP Music crest"
                fill
                sizes="44px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-display text-xl font-extrabold tracking-tight text-ink transition-colors group-hover:text-crimson dark:group-hover:text-gold-light sm:text-2xl">
                {group.shortName}
              </span>
              <span className="h-2 w-2 rounded-full bg-crimson" aria-hidden="true" />
            </div>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-2 md:flex">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "label-meta rounded-xl px-4 py-2 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                      active
                        ? "border-2 border-outline bg-gold text-sapphire-deep shadow-cartoon-sm"
                        : "border-2 border-transparent text-ink-muted hover:border-outline/30 hover:bg-surface hover:text-ink",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Player toggle + Theme toggle + Desktop CTA + Mobile toggle */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={togglePlayer}
              aria-pressed={isPlayerOpen}
              aria-label={isPlayerOpen ? "Hide music player" : "Open music player"}
              title={isPlayerOpen ? "Hide music player" : "Open music player"}
              className={cn(
                "flex h-10 items-center justify-center gap-1.5 rounded-xl border-2 border-outline px-2.5 shadow-cartoon-sm transition-all duration-150 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-cartoon active:translate-x-[2px] active:translate-y-[2px] active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:px-3",
                isPlayerOpen
                  ? "bg-gold text-sapphire-deep"
                  : "bg-card text-ink hover:bg-surface",
              )}
            >
              <span className="text-sm font-extrabold leading-none" aria-hidden="true">
                ♪
              </span>
              <span className="label-meta hidden text-[11px] sm:inline">
                Player
              </span>
            </button>

            <ThemeToggle />

            <Button
              href="/contact"
              variant="primary"
              className="hidden px-5 py-2.5 text-[11px] md:inline-flex"
            >
              Book Us
            </Button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="flex h-10 min-w-[44px] touch-manipulation items-center justify-center gap-2 rounded-xl border-2 border-outline bg-card px-3 text-ink shadow-cartoon-sm active:translate-x-[2px] active:translate-y-[2px] active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold md:hidden"
            >
              <span className="label-meta">{open ? "Close" : "Menu"}</span>
              <span className="relative flex h-4 w-4 flex-col justify-center gap-1" aria-hidden="true">
                <span
                  className={cn(
                    "block h-0.5 w-full rounded-full bg-ink transition-transform duration-200",
                    open && "translate-y-[3px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "block h-0.5 w-full rounded-full bg-ink transition-transform duration-200",
                    open && "-translate-y-[3px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: easeEditorial }}
            className="bg-halftone fixed inset-0 z-40 flex flex-col justify-between bg-canvas px-5 pb-8 pt-24 md:hidden"
            style={{ paddingTop: "calc(5.75rem + env(safe-area-inset-top, 0px))" }}
          >
            <ul className="space-y-3">
              {navLinks.map((link, i) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex min-h-[56px] items-center justify-between rounded-2xl border-2 border-outline px-5 py-3 shadow-cartoon-sm transition-colors",
                        active
                          ? "bg-gold text-sapphire-deep"
                          : "bg-card text-ink hover:bg-surface",
                      )}
                    >
                      <span className="font-display text-2xl font-bold">
                        {link.label}
                      </span>
                      <span className="label-meta tabular-nums opacity-75">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="space-y-5 pt-6">
              <Button
                href="/contact"
                variant="primary"
                onClick={() => setOpen(false)}
                className="w-full"
              >
                Book AGP Music
              </Button>

              <div className="flex items-center justify-between rounded-2xl border-2 border-outline bg-card px-5 py-3.5 shadow-cartoon-sm">
                <span className="label-meta text-ink-muted">Stream Now</span>
                <div className="flex items-center gap-2.5">
                  {platforms.map((p) => {
                    const { Icon, label, brand } = p;
                    return (
                      <a
                        key={p.key}
                        href={album.streaming[p.key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${album.title} on ${label}`}
                        className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-outline bg-surface"
                      >
                        <Icon className="h-4 w-4" style={{ color: brand }} aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
