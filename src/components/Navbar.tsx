"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { NAV_LINKS } from "@/data/kinetra";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-50 border-b border-surface-border/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center focus-visible:rounded-lg"
          aria-label="KINETRA Home"
          onClick={() => setMobileOpen(false)}
        >
          <img
            src="/brand/kinetra-logo-primary.svg"
            alt="KINETRA ENERGY SOLUTIONS LIMITED"
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        {/* Desktop navigation with shared sliding active pill */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "font-semibold text-navy"
                    : "text-ink-muted hover:text-navy"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-surface-soft"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <motion.div
            whileHover={prefersReduced ? undefined : { scale: 1.02 }}
            whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            className="hidden sm:block"
          >
            <Link
              href="/contact?type=investor"
              className="inline-flex items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-white shadow-subtle transition hover:bg-navy-light"
            >
              Partner With Us
              <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
            </Link>
          </motion.div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-xl border border-surface-border p-2 text-navy transition hover:bg-surface-soft lg:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated mobile navigation drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-surface-border bg-white shadow-elevated lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1 px-4 pb-6 pt-3">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-surface-soft font-semibold text-navy"
                        : "text-ink-muted hover:bg-surface-soft hover:text-navy"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-3">
                <Link
                  href="/contact?type=investor"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3 text-sm font-semibold text-white"
                >
                  Partner With Us
                  <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Solar Gold reading scroll-progress indicator */}
      {!prefersReduced ? (
        <motion.div
          style={{ scaleX }}
          className="h-[2.5px] w-full origin-left bg-gold"
          aria-hidden="true"
        />
      ) : null}
    </header>
  );
}
