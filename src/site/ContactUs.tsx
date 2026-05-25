"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Send, CheckCircle, AlertCircle, Mail, Phone, MapPin,
  Linkedin, Twitter, ArrowRight, Clock,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';

// ─── Types ────────────────────────────────────────────────────────────────────

interface FormState {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

// ─── Field component ──────────────────────────────────────────────────────────

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[12px] font-semibold text-foreground tracking-wide flex items-center gap-1">
        {label}
        {required && <span className="text-accent">*</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="flex items-center gap-1.5 text-[11px] text-destructive font-medium"
          >
            <AlertCircle size={11} />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputClass = (hasError?: string) =>
  `w-full bg-background border rounded-xl px-4 py-3 text-[14px] text-foreground placeholder:text-muted-foreground/50 outline-none transition-all duration-200 font-sans
  ${hasError
    ? 'border-destructive/60 focus:border-destructive focus:ring-2 focus:ring-destructive/10'
    : 'border-border focus:border-accent/60 focus:ring-2 focus:ring-accent/10'
  }`;

// ─── Validation ───────────────────────────────────────────────────────────────

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim() || form.name.trim().length < 2)
    errors.name = 'Please enter your full name.';
  if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = 'Please enter a valid business email.';
  if (!form.message.trim() || form.message.trim().length < 10)
    errors.message = 'Message must be at least 10 characters.';
  return errors;
}

// ─── Services ─────────────────────────────────────────────────────────────────

const SERVICES = [
  'M&A — Sell Side',
  'M&A — Buy Side',
  'Growth Advisory',
  'GCC Setup',
  'Fundraising & IPO',
  'Technology Enablement',
  'Staff Augmentation',
  'Other',
];

const CONTACT_INFO = [
  { icon: Mail,    label: 'Email',    value: 'alliance@trans-venture.in', href: 'mailto:alliance@trans-venture.in' },
  { icon: Phone,   label: 'Phone',    value: '+91 77380 81878',           href: 'tel:+917738081878' },
  { icon: MapPin,  label: 'Location', value: 'Mumbai, Maharashtra, India', href: undefined },
];

// ─── Main page ────────────────────────────────────────────────────────────────

