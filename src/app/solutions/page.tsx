import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SOLUTIONS } from "@/data/kinetra";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Our Solutions",
  description:
    "Explore the six pillars of the KINETRA ecosystem: Communities, Business, Agriculture, Home, Community Services, and KINETRA Intelligence.",
};

export default function SolutionsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-navy py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-4">
            <Reveal delay={0.04}>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
                The KINETRA Ecosystem
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl leading-[1.1]">
                Integrated Solutions for Communities, Businesses &amp; Agriculture.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="text-lg leading-relaxed text-slate-200">
                Each pillar below is engineered as part of one connected infrastructure model—matching reliable solar generation and battery storage with productive economic demand and flexible payment access.
              </p>
            </Reveal>
          </div>

          {/* Anchor Jump Strip */}
          <nav
            aria-label="Solution pillars"
            className="flex flex-wrap gap-2 pt-2"
          >
            {SOLUTIONS.map((sol) => (
              <a
                key={sol.id}
                href={`#${sol.id}`}
                className="rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-gold hover:text-navy"
              >
                {sol.number}. {sol.shortTitle}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Solution Deep-Dives */}
      <section className="divide-y divide-surface-border bg-white">
        {SOLUTIONS.map((sol, idx) => {
          const isEven = idx % 2 === 1;
          return (
            <div
              key={sol.id}
              id={sol.id}
              className={`scroll-mt-20 py-16 sm:py-20 ${
                isEven ? "bg-surface-soft" : "bg-white"
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <Reveal>
                  <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
                    {/* Left Visual & Core Narrative */}
                    <div className="space-y-6 lg:col-span-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-surface-border bg-white shadow-subtle">
                          <img
                            src={sol.icon}
                            alt=""
                            className="h-8 w-8"
                            aria-hidden="true"
                          />
                        </div>
                        <div>
                          <span className="font-mono text-xs font-bold text-gold-ink">
                            PILLAR {sol.number}
                          </span>
                          <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
                            {sol.name}
                          </h2>
                        </div>
                      </div>

                      <p className="text-base font-medium text-ink">
                        {sol.tagline}
                      </p>

                      <div className="overflow-hidden rounded-3xl border border-surface-border shadow-subtle">
                        <img
                          src={sol.image}
                          alt={sol.imageAlt}
                          className="h-64 w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                        />
                      </div>

                      <Link
                        href={`/contact?type=${sol.contactType}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-sm font-semibold text-white shadow-subtle transition hover:bg-navy-light"
                      >
                        {sol.ctaLabel}
                        <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
                      </Link>
                    </div>

                    {/* Right Structured Enterprise Breakdown */}
                    <div className="space-y-6 lg:col-span-7">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-surface-border bg-white p-5 shadow-subtle">
                          <div className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                            Challenge Addressed
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-ink">
                            {sol.problem}
                          </p>
                        </div>
                        <div className="rounded-2xl border border-navy/15 bg-navy/[0.03] p-5">
                          <div className="text-xs font-bold uppercase tracking-wider text-navy">
                            Proposed KINETRA Solution
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-ink">
                            {sol.solution}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-6 rounded-2xl border border-surface-border bg-white p-6 shadow-subtle sm:grid-cols-3">
                        <div className="space-y-2.5">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                            Target Customers
                          </h3>
                          <ul className="space-y-2 text-sm text-ink">
                            {sol.targetCustomers.map((target) => (
                              <li key={target} className="flex items-start gap-2">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                                <span>{target}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-2.5">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                            Key Benefits
                          </h3>
                          <ul className="space-y-2 text-sm text-ink">
                            {sol.benefits.map((benefit) => (
                              <li key={benefit} className="flex items-start gap-2">
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-emeraldBrand"
                                  aria-hidden="true"
                                />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-2.5">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                            Proposed Deployment Models
                          </h3>
                          <ul className="space-y-2 text-sm text-ink">
                            {sol.deploymentModels.map((model) => (
                              <li key={model} className="flex items-start gap-2">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy" />
                                <span>{model}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
