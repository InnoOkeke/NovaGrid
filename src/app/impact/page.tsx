import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, Sprout, HeartPulse, Users } from "lucide-react";
import { VERIFIED_STATS } from "@/data/kinetra";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal, InteractiveCard } from "@/components/MotionPrimitives";
import { ImpactScenarioExplorer } from "@/components/ImpactScenarioExplorer";

export const metadata: Metadata = {
  title: "Our Impact",
  description:
    "How reliable, productive clean electricity can unlock agricultural value, rural enterprise growth, local employment, and community resilience across Nigeria.",
};

export default function ImpactPage() {
  const multipliers = [
    {
      title: "Local Employment & Technical Skills",
      description:
        "Training rural technicians and local energy agents creates skilled jobs inside the community while keeping infrastructure maintained.",
      icon: Users,
    },
    {
      title: "Agricultural Value Addition",
      description:
        "Cold storage, solar irrigation, and milling hubs help farmers preserve harvests and process staples locally rather than selling raw produce under distress.",
      icon: Sprout,
    },
    {
      title: "Rural Business Margins",
      description:
        "Shifting away from volatile petrol and diesel generator repairs frees capital for inventory, tools, and longer trading hours.",
      icon: Briefcase,
    },
    {
      title: "Healthcare & Education Readiness",
      description:
        "Continuous clean power supports clinic cold chains, maternity lighting, clean borehole water, and evening digital learning.",
      icon: HeartPulse,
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
                Planned Impact &amp; Economic Multiplier
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl leading-[1.1]">
                From Electricity Access to Economic Opportunity.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="text-lg leading-relaxed text-slate-200">
                Clean energy transforms rural communities when it powers businesses, farms, healthcare clinics, and schools—not just light bulbs.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Verified Context */}
      <section className="bg-surface-soft py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <SectionHeader
              eyebrow="Verified Baseline"
              title="Why Rural Energy Infrastructure Matters Now."
            />
          </Reveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VERIFIED_STATS.map((stat, idx) => (
              <InteractiveCard key={stat.id} delay={idx * 0.05} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-surface-border bg-white p-6 shadow-subtle">
                  <div className="space-y-2">
                    <div className="font-display text-3xl font-bold text-navy">
                      {stat.figure}
                    </div>
                    <div className="text-sm font-bold text-ink">{stat.label}</div>
                    <p className="text-xs leading-relaxed text-ink-muted">
                      {stat.detail}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-surface-border pt-3 text-xs font-medium text-ink-muted">
                    {stat.source} ({stat.year})
                  </div>
                </div>
              </InteractiveCard>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Sector Scenarios */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <SectionHeader
              eyebrow="Sector Scenarios"
              title="How Productive Electricity Changes Rural Economics."
              subtitle="Select a sector below to compare typical off-grid constraints against KINETRA’s solar-and-storage interventions."
            />
          </Reveal>
          <ImpactScenarioExplorer />
        </div>
      </section>

      {/* Economic Multiplier Pillars */}
      <section className="bg-surface-soft py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <SectionHeader
              eyebrow="Developmental Multiplier"
              title="Connecting Energy to Jobs, Health, Education &amp; Income."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {multipliers.map((m, idx) => {
              const Icon = m.icon;
              return (
                <InteractiveCard key={m.title} delay={idx * 0.05} className="h-full">
                  <div className="h-full space-y-3 rounded-2xl border border-surface-border bg-white p-6 shadow-subtle">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-gold">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base font-bold text-navy">
                      {m.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {m.description}
                    </p>
                  </div>
                </InteractiveCard>
              );
            })}
          </div>

          <Reveal>
            <div className="flex flex-col gap-6 rounded-3xl bg-navy p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <h3 className="font-display text-2xl font-bold">
                  Partner With Us to Build Measurable Community Impact
                </h3>
                <p className="text-sm leading-relaxed text-slate-200">
                  We welcome conversations with development finance institutions, impact investors, state governments, and agricultural cooperatives.
                </p>
              </div>
              <Link
                href="/contact?type=development"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-bold text-navy transition hover:bg-gold-hover"
              >
                Start a Conversation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
