"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import { STAKEHOLDER_PATHWAYS, COMPANY_LEGAL_NAME } from "@/data/kinetra";

interface FormState {
  name: string;
  organisation: string;
  email: string;
  phone: string;
  location: string;
  enquiryType: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialTypeParam = searchParams.get("type");
  const prefersReduced = useReducedMotion();

  const validType = STAKEHOLDER_PATHWAYS.some((p) => p.id === initialTypeParam)
    ? (initialTypeParam as string)
    : STAKEHOLDER_PATHWAYS[0].id;

  const [form, setForm] = useState<FormState>({
    name: "",
    organisation: "",
    email: "",
    phone: "",
    location: "",
    enquiryType: validType,
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (
      initialTypeParam &&
      STAKEHOLDER_PATHWAYS.some((p) => p.id === initialTypeParam)
    ) {
      setForm((prev) => ({ ...prev, enquiryType: initialTypeParam }));
    }
  }, [initialTypeParam]);

  const activePathway =
    STAKEHOLDER_PATHWAYS.find((p) => p.id === form.enquiryType) ??
    STAKEHOLDER_PATHWAYS[0];

  const validate = (data: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim()) next.name = "Please enter your full name.";
    if (!data.email.trim()) {
      next.email = "Please enter an email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!data.location.trim()) {
      next.location = "Please indicate your community, city, or state.";
    }
    if (!data.message.trim() || data.message.trim().length < 15) {
      next.message =
        "Please share a brief overview of your request (at least 15 characters).";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        role="status"
        aria-live="polite"
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-5 rounded-3xl border border-emeraldBrand/30 bg-white p-8 shadow-subtle"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emeraldBrand/10 text-emeraldBrand">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h3 className="font-display text-2xl font-bold text-navy">
            Enquiry Prepared for KINETRA Review
          </h3>
          <p className="text-sm leading-relaxed text-ink-muted">
            Thank you, <strong className="text-ink">{form.name}</strong>. Your enquiry under{" "}
            <strong className="text-navy">{activePathway.label}</strong> has been validated and structured cleanly. Once {COMPANY_LEGAL_NAME}&apos;s official email/CRM endpoint is connected to this site, submissions route directly to the partnerships desk.
          </p>
        </div>

        <div className="space-y-1.5 rounded-2xl border border-surface-border bg-surface-soft p-4 text-xs text-ink">
          <div>
            <span className="font-semibold text-ink-muted">Pathway:</span>{" "}
            {activePathway.label}
          </div>
          {form.organisation ? (
            <div>
              <span className="font-semibold text-ink-muted">Organisation:</span>{" "}
              {form.organisation}
            </div>
          ) : null}
          <div>
            <span className="font-semibold text-ink-muted">Location:</span>{" "}
            {form.location}
          </div>
          <div>
            <span className="font-semibold text-ink-muted">Email:</span>{" "}
            {form.email}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm((prev) => ({ ...prev, message: "" }));
          }}
          className="rounded-xl bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-light"
        >
          Send Another Enquiry
        </button>
      </motion.div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Interactive Pathway Quick-Selector */}
      <div className="space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-ink-muted">
          1. Select Your Engagement Pathway
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {STAKEHOLDER_PATHWAYS.map((pathway) => {
            const active = pathway.id === form.enquiryType;
            return (
              <motion.button
                key={pathway.id}
                type="button"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.99 }}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                onClick={() =>
                  setForm((prev) => ({ ...prev, enquiryType: pathway.id }))
                }
                className={`rounded-2xl border p-4 text-left transition ${
                  active
                    ? "border-navy bg-navy text-white shadow-subtle"
                    : "border-surface-border bg-white text-ink hover:border-navy/40"
                }`}
              >
                <div className="text-sm font-bold">{pathway.shortTitle}</div>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    active ? "text-slate-200" : "text-ink-muted"
                  }`}
                >
                  {pathway.description}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 rounded-3xl border border-surface-border bg-white p-6 shadow-subtle sm:p-8"
      >
        <div className="border-b border-surface-border pb-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePathway.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
            >
              <div className="text-xs font-bold uppercase tracking-wider text-gold-ink">
                Selected Pathway: {activePathway.label}
              </div>
              <p className="mt-1 text-sm text-ink-muted">
                {activePathway.focusPrompt}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-semibold text-ink"
            >
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "err-name" : undefined}
              placeholder="Your name"
              className="mt-1.5 w-full rounded-xl border border-surface-border bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-navy"
            />
            {errors.name ? (
              <p id="err-name" className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-org"
              className="block text-sm font-semibold text-ink"
            >
              Organisation / Community / Cooperative
            </label>
            <input
              id="contact-org"
              type="text"
              value={form.organisation}
              onChange={(e) =>
                setForm({ ...form, organisation: e.target.value })
              }
              placeholder="Business, cooperative, or agency name"
              className="mt-1.5 w-full rounded-xl border border-surface-border bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-navy"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-semibold text-ink"
            >
              Email Address <span className="text-red-600">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "err-email" : undefined}
              placeholder="you@organisation.com"
              className="mt-1.5 w-full rounded-xl border border-surface-border bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-navy"
            />
            {errors.email ? (
              <p id="err-email" className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.email}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="block text-sm font-semibold text-ink"
            >
              Phone Number
            </label>
            <input
              id="contact-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+234 ..."
              className="mt-1.5 w-full rounded-xl border border-surface-border bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-navy"
            />
          </div>

          <div>
            <label
              htmlFor="contact-location"
              className="block text-sm font-semibold text-ink"
            >
              Location (Community / State) <span className="text-red-600">*</span>
            </label>
            <input
              id="contact-location"
              type="text"
              required
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              aria-invalid={Boolean(errors.location)}
              aria-describedby={errors.location ? "err-location" : undefined}
              placeholder="e.g., Ogun State / Rural LGA"
              className="mt-1.5 w-full rounded-xl border border-surface-border bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-navy"
            />
            {errors.location ? (
              <p id="err-location" className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.location}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-type"
              className="block text-sm font-semibold text-ink"
            >
              Type of Enquiry <span className="text-red-600">*</span>
            </label>
            <select
              id="contact-type"
              value={form.enquiryType}
              onChange={(e) =>
                setForm({ ...form, enquiryType: e.target.value })
              }
              className="mt-1.5 w-full rounded-xl border border-surface-border bg-white px-4 py-2.5 text-sm text-ink focus:border-navy"
            >
              {STAKEHOLDER_PATHWAYS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-ink"
          >
            Message &amp; Energy Context <span className="text-red-600">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={5}
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "err-message" : undefined}
            placeholder={activePathway.focusPrompt}
            className="mt-1.5 w-full rounded-xl border border-surface-border bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-navy"
          />
          {errors.message ? (
            <p id="err-message" className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {errors.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-muted">
            Structured for communities, businesses, agricultural hubs, investors, and public-sector partners.
          </p>
          <motion.button
            type="submit"
            whileHover={prefersReduced ? undefined : { scale: 1.02 }}
            whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3 text-sm font-semibold text-white shadow-subtle transition hover:bg-navy-light"
          >
            Submit Enquiry
            <Send className="h-4 w-4 text-gold" aria-hidden="true" />
          </motion.button>
        </div>
      </form>
    </div>
  );
}
