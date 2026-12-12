import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Target, Shield } from "lucide-react";
import { CORE_VALUES, DIFFERENTIATORS, COMPANY_LEGAL_NAME } from "@/data/kinetra";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal, InteractiveCard } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn why KINETRA ENERGY SOLUTIONS LIMITED exists, our vision to expand reliable clean energy infrastructure across Nigeria and Africa, and our core values.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <Reveal delay={0.04}>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
                About {COMPANY_LEGAL_NAME}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl leading-[1.1]">
                Building a Future Where Every Community Can Thrive.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="text-lg leading-relaxed text-slate-200">
                Electricity should not be a luxury determined by where someone lives. KINETRA exists to turn reliable, affordable renewable energy into the economic backbone of underserved communities and businesses across Nigeria—and eventually across Africa.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why KINETRA Exists + Vision & Mission */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="space-y-5 lg:col-span-6">
              <SectionHeader
                eyebrow="Why We Exist"
                title="Bridging Nigeria's Rural Energy & Productivity Gap."
              />
              <p className="text-base leading-relaxed text-ink-muted">
                Across Nigeria, tens of millions of citizens live without access to dependable grid electricity. Even where grid lines exist, frequent outages and voltage instability force rural shops, clinics, schools, and agricultural processors to depend on expensive petrol and diesel generators—or operate without power altogether.
              </p>
              <p className="text-base leading-relaxed text-ink-muted">
                {COMPANY_LEGAL_NAME} is not a conventional solar equipment vendor. We are building an integrated energy infrastructure platform uniting solar mini-grids, battery storage, productive agricultural hubs, prepaid subscriptions, local technician networks, and digital grid intelligence.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="overflow-hidden rounded-3xl border border-surface-border shadow-elevated lg:col-span-6">
              <img
                src="/images/field-engineer-minigrid.jpg"
                alt="Nigerian field energy engineer inspecting a modular solar mini-grid and smart meter"
                className="h-full w-full object-cover"
              />
            </Reveal>
          </div>

          {/* Vision & Mission */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <InteractiveCard className="h-full">
              <div className="h-full space-y-3 rounded-3xl border border-surface-border bg-surface-soft p-8">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-2xl font-bold text-navy">
                  Our Vision
                </h2>
                <p className="text-base leading-relaxed text-ink">
                  To become a leading African energy infrastructure company, making reliable and sustainable electricity accessible to underserved communities and businesses.
                </p>
              </div>
            </InteractiveCard>

            <InteractiveCard delay={0.06} className="h-full">
              <div className="h-full space-y-3 rounded-3xl border border-surface-border bg-navy p-8 text-white">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-gold">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Our Mission
                </h2>
                <p className="text-base leading-relaxed text-slate-200">
                  To develop innovative, affordable and scalable renewable energy solutions that power economic growth and improve quality of life.
                </p>
              </div>
            </InteractiveCard>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-surface-soft py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <SectionHeader
              eyebrow="Core Values"
              title="Principles Guiding Every Decision."
              subtitle="From community engagement and engineering standards to local job creation and regulatory accountability."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((val, idx) => (
              <InteractiveCard key={val.title} delay={idx * 0.04} className="h-full">
                <div className="h-full space-y-2 rounded-2xl border border-surface-border bg-white p-6 shadow-subtle">
                  <h3 className="font-display text-lg font-bold text-navy">
                    {val.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {val.description}
                  </p>
                </div>
              </InteractiveCard>
            ))}
          </div>
        </div>
      </section>

      {/* Operating Philosophy & Regulatory Readiness */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="space-y-5 lg:col-span-7">
              <SectionHeader
                eyebrow="Operating Philosophy"
                title="Local Empowerment Meets Institutional Discipline."
              />
              <p className="text-base leading-relaxed text-ink-muted">
                Rural energy infrastructure endures when communities participate in its success. KINETRA is structuring operations around trained local technicians, community energy agents, transparent prepaid metering, and preventive diagnostics—eliminating the maintenance gap that sidelines poorly supported solar projects.
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {DIFFERENTIATORS.map((d) => (
                  <div
                    key={d.number}
                    className="flex items-start gap-2.5 rounded-xl border border-surface-border bg-surface-soft p-3.5"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emeraldBrand"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-navy">
                      {d.title}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="space-y-4 rounded-3xl border border-surface-border bg-surface-soft p-8 lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy">
                <Shield className="h-4 w-4 text-gold-ink" aria-hidden="true" />
                Governance &amp; Compliance Readiness
              </div>
              <h3 className="font-display text-xl font-bold text-navy">
                Built for Nigerian Standards
              </h3>
              <p className="text-sm leading-relaxed text-ink-muted">
                {COMPANY_LEGAL_NAME} is designing its engineering and commercial models to align with Nigeria&apos;s Electricity Act 2023, NERC mini-grid regulations, emerging state electricity regulatory frameworks, and environmental safety standards as we transition toward project deployment.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact?type=investor"
                  className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-light"
                >
                  Partner With KINETRA
                  <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
