"use client";

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'motion/react';
import { Mail, MapPin, Phone, Send, ArrowRight, CheckCircle, Linkedin, Twitter, Globe } from 'lucide-react';
import { SpotlightCard } from '../components/SpotlightCard';
import { PageHeader } from '../components/PageHeader';

/* ─── Floating Label Input ─────────────────────────────────────────── */
function FloatingInput({
  label,
  type = 'text',
  value,
  onChange,
  required = false,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;
  return (
    <div className="relative">
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="peer w-full rounded-2xl border border-border bg-card/60 backdrop-blur-sm px-5 pt-6 pb-3 text-sm text-foreground outline-none transition-all duration-200 focus:border-accent/60 focus:ring-2 focus:ring-accent/10 placeholder-transparent"
        placeholder={label}
      />
      <label
        className={`pointer-events-none absolute left-5 transition-all duration-200 font-mono ${
          active
            ? 'top-2 text-[9px] uppercase tracking-[0.18em] text-accent'
            : 'top-1/2 -translate-y-1/2 text-sm text-muted-foreground'
        }`}
      >
        {label}
      </label>
      <motion.div
        className="absolute bottom-0 left-5 right-5 h-px bg-accent origin-left"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.25 }}
      />
    </div>
  );
}

/* ─── Floating Label Textarea ──────────────────────────────────────── */
function FloatingTextarea({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;
  return (
    <div className="relative">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        rows={5}
        className="peer w-full rounded-2xl border border-border bg-card/60 backdrop-blur-sm px-5 pt-7 pb-3 text-sm text-foreground outline-none transition-all duration-200 focus:border-accent/60 focus:ring-2 focus:ring-accent/10 resize-none placeholder-transparent"
        placeholder={label}
      />
      <label
        className={`pointer-events-none absolute left-5 transition-all duration-200 font-mono ${
          active
            ? 'top-2 text-[9px] uppercase tracking-[0.18em] text-accent'
            : 'top-5 text-sm text-muted-foreground'
        }`}
      >
        {label}
      </label>
      <motion.div
        className="absolute bottom-0 left-5 right-5 h-px bg-accent origin-left"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.25 }}
      />
    </div>
  );
}

