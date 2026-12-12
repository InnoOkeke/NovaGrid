import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Gauge,
  Radio,
  BatteryCharging,
  BarChart3,
  Wrench,
  Smartphone,
  Layers,
} from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal, InteractiveCard } from "@/components/MotionPrimitives";
import { IntelligenceDashboardPreview } from "@/components/IntelligenceDashboardPreview";
import { ArchitectureFlow } from "@/components/ArchitectureFlow";

export const metadata: Metadata = {
  title: "Technology — KINETRA Intelligence",
  description:
    "Explore KINETRA Intelligence: our digital energy management platform for smart metering, battery diagnostics, predictive maintenance, and scalable mini-grids.",
};

export default function TechnologyPage() {
  const capabilities = [
    {
      title: "Smart Metering",
      description:
        "Granular consumption visibility per household, shop, and agricultural machine—supporting fair, transparent kWh and usage-based billing.",
      icon: Gauge,
    },
    {
      title: "Remote System Monitoring",
      description:
        "Centralized site telemetry tracking solar generation, inverter uptime, and feeder stability across distributed communities.",
      icon: Radio,
    },
    {
      title: "Battery Health Management",
      description:
        "Continuous monitoring of state-of-charge, cell temperature, and discharge cycles to extend storage lifespan and prevent unexpected downtime.",
      icon: BatteryCharging,
    },
    {
      title: "Energy & Demand Analytics",
      description:
        "Time-of-day load profiling to match productive machinery—such as irrigation and milling—with peak midday solar availability.",
      icon: BarChart3,
    },
    {
      title: "Predictive Maintenance",
      description:
        "Early anomaly alerts routed to trained local technicians before minor component wear becomes a community outage.",
      icon: Wrench,
    },
    {
      title: "Flexible Customer Billing",
      description:
        "Designed for prepaid daily, weekly, and monthly subscriptions—supporting accessible USSD and local payment agents where feasible.",
      icon: Smartphone,
    },
    {
      title: "Modular Capacity Expansion",
      description:
        "Historical demand trends signal exactly when to add PV arrays, battery racks, or three-phase feeders as local businesses grow.",
      icon: Layers,
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="max-w-3xl space-y-4">
            <Reveal delay={0.04}>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
                KINETRA Intelligence
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl leading-[1.1]">
                Smarter Energy. Better Communities.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="text-lg leading-relaxed text-slate-200">
                Hardware alone does not guarantee dependable electricity. Our digital platform integrates smart metering, battery diagnostics, automated billing, and predictive maintenance so rural infrastructure stays reliable for decades.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Full Interactive Dashboard Preview */}
      <section className="bg-surface-soft py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <SectionHeader
              eyebrow="Interactive Platform Preview"
              title="Inside KINETRA Intelligence."
              subtitle="Switch between settlement profiles, operational tabs, and hourly load points below."
            />
          </Reveal>
          <IntelligenceDashboardPreview mode="full" />
        </div>
      </section>

      {/* 7 Capabilities */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <SectionHeader
              eyebrow="Platform Capabilities"
              title="Enterprise-Grade Visibility for Distributed Rural Grids."
            />
          </Reveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <InteractiveCard key={cap.title} delay={idx * 0.04} className="h-full">
                  <div className="h-full space-y-3 rounded-2xl border border-surface-border bg-white p-6 shadow-subtle">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-surface-border bg-surface-soft text-navy">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-navy">
                      {cap.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {cap.description}
                    </p>
                  </div>
                </InteractiveCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive 4-Layer Architecture Flow */}
      <section className="bg-surface-soft py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <SectionHeader
              eyebrow="System Architecture"
              title="From Solar Panels to Local Technicians in Four Connected Layers."
              subtitle="Select any node below to inspect how field hardware connects to local technical teams."
            />
          </Reveal>

          <ArchitectureFlow />

          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-navy p-8 text-white">
              <div className="space-y-1">
                <h3 className="font-display text-xl font-bold">
                  Building Smart Metering, Battery, or Grid Software?
                </h3>
                <p className="text-sm text-slate-200">
                  We collaborate with OEMs, smart-meter manufacturers, and engineering partners.
                </p>
              </div>
              <Link
                href="/contact?type=technology"
                className="inline-flex items-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm font-bold text-navy transition hover:bg-gold-hover"
              >
                Become a Technology Partner
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
