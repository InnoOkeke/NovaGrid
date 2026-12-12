import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Sprout,
  Building2,
  HeartPulse,
  GraduationCap,
  Droplets,
  Cpu,
  Scale,
} from "lucide-react";
import {
  VERIFIED_STATS,
  SOLUTIONS,
  DIFFERENTIATORS,
  SITE_TAGLINE,
  COMPANY_LEGAL_NAME,
} from "@/data/kinetra";
import { SectionHeader } from "@/components/SectionHeader";
import {
  Reveal,
  InteractiveCard,
  StaggerItem,
  HeroParallaxBackdrop,
} from "@/components/MotionPrimitives";
import { ChallengeExplorer } from "@/components/ChallengeExplorer";
import { ApproachStepper } from "@/components/ApproachStepper";
import { IntelligenceDashboardPreview } from "@/components/IntelligenceDashboardPreview";

export default function HomePage() {
  const productiveHighlights = [
    {
      title: "Agriculture & Processing",
      description:
        "Solar irrigation, grain milling, rice, cassava, and palm oil processing hubs.",
      icon: Sprout,
    },
    {
      title: "Cold Storage & Preservation",
      description:
        "Modular cold rooms helping rural farmers cut post-harvest losses.",
      icon: Zap,
    },
    {
      title: "Small Businesses & Workshops",
      description:
        "Dependable power for shops, tailors, welders, barbershops, and manufacturers.",
      icon: Building2,
    },
    {
      title: "Healthcare Facilities",
      description:
        "24/7 reliable cold-chain refrigeration and clinical lighting for rural clinics.",
      icon: HeartPulse,
    },
    {
      title: "Schools & Digital Hubs",
      description:
        "Evening study lighting and powered digital access centres for youth.",
      icon: GraduationCap,
    },
    {
      title: "Clean Water Pumping",
      description:
        "Solar-powered community boreholes delivering reliable daily water supply.",
      icon: Droplets,
    },
  ];

  return (
    <>
      {/* 1. HERO SECTION (Zero gradients — flat solid scrim + parallax photo) */}
      <section className="relative overflow-hidden bg-navy-deep text-white">
        <HeroParallaxBackdrop
          src="/images/hero-community-solar.jpg"
          alt="Solar mini-grid infrastructure overlooking a sunlit Nigerian rural community"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <div className="max-w-2xl space-y-6">
            <Reveal delay={0.04}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-gold" />
                {COMPANY_LEGAL_NAME} · Nigeria
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]">
                {SITE_TAGLINE}
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="text-lg leading-relaxed text-slate-200 sm:text-xl">
                Bringing reliable, affordable and sustainable energy to underserved communities and businesses across Nigeria — making electricity an economic enabler, not merely a utility.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-bold text-navy shadow-elevated transition hover:bg-gold-hover"
                >
                  Explore Our Solutions
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact?type=investor"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  Partner With KINETRA
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. THE ELECTRICITY CHALLENGE & INTERACTIVE EXPLORER */}
      <section className="bg-surface-soft py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <Reveal>
            <SectionHeader
              eyebrow="The Electricity Challenge"
              title="Where Electricity Is Limited, Opportunity Is Limited."
              subtitle="Across rural Nigeria, unreliable power and prohibitive upfront solar costs hold back farms, small businesses, clinics, and entire local economies."
            />
          </Reveal>

          {/* Verified Industry Statistics */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VERIFIED_STATS.map((stat, idx) => (
              <InteractiveCard key={stat.id} delay={idx * 0.05} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-surface-border bg-white p-6 shadow-subtle">
                  <div className="space-y-2">
                    <div className="font-display text-3xl font-bold tabular-nums text-navy sm:text-4xl">
                      {stat.figure}
                    </div>
                    <h3 className="text-sm font-bold text-ink">{stat.label}</h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {stat.detail}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-surface-border pt-3 text-xs font-medium text-ink-muted">
                    Source: {stat.source} ({stat.year})
                  </div>
                </div>
              </InteractiveCard>
            ))}
          </div>

          {/* Interactive 7-Challenge Explorer */}
          <div className="space-y-5">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <h3 className="font-display text-xl font-bold text-navy sm:text-2xl">
                Seven Structural Barriers — And How KINETRA Responds
              </h3>
              <span className="text-xs font-medium text-ink-muted">
                Select any barrier to inspect KINETRA&apos;s solution
              </span>
            </div>

            <ChallengeExplorer />
          </div>
        </div>
      </section>

      {/* 3. THE KINETRA ECOSYSTEM */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeader
                eyebrow="Our Solutions"
                title="One Connected Rural Energy Ecosystem."
                subtitle="KINETRA is not another solar panel installation company. Every mini-grid, business hub, cold room, and smart meter works together as durable community infrastructure."
              />
              <Link
                href="/solutions"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-surface-border bg-surface-soft px-5 py-3 text-sm font-semibold text-navy transition hover:border-navy/30 hover:bg-white"
              >
                Explore Full Solutions
                <ArrowRight className="h-4 w-4 text-gold-ink" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((sol, idx) => (
              <InteractiveCard key={sol.id} delay={idx * 0.04} className="h-full">
                <Link
                  href={`/solutions#${sol.id}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-surface-border bg-white p-6 shadow-subtle transition hover:border-navy/30 hover:shadow-elevated"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-surface-border bg-surface-soft">
                        <img
                          src={sol.icon}
                          alt=""
                          className="h-8 w-8"
                          aria-hidden="true"
                        />
                      </div>
                      <span className="font-mono text-xs font-bold text-gold-ink">
                        {sol.number}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-xl font-bold text-navy group-hover:text-navy-light">
                        {sol.name}
                      </h3>
                      <p className="text-sm font-medium text-ink">
                        {sol.tagline}
                      </p>
                      <p className="text-sm leading-relaxed text-ink-muted">
                        {sol.solution}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-navy">
                    View details
                    <ArrowRight
                      className="h-4 w-4 text-gold-ink transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </InteractiveCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRODUCTIVE ENERGY SPOTLIGHT */}
      <section className="bg-surface-soft py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <SectionHeader
              eyebrow="Productive Energy"
              title="Powering the Businesses That Power Communities."
              subtitle="Electricity creates lasting transformation when it drives local production—preserving harvests, running workshops, cooling clinics, and increasing household incomes."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              <InteractiveCard>
                <div className="h-full overflow-hidden rounded-3xl border border-surface-border bg-white shadow-subtle">
                  <img
                    src="/images/agriculture-cold-storage.jpg"
                    alt="Nigerian farmers loading fresh produce at a solar-powered cold storage hub"
                    className="h-56 w-full object-cover"
                  />
                  <div className="space-y-1.5 p-5">
                    <div className="text-xs font-bold uppercase tracking-wider text-gold-ink">
                      Agricultural Hubs
                    </div>
                    <h3 className="font-display text-lg font-bold text-navy">
                      Cold Storage, Irrigation &amp; Processing
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      Pay-as-you-use access to solar cold rooms, milling, cassava, rice, and palm oil processing equipment.
                    </p>
                  </div>
                </div>
              </InteractiveCard>

              <InteractiveCard delay={0.06}>
                <div className="h-full overflow-hidden rounded-3xl border border-surface-border bg-white shadow-subtle">
                  <img
                    src="/images/rural-business-workshop.jpg"
                    alt="Nigerian shop owner operating commercial refrigeration powered by clean energy"
                    className="h-56 w-full object-cover"
                  />
                  <div className="space-y-1.5 p-5">
                    <div className="text-xs font-bold uppercase tracking-wider text-gold-ink">
                      Rural Enterprises
                    </div>
                    <h3 className="font-display text-lg font-bold text-navy">
                      Reliable Power Without Fuel Stress
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      Helping shops, cold-drink vendors, artisans, and workshops grow without petrol and diesel overhead.
                    </p>
                  </div>
                </div>
              </InteractiveCard>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
              {productiveHighlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <StaggerItem key={item.title} index={idx}>
                    <div className="h-full space-y-2 rounded-2xl border border-surface-border bg-white p-5 shadow-subtle">
                      <Icon className="h-5 w-5 text-navy" aria-hidden="true" />
                      <h4 className="font-display text-sm font-bold text-navy">
                        {item.title}
                      </h4>
                      <p className="text-xs leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR APPROACH — INTERACTIVE 6-STAGE STEPPER */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <SectionHeader
              eyebrow="Our Approach"
              title="More Than Electricity. A Foundation for Growth."
              subtitle="Every deployment follows a disciplined six-stage lifecycle built around real community demand and long-term operational reliability."
            />
          </Reveal>

          <ApproachStepper />
        </div>
      </section>

      {/* 6. TECHNOLOGY — KINETRA INTELLIGENCE */}
      <section className="bg-navy py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeader
                eyebrow="Technology"
                title="Smarter Energy. Better Communities."
                subtitle="KINETRA Intelligence combines smart metering, battery diagnostics, demand analytics, and local technician dispatch to keep distributed energy systems dependable."
                theme="dark"
              />
              <Link
                href="/technology"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gold px-5 py-3 text-sm font-bold text-navy transition hover:bg-gold-hover"
              >
                Explore Platform Architecture
                <Cpu className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <IntelligenceDashboardPreview mode="compact" />
        </div>
      </section>

      {/* 7. DIFFERENTIATION & REGULATORY / MARKET OPPORTUNITY */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="space-y-10">
            <Reveal>
              <SectionHeader
                eyebrow="Why KINETRA"
                title="Built Around Six Infrastructure Principles."
                subtitle="We don’t just bring electricity to communities. We create the infrastructure that enables them to grow."
              />
            </Reveal>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {DIFFERENTIATORS.map((diff, idx) => (
                <InteractiveCard key={diff.number} delay={idx * 0.04} className="h-full">
                  <div className="h-full space-y-2.5 rounded-2xl border border-surface-border bg-white p-6 shadow-subtle">
                    <div className="font-mono text-xs font-bold text-gold-ink">
                      {diff.number}
                    </div>
                    <h3 className="font-display text-lg font-bold text-navy">
                      {diff.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {diff.description}
                    </p>
                  </div>
                </InteractiveCard>
              ))}
            </div>
          </div>

          {/* Regulatory & Market Context (Electricity Act 2023 + REA DARES) */}
          <Reveal>
            <div className="rounded-3xl border border-surface-border bg-surface-soft p-6 sm:p-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="space-y-4 lg:col-span-7">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy">
                    <Scale className="h-4 w-4 text-gold-ink" aria-hidden="true" />
                    Market &amp; Regulatory Context · Nigeria
                  </div>
                  <h3 className="font-display text-2xl font-bold text-navy sm:text-3xl">
                    Designed for Nigeria&apos;s Decentralized Electricity Future
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                    Nigeria&apos;s <strong className="text-ink">Electricity Act 2023</strong> unlocked decentralized state electricity markets and formally strengthened legal pathways for mini-grids and off-grid networks. Alongside NERC mini-grid regulations and Rural Electrification Agency (REA) initiatives such as the World Bank-backed <strong className="text-ink">DARES</strong> programme ($750M IDA credit approved December 2023), the policy foundation for private-led rural energy infrastructure is clearer than ever.
                  </p>
                  <p className="text-xs leading-relaxed text-ink-muted">
                    KINETRA ENERGY SOLUTIONS LIMITED is structuring its engineering, safety, and compliance readiness around these national and state frameworks as an independent emerging energy infrastructure company.
                  </p>
                </div>

                <div className="space-y-3 rounded-2xl border border-surface-border bg-white p-6 lg:col-span-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-navy">
                    <ShieldCheck className="h-5 w-5 text-emeraldBrand" aria-hidden="true" />
                    Planned Impact Focus
                  </div>
                  <ul className="space-y-2.5 text-sm text-ink">
                    {[
                      "Increased clean electricity access in underserved settlements",
                      "Lower dependence on costly petrol and diesel generators",
                      "Reduced post-harvest waste via solar cold storage & processing",
                      "Local technical jobs for community technicians and agents",
                      "More reliable power for clinics, schools, and boreholes",
                    ].map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emeraldBrand"
                          aria-hidden="true"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <Link
                      href="/impact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-navy-light"
                    >
                      Explore Planned Impact &amp; Scenarios
                      <ArrowRight className="h-4 w-4 text-gold-ink" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="bg-surface-soft py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl bg-navy p-8 text-center text-white shadow-elevated sm:p-14">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
                Start Building With Us
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Let&apos;s Bring Reliable Energy Within Reach.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
                Whether you&apos;re a community leader, business owner, agricultural cooperative, investor, or development partner, let&apos;s explore how we can build a better energy future together.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-gold px-7 py-3.5 text-sm font-bold text-navy transition hover:bg-gold-hover"
                >
                  Start a Conversation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact?type=community"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  Bring Power to Your Community
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
