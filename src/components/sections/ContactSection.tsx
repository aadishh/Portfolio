"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Copy, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { PROFILE } from "../../data/portfolio";
import { GlassCard } from "../ui/GlassCard";
import { SectionHeader } from "../ui/SectionHeader";

interface ContactSectionProps {
  onShowToast: (message: string) => void;
}

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection({ onShowToast }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const copyDetail = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    onShowToast("Copied to clipboard");
  };

  const validate = (next: FormValues): FormErrors => {
    const errs: FormErrors = {};
    if (next.name.trim().length < 2) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email.trim())) {
      errs.email = "Enter a valid email address.";
    }
    if (next.message.trim().length < 10) {
      errs.message = "Message should be at least 10 characters.";
    }
    return errs;
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (submitError) setSubmitError(null);
    if (errors[field]) {
      const updated = validate(next);
      setErrors((prev) => ({ ...prev, [field]: updated[field] }));
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate(values);
    setErrors(validationErrors);
    setSubmitError(null);
    if (Object.keys(validationErrors).length > 0) return;

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    };

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json().catch(() => ({}))) as {
        error?: string;
        fieldErrors?: FormErrors;
      };

      if (!response.ok) {
        if (result.fieldErrors) {
          setErrors(result.fieldErrors);
        }
        setSubmitError(result.error || "Unable to send your message right now. Please try again.");
        return;
      }

      setValues({ name: "", email: "", message: "" });
      setErrors({});
      setIsSubmitted(true);
      onShowToast("Message sent!");
    } catch {
      setSubmitError("Network error while sending message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues({ name: "", email: "", message: "" });
    setErrors({});
    setSubmitError(null);
    setIsSubmitted(false);
  };

  const quickCopyItems = [
    { label: "Email", value: PROFILE.email, icon: Mail },
    { label: "Phone", value: PROFILE.phone, icon: Phone },
    { label: "Location", value: "Jammu, J&K", icon: MapPin },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-5xl scroll-mt-20 px-4 py-14 sm:py-18"
    >
      <SectionHeader
        id="contact-heading"
        title="Get in Touch"
        subtitle="Copy a detail directly, or send a note through the form."
      />

      <div className="mx-auto flex max-w-xl flex-col gap-5">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {quickCopyItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => copyDetail(item.value)}
                className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-zinc-200 bg-white/80 px-3 py-2.5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:border-indigo-500"
              >
                <Icon className="h-3.5 w-3.5 shrink-0 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <strong className="block text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    {item.label}
                  </strong>
                  <span className="block truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                    {item.value}
                  </span>
                </div>
                <Copy className="h-3 w-3 shrink-0 text-zinc-400 dark:text-zinc-500" aria-hidden="true" />
              </button>
            );
          })}
        </div>

        <GlassCard elevated className="p-6 sm:p-8">
          {isSubmitted ? (
            <div className="flex flex-col items-center gap-3 py-4 text-center">
              <CheckCircle2 className="h-8 w-8 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-zinc-950 dark:text-zinc-100">Message sent</h3>
              <p className="max-w-md text-sm text-zinc-600 dark:text-zinc-400">
                Thanks for reaching out — your note has been delivered directly to Adish on Telegram.
              </p>
              <div className="mt-2 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="cursor-pointer rounded-xl border border-zinc-200 bg-white/80 px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:border-indigo-500 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
                >
                  Write another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.name}
                  onChange={(e) => handleFieldChange("name", e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  placeholder="Adish Bhat"
                  className={`h-[46px] w-full rounded-lg border bg-zinc-50/90 px-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none dark:bg-zinc-900/60 dark:text-zinc-100 dark:placeholder:text-zinc-500 ${
                    errors.name
                      ? "border-rose-500 focus:border-rose-500"
                      : "border-zinc-200 focus:border-indigo-500 dark:border-zinc-800 dark:focus:border-indigo-500"
                  }`}
                />
                {errors.name ? (
                  <p role="alert" className="mt-1 text-xs text-rose-500 dark:text-rose-400">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={values.email}
                  onChange={(e) => handleFieldChange("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  placeholder="you@email.com"
                  className={`h-[46px] w-full rounded-lg border bg-zinc-50/90 px-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none dark:bg-zinc-900/60 dark:text-zinc-100 dark:placeholder:text-zinc-500 ${
                    errors.email
                      ? "border-rose-500 focus:border-rose-500"
                      : "border-zinc-200 focus:border-indigo-500 dark:border-zinc-800 dark:focus:border-indigo-500"
                  }`}
                />
                {errors.email ? (
                  <p role="alert" className="mt-1 text-xs text-rose-500 dark:text-rose-400">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={values.message}
                  onChange={(e) => handleFieldChange("message", e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Write your message here..."
                  className={`min-h-[118px] w-full resize-y rounded-lg border bg-zinc-50/90 px-3.5 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none dark:bg-zinc-900/60 dark:text-zinc-100 dark:placeholder:text-zinc-500 ${
                    errors.message
                      ? "border-rose-500 focus:border-rose-500"
                      : "border-zinc-200 focus:border-indigo-500 dark:border-zinc-800 dark:focus:border-indigo-500"
                  }`}
                />
                {errors.message ? (
                  <p role="alert" className="mt-1 text-xs text-rose-500 dark:text-rose-400">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {submitError ? (
                <div
                  role="alert"
                  className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-400"
                >
                  {submitError}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 px-4 text-sm font-semibold text-white shadow-md shadow-indigo-500/15 transition-all hover:from-indigo-600 hover:to-indigo-700 hover:shadow-lg hover:shadow-indigo-500/25 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    Sending...
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          )}
        </GlassCard>
      </div>
    </section>
  );
}
