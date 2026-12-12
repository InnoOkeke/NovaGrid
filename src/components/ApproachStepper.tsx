"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { APPROACH_STEPS } from "@/data/kinetra";

export function ApproachStepper() {
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReduced = useReducedMotion();

  const current = APPROACH_STEPS[activeIdx];
  const progressPercent = ((activeIdx + 1) / APPROACH_STEPS.length) * 100;

  return (
    <div className="space-y-6">
      {/* Interactive Stepper Track */}
      <div className="rounded-2xl border border-surface-border bg-surface-soft p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-navy">
            Interactive 6-Stage Deployment Lifecycle
          </span>
          <span className="font-mono text-xs font-semibold text-gold-ink">
            Stage {current.step} / 06
          </span>
        </div>

        {/* Animated Solar Gold progress rail */}
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-border">
          <motion.div
            animate={{ width: `${progressPercent}%` }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { type: "spring", stiffness: 260, damping: 28 }
            }
            className="h-full rounded-full bg-gold"
          />
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {APPROACH_STEPS.map((item, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative rounded-xl border p-3 text-left transition ${
                  active
                    ? "border-navy bg-navy text-white shadow-subtle"
                    : "border-surface-border bg-white text-ink hover:border-navy/40"
                }`}
              >
                <div
                  className={`font-mono text-xs font-bold ${
                    active ? "text-gold" : "text-gold-ink"
                  }`}
                >
                  STEP {item.step}
                </div>
                <div className="mt-1 text-xs font-semibold leading-snug line-clamp-2">
                  {item.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Active Step Detail */}
      <div className="rounded-3xl border border-surface-border bg-white p-6 shadow-subtle sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center"
          >
            <div className="max-w-2xl space-y-2.5">
              <span className="inline-flex rounded-lg bg-navy px-3 py-1 font-mono text-xs font-bold text-gold">
                STAGE {current.step}
              </span>
              <h3 className="font-display text-2xl font-bold text-navy">
                {current.title}
              </h3>
              <p className="text-base leading-relaxed text-ink-muted">
                {current.description}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIdx((prev) =>
                    prev === 0 ? APPROACH_STEPS.length - 1 : prev - 1
                  )
                }
                className="inline-flex items-center gap-1 rounded-xl border border-surface-border px-3.5 py-2.5 text-xs font-semibold text-navy transition hover:bg-surface-soft"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Prev
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIdx((prev) =>
                    prev === APPROACH_STEPS.length - 1 ? 0 : prev + 1
                  )
                }
                className="inline-flex items-center gap-1 rounded-xl bg-navy px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-navy-light"
              >
                Next Stage
                <ChevronRight className="h-4 w-4 text-gold" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
