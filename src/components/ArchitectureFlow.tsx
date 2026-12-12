"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Cpu, Activity, Cloud, Wrench } from "lucide-react";

const STAGES = [
  {
    stage: "01 · Field Hardware",
    title: "Solar PV, LFP Storage & Smart Meters",
    detail:
      "Modular solar generation, lithium iron phosphate (LFP) battery banks, inverters, and prepaid smart meters installed across each settlement and agricultural hub.",
    highlight: "Site-level reliability & safe three-phase productive capacity",
    icon: Cpu,
  },
  {
    stage: "02 · Edge Telemetry",
    title: "Automated Diagnostics & Load Balancing",
    detail:
      "Site controllers continuously monitor generation, inverter efficiency, cell temperatures, and feeder voltage while protecting critical community loads.",
    highlight: "Sub-minute anomaly detection & automated load prioritization",
    icon: Activity,
  },
  {
    stage: "03 · Cloud Intelligence",
    title: "KINETRA Operations & Analytics",
    detail:
      "Centralized visibility across system uptime, demand profiles, flexible prepaid billing reconciliation, and data-backed expansion planning.",
    highlight: "Unified portfolio oversight for operators & partners",
    icon: Cloud,
  },
  {
    stage: "04 · Local Action",
    title: "Trained Technicians & Energy Agents",
    detail:
      "Preventive maintenance alerts and customer support tasks route directly to trained community-based technicians and energy agents.",
    highlight: "Fast local response & skilled rural job creation",
    icon: Wrench,
  },
];

export function ArchitectureFlow() {
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReduced = useReducedMotion();

  const current = STAGES[activeIdx];
  const Icon = current.icon;

  return (
    <div className="space-y-6">
      {/* Interactive 4-Node Signal Track */}
      <div className="relative">
        {/* Solid horizontal connector line on desktop */}
        <div
          className="pointer-events-none absolute left-8 right-8 top-1/2 hidden h-0.5 -translate-y-1/2 bg-surface-border lg:block"
          aria-hidden="true"
        >
          {!prefersReduced ? (
            <motion.div
              animate={{ left: ["0%", "96%"] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-gold shadow-sm"
            />
          ) : null}
        </div>

        <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STAGES.map((item, idx) => {
            const active = idx === activeIdx;
            const NodeIcon = item.icon;
            return (
              <motion.button
                key={item.stage}
                type="button"
                onClick={() => setActiveIdx(idx)}
                whileHover={prefersReduced ? undefined : { y: -3 }}
                whileTap={prefersReduced ? undefined : { scale: 0.99 }}
                className={`relative rounded-2xl border p-5 text-left transition ${
                  active
                    ? "border-navy bg-navy text-white shadow-elevated"
                    : "border-surface-border bg-white text-ink shadow-subtle hover:border-navy/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-bold ${
                      active ? "text-gold" : "text-gold-ink"
                    }`}
                  >
                    {item.stage}
                  </span>
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${
                      active
                        ? "bg-white/10 text-gold"
                        : "bg-surface-soft text-navy"
                    }`}
                  >
                    <NodeIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <div className="mt-3 font-display text-base font-bold">
                  {item.title}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Animated Detail Panel */}
      <div className="rounded-3xl border border-surface-border bg-white p-6 shadow-subtle sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.stage}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-6 md:flex-row md:items-center"
          >
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-gold">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <div className="font-mono text-xs font-bold text-gold-ink">
                  {current.stage}
                </div>
                <h3 className="font-display text-xl font-bold text-navy">
                  {current.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                  {current.detail}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-surface-border bg-surface-soft px-4 py-3 text-xs font-semibold text-navy md:max-w-xs">
              Key Outcome: {current.highlight}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
