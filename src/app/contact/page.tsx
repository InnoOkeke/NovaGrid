import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShieldCheck, Clock, MapPin } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Partnerships",
  description:
    "Connect with KINETRA ENERGY SOLUTIONS LIMITED across seven engagement pathways: communities, rural businesses, agricultural cooperatives, investors, development partners, government, and technology providers.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
              Contact &amp; Partnerships
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl leading-[1.1]">
              Let&apos;s Bring Reliable Energy Within Reach.
            </h1>
            <p className="text-lg leading-relaxed text-slate-200">
              Select the engagement pathway that matches your goals and share context about your community, business, agricultural hub, or partnership mandate.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface-soft py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="rounded-3xl border border-surface-border bg-white p-8 text-sm text-ink-muted">
                    Loading enquiry pathways...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>

            <aside className="space-y-5 lg:col-span-4">
              <div className="rounded-3xl border border-surface-border bg-white p-6 shadow-subtle space-y-4">
                <h2 className="font-display text-lg font-bold text-navy">
                  What Happens Next
                </h2>
                <ul className="space-y-4 text-sm text-ink-muted">
                  <li className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-ink">1. Initial Review:</strong>{" "}
                      Our partnerships and engineering team reviews your site or collaboration scope.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-navy"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-ink">2. Demand &amp; Site Scoping:</strong>{" "}
                      For communities, businesses, and agricultural hubs, we map load profiles and productive-use opportunities.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ShieldCheck
                      className="mt-0.5 h-5 w-5 shrink-0 text-emeraldBrand"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-ink">3. Structured Proposal:</strong>{" "}
                      We align on technical architecture, payment models, and local support partnerships.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-3xl border border-surface-border bg-navy p-6 text-white space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-gold">
                  Geographic Focus
                </div>
                <div className="font-display text-lg font-bold">
                  Nigeria &amp; West Africa
                </div>
                <p className="text-xs leading-relaxed text-slate-300">
                  Focused on underserved rural settlements, agricultural corridors, and commercial clusters across Nigeria, building toward scalable pan-African expansion.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