export default function ContactUsPage() {
  const [form, setForm] = useState<FormState>({
    name: '', email: '', company: '', service: '', message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const set = (key: keyof FormState) => (val: string) => {
    setForm(f => ({ ...f, [key]: val }));
    // Clear error on change if field was touched
    if (touched[key]) {
      const next = validate({ ...form, [key]: val });
      setErrors(e => ({ ...e, [key]: next[key as keyof FormErrors] }));
    }
  };

  const blur = (key: keyof FormState) => () => {
    setTouched(t => ({ ...t, [key]: true }));
    const next = validate(form);
    setErrors(e => ({ ...e, [key]: next[key as keyof FormErrors] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Mark all fields touched
    setTouched({ name: true, email: true, message: true });
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    setServerError(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      setSubmitted(true);
    } catch (err: any) {
      setServerError(err.message || 'Failed to send. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setForm({ name: '', email: '', company: '', service: '', message: '' });
    setErrors({});
    setTouched({});
    setSubmitted(false);
    setServerError(null);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageHeader
        category="Contact"
        title="Let's talk."
        description="Whether it's M&A, GCC setup, fundraising, or growth strategy — tell us what you're working on."
      />

      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12 lg:gap-16 items-start">

            {/* ── Left: info panel ──────────────────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-10"
            >
              {/* Intro */}
              <div>
                <p className="type-eyebrow mb-3">Get in touch</p>
                <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground leading-snug">
                  We respond within<br />
                  <span className="text-gradient">24 hours.</span>
                </h2>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-xs">
                  Our deal desk is active Monday to Saturday, 9 AM – 7 PM IST. For urgent mandates, reach us directly.
                </p>
              </div>

              {/* Contact details */}
              <div className="space-y-4">
                {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-secondary border border-border flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={15} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground mb-0.5">{label}</p>
                      {href ? (
                        <a href={href} className="text-sm text-foreground hover:text-accent transition-colors font-medium">
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm text-foreground font-medium">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Availability */}
              <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/60 border border-border">
                <div className="w-8 h-8 rounded-lg bg-accent-secondary/10 border border-accent-secondary/20 flex items-center justify-center shrink-0">
                  <Clock size={14} className="text-accent-secondary" />
                </div>
                <div>
                  <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground">Deal desk hours</p>
                  <p className="text-sm text-foreground font-medium mt-0.5">Mon – Sat · 9:00 AM – 7:00 PM IST</p>
                </div>
                <span className="ml-auto w-2 h-2 rounded-full bg-accent-secondary animate-pulse shrink-0" />
              </div>

              {/* Social */}
              <div>
                <p className="type-eyebrow mb-3">Follow us</p>
                <div className="flex items-center gap-2">
                  {[
                    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                    { icon: Twitter,  href: 'https://twitter.com',  label: 'Twitter'  },
                  ].map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-9 h-9 rounded-xl border border-border bg-card/60 flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/40 transition-all"
                    >
                      <Icon size={14} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Map */}
              <div className="relative rounded-2xl overflow-hidden border border-border shadow-[var(--shadow-soft)]">
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent via-accent-secondary to-transparent z-10" />
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.595717494627!2d72.83780297580417!3d18.949280755937288!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86c8587a846429bd%3A0x2acfe04e7b1fec57!2sTrans-Venture%20-%20A%20tech%20Marketplace!5e0!3m2!1sen!2sus!4v1779362603357!5m2!1sen!2sus"
                  width="100%"
                  height="220"
                  style={{ border: 0, display: 'block' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Trans-Venture Office Location"
                />
                <div className="absolute bottom-3 left-3 bg-background/90 backdrop-blur-sm border border-border rounded-lg px-3 py-1.5 flex items-center gap-2 pointer-events-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  <span className="text-[11px] font-mono font-semibold text-foreground">Trans-Venture HQ</span>
                </div>
              </div>
            </motion.div>

            {/* ── Right: form ───────────────────────────────────────────── */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <AnimatePresence mode="wait">

                {/* ── Form ──────────────────────────────────────────────── */}
                {!submitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                    className="bg-card/60 border border-border rounded-2xl p-8 md:p-10 backdrop-blur-sm shadow-[var(--shadow-soft)]"
                  >
                    <div className="mb-8">
                      <p className="type-eyebrow mb-2">Inquiry form</p>
                      <h3 className="text-2xl font-display font-semibold text-foreground">
                        Start the conversation.
                      </h3>
                      <p className="mt-1.5 text-sm text-muted-foreground">
                        Fill in the details and we'll get back within 24 hours.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} noValidate className="space-y-5">

                      {/* Name + Email */}
                      <div className="grid sm:grid-cols-2 gap-5">
                        <Field label="Full name" required error={touched.name ? errors.name : undefined}>
                          <input
                            type="text"
                            value={form.name}
                            onChange={e => set('name')(e.target.value)}
                            onBlur={blur('name')}
                            placeholder="Alex Johnson"
                            className={inputClass(touched.name ? errors.name : undefined)}
                            autoComplete="name"
                          />
                        </Field>
                        <Field label="Business email" required error={touched.email ? errors.email : undefined}>
                          <input
                            type="email"
                            value={form.email}
                            onChange={e => set('email')(e.target.value)}
                            onBlur={blur('email')}
                            placeholder="alex@company.com"
                            className={inputClass(touched.email ? errors.email : undefined)}
                            autoComplete="email"
                          />
                        </Field>
                      </div>

                      {/* Company */}
                      <Field label="Company / Organisation">
                        <input
                          type="text"
                          value={form.company}
                          onChange={e => set('company')(e.target.value)}
                          placeholder="Acme Technologies"
                          className={inputClass()}
                          autoComplete="organization"
                        />
                      </Field>

                      {/* Service */}
                      <Field label="Area of interest">
                        <select
                          value={form.service}
                          onChange={e => set('service')(e.target.value)}
                          className="w-full bg-background border border-border rounded-xl px-4 py-3 text-[14px] text-foreground outline-none transition-all duration-200 focus:border-accent/60 focus:ring-2 focus:ring-accent/10 cursor-pointer appearance-none"
                          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center' }}
                        >
                          <option value="">Select a service...</option>
                          {SERVICES.map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </Field>

                      {/* Message */}
                      <Field label="Message" required error={touched.message ? errors.message : undefined}>
                        <textarea
                          value={form.message}
                          onChange={e => set('message')(e.target.value)}
                          onBlur={blur('message')}
                          rows={5}
                          placeholder="Tell us about your business, what you're looking to achieve, and how we can help..."
                          className={`${inputClass(touched.message ? errors.message : undefined)} resize-none`}
                        />
                        <p className="text-[11px] text-muted-foreground/50 text-right -mt-0.5">
                          {form.message.length}/2000
                        </p>
                      </Field>

                      {/* Server error */}
                      <AnimatePresence>
                        {serverError && (
                          <motion.div
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="flex items-start gap-2.5 p-3.5 rounded-xl bg-destructive/8 border border-destructive/20 text-destructive text-sm"
                          >
                            <AlertCircle size={15} className="shrink-0 mt-0.5" />
                            {serverError}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Submit */}
                      <motion.button
                        type="submit"
                        disabled={loading}
                        whileHover={{ scale: loading ? 1 : 1.01 }}
                        whileTap={{ scale: loading ? 1 : 0.98 }}
                        className="relative w-full flex items-center justify-center gap-2.5 rounded-xl bg-primary text-primary-foreground py-3.5 text-sm font-semibold tracking-wide overflow-hidden disabled:opacity-60 transition-opacity cursor-pointer"
                      >
                        <span className="absolute inset-0 btn-shimmer opacity-15 pointer-events-none" />
                        <span className="relative flex items-center gap-2">
                          {loading ? (
                            <>
                              <motion.span
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 0.75, ease: 'linear' }}
                                className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full inline-block"
                              />
                              Sending…
                            </>
                          ) : (
                            <>
                              Send inquiry
                              <Send size={14} />
                            </>
                          )}
                        </span>
                      </motion.button>

                      <p className="text-center text-[11px] text-muted-foreground/60">
                        We respect your privacy. No spam, ever.
                      </p>
                    </form>
                  </motion.div>
                ) : (

                  /* ── Success ──────────────────────────────────────────── */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, type: 'spring', stiffness: 160 }}
                    className="bg-card/60 border border-border rounded-2xl p-12 md:p-16 backdrop-blur-sm shadow-[var(--shadow-soft)] text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.15, type: 'spring', stiffness: 220 }}
                      className="w-16 h-16 rounded-2xl bg-accent-secondary/10 border border-accent-secondary/25 flex items-center justify-center mx-auto mb-6"
                    >
                      <CheckCircle size={28} className="text-accent-secondary" />
                    </motion.div>

                    <h3 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-3">
                      Message received.
                    </h3>
                    <p className="text-muted-foreground leading-relaxed max-w-sm mx-auto mb-8 text-sm">
                      Thanks for reaching out. Our team will review your inquiry and respond within 24 hours on business days.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                      <button
                        onClick={reset}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline underline-offset-4 transition-all"
                      >
                        Send another inquiry
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