/* ─── Main Page ────────────────────────────────────────────────────── */
export default function ContactUsPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const formInView = useInView(formRef, { once: true, margin: '-80px' });

  const services = [
    'Growth Advisory',
    'M&A — Buyer Side',
    'M&A — Seller Side',
    'GCC Setup',
    'Fundraising & IPO',
    'Technology Enablement',
    'Staff Augmentation',
    'Other',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">

      <PageHeader
        category="Contact // Get in Touch"
        title="Let's talk growth."
        description="Whether it's sharper strategy, better systems, or stronger market access — this is the right starting point."
      />

      {/* ── Form + Map ────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-[1fr,1.1fr] gap-12 items-start">

            {/* Left — Map + Social */}
            <div className="space-y-6">
              {/* Section label */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <p className="type-eyebrow mb-3">Find us</p>
                <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground leading-tight">
                  Visit our <span className="text-gradient">Mumbai</span> office.
                </h2>
                <p className="mt-3 text-sm text-muted-foreground font-light leading-relaxed max-w-sm">
                  Trans-Venture is headquartered in the heart of Mumbai — India's financial capital and gateway to global markets.
                </p>
              </motion.div>

              {/* Map */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="relative rounded-3xl overflow-hidden border border-border shadow-[var(--shadow-lift)] group"
              >
                {/* Accent top bar */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent via-accent-secondary to-transparent z-10" />
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.595717494627!2d72.83780297580417!3d18.949280755937288!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86c8587a846429bd%3A0x2acfe04e7b1fec57!2sTrans-Venture%20-%20A%20tech%20Marketplace!5e0!3m2!1sen!2sus!4v1779362603357!5m2!1sen!2sus"
                  width="100%"
                  height="380"
                  style={{ border: 0, display: 'block' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Trans-Venture Office Location"
                />
                {/* Overlay label */}
                <div className="absolute bottom-4 left-4 glass-panel px-4 py-2.5 flex items-center gap-2.5 pointer-events-none">
                  <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <span className="text-xs font-mono font-semibold text-foreground tracking-wide">Trans-Venture HQ</span>
                </div>
              </motion.div>

              {/* Social links */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex items-center gap-3"
              >
                <span className="type-eyebrow">Connect</span>
                <div className="flex-1 h-px bg-border" />
                {[
                  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
                  { icon: Globe, href: 'https://trans-venture.in', label: 'Website' },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 rounded-xl border border-border bg-card/60 flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/40 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <Icon size={14} />
                  </a>
                ))}
              </motion.div>
            </div>

            {/* Right — Form */}
            <div ref={formRef}>
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, y: 30 }}
                    animate={formInView ? { opacity: 1, y: 0 } : {}}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.6 }}
                  >
                    <SpotlightCard
                      glowColor="rgba(96,165,250,0.1)"
                      className="p-8 md:p-10 rounded-3xl"
                    >
                      {/* Form header */}
                      <div className="mb-8">
                        <p className="type-eyebrow mb-2">Inquiry Form</p>
                        <h3 className="text-2xl md:text-3xl font-display font-semibold text-foreground">
                          Start the conversation.
                        </h3>
                        <p className="mt-2 text-sm text-muted-foreground font-light">
                          Fill in the details below and our team will get back within 24 hours.
                        </p>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Name + Email */}
                        <div className="grid sm:grid-cols-2 gap-5">
                          <FloatingInput
                            label="Full name"
                            value={form.name}
                            onChange={(v) => setForm({ ...form, name: v })}
                            required
                          />
                          <FloatingInput
                            label="Business email"
                            type="email"
                            value={form.email}
                            onChange={(v) => setForm({ ...form, email: v })}
                            required
                          />
                        </div>

                        {/* Company */}
                        <FloatingInput
                          label="Company / Organisation"
                          value={form.company}
                          onChange={(v) => setForm({ ...form, company: v })}
                        />

                        {/* Service selector */}
                        <div className="relative">
                          <p className="type-eyebrow mb-2 ml-1">Area of interest</p>
                          <div className="flex flex-wrap gap-2">
                            {services.map((s) => (
                              <button
                                key={s}
                                type="button"
                                onClick={() => setForm({ ...form, service: s })}
                                className={`px-3.5 py-2 rounded-xl text-[11px] font-mono font-semibold uppercase tracking-wider border transition-all duration-200 ${
                                  form.service === s
                                    ? 'bg-accent text-accent-foreground border-accent shadow-[0_0_16px_rgba(96,165,250,0.25)]'
                                    : 'border-border text-muted-foreground hover:border-accent/40 hover:text-foreground bg-card/40'
                                }`}
                              >
                                {s}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Message */}
                        <FloatingTextarea
                          label="Tell us about your business and goals"
                          value={form.message}
                          onChange={(v) => setForm({ ...form, message: v })}
                        />

                        {/* Submit */}
                        <motion.button
                          type="submit"
                          disabled={loading}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.98 }}
                          className="relative w-full flex items-center justify-center gap-3 rounded-2xl bg-primary text-primary-foreground py-4 text-sm font-semibold tracking-wide overflow-hidden disabled:opacity-70 transition-opacity"
                        >
                          {/* Shimmer */}
                          <span className="absolute inset-0 btn-shimmer opacity-20 pointer-events-none" />
                          <span className="relative flex items-center gap-2">
                            {loading ? (
                              <>
                                <motion.span
                                  animate={{ rotate: 360 }}
                                  transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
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

                        <p className="text-center text-[11px] text-muted-foreground font-light">
                          We respect your privacy. No spam, ever.
                        </p>
                      </form>
                    </SpotlightCard>
                  </motion.div>
                ) : (
                  /* Success state */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, type: 'spring', stiffness: 120 }}
                  >
                    <SpotlightCard
                      glowColor="rgba(45,212,191,0.15)"
                      className="p-12 md:p-16 rounded-3xl text-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                        className="w-16 h-16 rounded-full bg-accent-secondary/10 border border-accent-secondary/30 flex items-center justify-center mx-auto mb-6"
                      >
                        <CheckCircle size={28} className="text-accent-secondary" />
                      </motion.div>
                      <h3 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-3">
                        Message received.
                      </h3>
                      <p className="text-muted-foreground font-light leading-relaxed max-w-sm mx-auto mb-8">
                        Thank you for reaching out. Our team will review your inquiry and respond within 24 hours.
                      </p>
                      <button
                        onClick={() => { setSubmitted(false); setForm({ name: '', email: '', company: '', service: '', message: '' }); }}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline underline-offset-4"
                      >
                        Send another inquiry <ArrowRight size={14} />
                      </button>
                    </SpotlightCard>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>

      {/* ── Bottom CTA strip ──────────────────────────────────────────── */}
      <section className="py-16 border-t border-border bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div>
              <p className="type-eyebrow mb-1">Response time</p>
              <p className="text-foreground font-semibold text-lg">We reply within <span className="text-gradient">24 hours</span> on business days.</p>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent-secondary animate-pulse" />
                Available Mon – Sat
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" style={{ animationDelay: '0.5s' }} />
                IST 9:00 AM – 7:00 PM
              </span>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
