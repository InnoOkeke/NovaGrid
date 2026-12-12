"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { IMPACT_SCENARIOS } from "@/data/kinetra";

export function ImpactScenarioExplorer() {
  const [selectedId, setSelectedId] = useState(IMPACT_SCENARIOS[0].id);
  const prefersReduced = useReducedMotion();

  const scenario =
    IMPACT_SCENARIOS.find((s) => s.id === selectedId) ?? IMPACT_SCENARIOS[0];

  return (
    <div className="space-y-6">
      {/* Selector Pills with Sliding Highlight */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {IMPACT_SCENARIOS.map((item) => {
            const active = item.id === scenario.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`relative rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "text-white shadow-subtle"
                    : "border border-surface-border bg-white text-ink-muted hover:border-navy/40 hover:text-navy"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="impact-sector-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-navy"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10">{item.sector}</span>
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-surface-border bg-surface-soft px-3 py-1 text-xs font-semibold text-ink-muted">
          <Sparkles className="h-3.5 w-3.5 text-gold-ink" aria-hidden="true" />
          Scenario Model
        </span>
      </div>

      {/* Animated Scenario Card (Zero gradients) */}
      <div className="overflow-hidden rounded-3xl border border-surface-border bg-white shadow-subtle">
        <AnimatePresence mode="wait">
          <motion.div
            key={scenario.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -14 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="relative flex min-h-[280px] flex-col justify-end lg:col-span-5">
              <img
                src={scenario.image}
                alt={scenario.imageAlt}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="relative z-10 border-t border-white/10 bg-navy/95 px-5 py-4 text-white">
                <div className="text-xs font-bold uppercase tracking-wider text-gold">
                  {scenario.sector}
                </div>
                <h3 className="mt-1 font-display text-xl font-bold">
                  {scenario.title}
                </h3>
              </div>
            </div>

            <div className="space-y-6 p-6 sm:p-8 lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-surface-border bg-surface-soft p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                    Current Off-Grid / Generator Constraint
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink">
                    {scenario.baselineConstraint}
                  </p>
                </div>
                <div className="rounded-2xl border border-navy/15 bg-navy/[0.03] p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-navy">
                    Proposed KINETRA Intervention
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink">
                    {scenario.kinetraIntervention}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                    Operational Shifts Aimed For
                  </h4>
                  <ul className="space-y-2">
                    {scenario.expectedOperationalShifts.map((shift) => (
                      <li
                        key={shift}
                        className="flex items-start gap-2 text-sm text-ink"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emeraldBrand"
                          aria-hidden="true"
                        />
                        <span>{shift}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                    Target Economic Outcomes
                  </h4>
                  <ul className="space-y-2">
                    {scenario.economicOutcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2 text-sm text-ink"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink"
                          aria-hidden="true"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-surface-border pt-4">
                <p className="text-xs text-ink-muted">
                  Explore how clean power transforms this sector
                </p>
                <Link
                  href="/contact?type=development"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-navy-light"
                >
                  Explore Impact Partnerships
                  <ArrowRight className="h-4 w-4 text-gold-ink" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
