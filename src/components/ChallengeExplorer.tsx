"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { CHALLENGES } from "@/data/kinetra";

export function ChallengeExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const current = CHALLENGES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? CHALLENGES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === CHALLENGES.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      {/* Interactive Challenge Selector */}
      <div
        role="tablist"
        aria-label="Rural electricity challenges"
        className="flex gap-2 overflow-x-auto pb-2 lg:col-span-5 lg:flex-col lg:overflow-visible lg:pb-0"
      >
        {CHALLENGES.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.code}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(idx)}
              className={`relative flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition lg:w-full ${
                isSelected
                  ? "border-navy text-white shadow-subtle"
                  : "border-surface-border bg-white text-ink hover:border-navy/40"
              }`}
            >
              {isSelected ? (
                <motion.span
                  layoutId="challenge-selector"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-2xl bg-navy"
                  aria-hidden="true"
                />
              ) : null}

              <span
                className={`relative z-10 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                  isSelected
                    ? "bg-gold text-navy"
                    : "bg-surface-soft text-navy"
                }`}
              >
                {item.code}
              </span>
              <span className="relative z-10 text-sm font-semibold whitespace-nowrap lg:whitespace-normal">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Animated Spotlight Panel */}
      <div className="lg:col-span-7">
        <div className="rounded-3xl border border-surface-border bg-white p-6 shadow-subtle sm:p-8">
          <div className="flex items-center justify-between gap-4 border-b border-surface-border pb-4">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-gold-ink">
              Challenge {current.code} · {activeIndex + 1} of {CHALLENGES.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous challenge"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-surface-border text-navy transition hover:bg-surface-soft"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next challenge"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-surface-border text-navy transition hover:bg-surface-soft"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.code}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -14 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 space-y-6"
            >
              <div className="space-y-3">
                <h4 className="font-display text-2xl font-bold text-navy">
                  {current.title}
                </h4>
                <p className="text-base leading-relaxed text-ink-muted">
                  {current.summary}
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                  Most Impacted Groups
                </div>
                <div className="flex flex-wrap gap-2">
                  {current.affectedGroups.map((group) => (
                    <span
                      key={group}
                      className="rounded-full border border-surface-border bg-surface-soft px-3 py-1 text-xs font-semibold text-navy"
                    >
                      {group}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-navy p-5 text-white space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-gold">
                  KINETRA&apos;s Response
                </div>
                <p className="text-sm leading-relaxed text-slate-100 sm:text-base">
                  {current.kinetraResponse}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition hover:text-navy-light"
                >
                  Explore ecosystem solutions
                  <ArrowUpRight className="h-4 w-4 text-gold-ink" aria-hidden="true" />
                </Link>
                <span className="text-xs text-ink-muted">
                  Click any challenge on the left to compare
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
