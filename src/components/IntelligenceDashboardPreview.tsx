"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Activity,
  BatteryCharging,
  CreditCard,
  Bell,
  Sun,
} from "lucide-react";
import { CONCEPTUAL_PROFILES } from "@/data/kinetra";

type OperationalTab = "generation" | "battery" | "metering" | "alerts";

interface IntelligenceDashboardPreviewProps {
  mode?: "compact" | "full";
}

const HOURS = ["06h", "08h", "10h", "12h", "14h", "16h", "18h", "20h", "22h", "00h"];

export function IntelligenceDashboardPreview({
  mode = "compact",
}: IntelligenceDashboardPreviewProps) {
  const [profileId, setProfileId] = useState(CONCEPTUAL_PROFILES[0].id);
  const [activeTab, setActiveTab] = useState<OperationalTab>("generation");
  const [hoveredIdx, setHoveredIdx] = useState<number>(3);
  const prefersReduced = useReducedMotion();

  const profile =
    CONCEPTUAL_PROFILES.find((p) => p.id === profileId) ?? CONCEPTUAL_PROFILES[0];

  const tabs: { id: OperationalTab; label: string; icon: React.ReactNode }[] = [
    { id: "generation", label: "Generation & Load", icon: <Sun className="h-3.5 w-3.5" /> },
    { id: "battery", label: "Battery Health", icon: <BatteryCharging className="h-3.5 w-3.5" /> },
    { id: "metering", label: "Smart Metering", icon: <CreditCard className="h-3.5 w-3.5" /> },
    { id: "alerts", label: "Fault & Maintenance", icon: <Bell className="h-3.5 w-3.5" /> },
  ];

  const toCoords = (values: number[]) =>
    values.map((v, idx) => ({
      x: (idx / (values.length - 1)) * 560 + 20,
      y: 140 - (v / 100) * 116,
      val: v,
    }));

  const genCoords = toCoords(profile.generationCurve);
  const demandCoords = toCoords(profile.demandCurve);
  const genPoints = genCoords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const demandPoints = demandCoords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

  const activeGen = genCoords[hoveredIdx] ?? genCoords[3];
  const activeDemand = demandCoords[hoveredIdx] ?? demandCoords[3];

  return (
    <div className="overflow-hidden rounded-3xl border border-navy-light/30 bg-navy-deep text-white shadow-elevated">
      {/* Clean Product Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-navy px-5 py-3.5 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emeraldBrand" />
          <span className="font-display text-sm font-bold tracking-wide text-white">
            KINETRA Intelligence
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/25 bg-gold/15 px-3 py-1 text-xs font-semibold text-gold">
          <Activity className="h-3.5 w-3.5" aria-hidden="true" />
          Product Preview
        </span>
      </div>

      {/* Top Controls: Profile Switcher & Tabs */}
      <div className="min-w-0 border-b border-white/10 px-5 py-4 sm:px-6">
        <div className="flex min-w-0 flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 space-y-1.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-gold">
              {profile.settlementType.replace("Illustrative ", "")}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {CONCEPTUAL_PROFILES.map((item) => {
                const selected = item.id === profile.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setProfileId(item.id)}
                    className={`relative rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      selected
                        ? "text-navy"
                        : "bg-white/10 text-slate-300 hover:bg-white/15 hover:text-white"
                    }`}
                  >
                    {selected ? (
                      <motion.span
                        layoutId="intel-profile-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-white shadow-sm"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="relative z-10">
                      {item.label.replace("Conceptual ", "")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tablist"
            aria-label="KINETRA Intelligence views"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
          >
            {tabs.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    selected
                      ? "text-navy"
                      : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {selected ? (
                    <motion.span
                      layoutId="intel-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-gold"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {tab.icon}
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-3 border-b border-white/10 px-5 py-4 sm:grid-cols-4 sm:px-6">
        <div className="rounded-xl bg-white/5 p-3.5">
          <div className="text-xs text-slate-300">Daily Solar Output</div>
          <div className="mt-1 font-display text-xl font-bold tabular-nums text-white">
            {profile.solarYieldKwh}
          </div>
        </div>
        <div className="rounded-xl bg-white/5 p-3.5">
          <div className="text-xs text-slate-300">Battery Storage</div>
          <div className="mt-1 font-display text-xl font-bold tabular-nums text-gold">
            {profile.batterySoc}
          </div>
        </div>
        <div className="rounded-xl bg-white/5 p-3.5">
          <div className="text-xs text-slate-300">Productive Load Share</div>
          <div className="mt-1 font-display text-xl font-bold tabular-nums text-emeraldBrand">
            {profile.productiveLoadShare}
          </div>
        </div>
        <div className="rounded-xl bg-white/5 p-3.5">
          <div className="text-xs text-slate-300">Target Autonomy</div>
          <div className="mt-1 font-display text-xl font-bold tabular-nums text-white">
            {profile.autonomyHours}
          </div>
        </div>
      </div>

      {/* Main Visualization Pane */}
      <div className={`px-5 py-5 sm:px-6 ${mode === "full" ? "sm:py-7" : ""}`}>
        <AnimatePresence mode="wait">
          {activeTab === "generation" ? (
            <motion.div
              key={`gen-${profile.id}`}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    24-Hour Solar Generation vs. Community Demand Profile
                  </h3>
                  <p className="text-xs text-slate-300">
                    Hover or select any hour along the curve to inspect daytime peak matching and evening storage supply.
                  </p>
                </div>

                {/* Live Interactive Readout Pill */}
                <div className="flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs">
                  <span className="font-mono font-bold text-white">
                    {HOURS[hoveredIdx]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-slate-200">
                    <span className="h-2.5 w-2.5 rounded-full bg-gold" />
                    Solar: <strong className="tabular-nums text-gold">{activeGen.val}%</strong>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-slate-200">
                    <span className="h-2.5 w-2.5 rounded-full bg-emeraldBrand" />
                    Demand: <strong className="tabular-nums text-emeraldBrand">{activeDemand.val}%</strong>
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <svg
                  viewBox="0 0 600 175"
                  className="h-44 w-full overflow-visible sm:h-52"
                  role="img"
                  aria-label="Interactive solar generation and community demand curve"
                >
                  {[30, 65, 100, 135].map((y) => (
                    <line
                      key={y}
                      x1="20"
                      y1={y}
                      x2="580"
                      y2={y}
                      stroke="rgba(255,255,255,0.08)"
                      strokeDasharray="4 4"
                    />
                  ))}

                  {/* Interactive Hover Guideline */}
                  <line
                    x1={activeGen.x}
                    y1={14}
                    x2={activeGen.x}
                    y2={145}
                    stroke="rgba(255,184,0,0.4)"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />

                  <motion.polyline
                    key={`poly-gen-${profile.id}`}
                    initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    fill="none"
                    stroke="#FFB800"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={genPoints}
                  />
                  <motion.polyline
                    key={`poly-dem-${profile.id}`}
                    initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    fill="none"
                    stroke="#0E9F6E"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={demandPoints}
                  />

                  {/* Interactive Hourly Hit Zones & Active Nodes */}
                  {HOURS.map((hr, idx) => {
                    const g = genCoords[idx];
                    const d = demandCoords[idx];
                    const isHovered = idx === hoveredIdx;
                    return (
                      <g
                        key={hr}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onClick={() => setHoveredIdx(idx)}
                        onFocus={() => setHoveredIdx(idx)}
                        tabIndex={0}
                        role="button"
                        aria-label={`Inspect ${hr}: Solar ${g.val}%, Demand ${d.val}%`}
                      >
                        <rect
                          x={g.x - 24}
                          y={10}
                          width={48}
                          height={155}
                          fill="transparent"
                        />
                        <circle
                          cx={g.x}
                          cy={g.y}
                          r={isHovered ? 6 : 3.2}
                          fill="#FFB800"
                          stroke="#061E3D"
                          strokeWidth="2"
                        />
                        <circle
                          cx={d.x}
                          cy={d.y}
                          r={isHovered ? 6 : 3.2}
                          fill="#0E9F6E"
                          stroke="#061E3D"
                          strokeWidth="2"
                        />
                        <text
                          x={g.x}
                          y="165"
                          textAnchor="middle"
                          fill={isHovered ? "#FFB800" : "rgba(255,255,255,0.65)"}
                          fontWeight={isHovered ? "700" : "400"}
                          fontSize="11"
                        >
                          {hr}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </motion.div>
          ) : null}

          {activeTab === "battery" ? (
            <motion.div
              key={`bat-${profile.id}`}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-4"
            >
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Battery &amp; Inverter Diagnostics
                </h3>
                <p className="text-xs text-slate-300">
                  Continuous thermal, state-of-health, and inverter efficiency telemetry.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {profile.batteryHealthBars.map((item, idx) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-white/10 bg-white/[0.04] p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">{item.label}</span>
                      <span className="font-mono text-gold">{item.status}</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={prefersReduced ? { width: `${item.value}%` } : { width: 0 }}
                        animate={{ width: `${item.value}%` }}
                        transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-emeraldBrand"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : null}

          {activeTab === "metering" ? (
            <motion.div
              key={`met-${profile.id}`}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-4"
            >
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Smart Metering &amp; Flexible Subscription Allocation
                </h3>
                <p className="text-xs text-slate-300">
                  Supports prepaid USSD, local agent top-ups, and pay-as-you-use productive tariffs.
                </p>
              </div>
              <div className="space-y-3">
                {profile.subscriptionMix.map((tier, idx) => (
                  <div
                    key={tier.tier}
                    className="rounded-xl border border-white/10 bg-white/[0.04] p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-white">{tier.tier}</span>
                      <span className="text-slate-300">
                        {tier.note} · <strong className="text-gold">{tier.share}%</strong>
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={prefersReduced ? { width: `${tier.share}%` } : { width: 0 }}
                        animate={{ width: `${tier.share}%` }}
                        transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gold"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : null}

          {activeTab === "alerts" ? (
            <motion.div
              key={`alt-${profile.id}`}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-4"
            >
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Fault Detection &amp; Local Technician Dispatch Queue
                </h3>
                <p className="text-xs text-slate-300">
                  Automated status events routed to trained community technicians before outages happen.
                </p>
              </div>
              <div className="space-y-2.5">
                {profile.alerts.map((alert, idx) => (
                  <motion.div
                    key={alert.subsystem + alert.time}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.28, delay: idx * 0.07 }}
                    className="flex flex-col justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            alert.severity === "nominal" ? "bg-emeraldBrand" : "bg-gold"
                          }`}
                        />
                        <span className="text-xs font-semibold text-white">
                          {alert.subsystem}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300">{alert.note}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-slate-300">
                      {alert.time.replace("Illustrative · ", "")}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
