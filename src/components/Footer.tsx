import React from "react";
import Link from "next/link";
import {
  NAV_LINKS,
  SOLUTIONS,
  SITE_TAGLINE,
  COMPANY_LEGAL_NAME,
} from "@/data/kinetra";

export function Footer() {
  return (
    <footer className="border-t border-navy-light/30 bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="space-y-4 lg:col-span-4">
            <Link href="/" className="inline-block" aria-label="KINETRA Home">
              <img
                src="/brand/kinetra-logo-reversed.svg"
                alt="KINETRA ENERGY SOLUTIONS LIMITED"
                className="h-9 w-auto"
              />
            </Link>
            <p className="text-sm font-semibold text-gold">{SITE_TAGLINE}</p>
            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              {COMPANY_LEGAL_NAME} is an emerging renewable energy technology and infrastructure company developing solar mini-grids, productive-use agricultural hubs, and smart-metered access for underserved communities and businesses in Nigeria.
            </p>
          </div>

          {/* Company links */}
          <div className="space-y-3 lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gold">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ecosystem links */}
          <div className="space-y-3 lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gold">
              Ecosystem
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {SOLUTIONS.map((sol) => (
                <li key={sol.id}>
                  <Link
                    href={`/solutions#${sol.id}`}
                    className="transition hover:text-white"
                  >
                    {sol.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Engagement pathways */}
          <div className="space-y-3 lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gold">
              Engagement Pathways
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link
                  href="/contact?type=community"
                  className="transition hover:text-white"
                >
                  Bring Power to Your Community
                </Link>
              </li>
              <li>
                <Link
                  href="/contact?type=business"
                  className="transition hover:text-white"
                >
                  Explore Business Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/contact?type=agriculture"
                  className="transition hover:text-white"
                >
                  Request an Energy Assessment
                </Link>
              </li>
              <li>
                <Link
                  href="/contact?type=investor"
                  className="transition hover:text-white"
                >
                  Become an Energy Partner
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-3xl text-xs leading-relaxed text-slate-300">
            {COMPANY_LEGAL_NAME} — Building scalable renewable energy infrastructure aligned with Nigeria&apos;s Electricity Act 2023 and applicable NERC &amp; state regulatory frameworks.
          </p>
          <p className="shrink-0 text-xs text-slate-400">
            &copy; {new Date().getFullYear()} {COMPANY_LEGAL_NAME}. Nigeria.
          </p>
        </div>
      </div>
    </footer>
  );
}
