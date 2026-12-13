import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { submitContactMessage } from '../lib/supabase';
import {
  HARDWARE_EASE,
  HardwarePanelIn,
  SegmentedVUMeter,
} from './HardwareMotion';
import SchematicLens from './SchematicLens';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [submitting, setSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState('');

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'idle', text: '' });
    setSubmitting(true);

    try {
      const result = await submitContactMessage(form);
      setStatus({ type: 'success', text: result.message });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        text:
          err.message ||
          'Unable to transmit right now. Please reach out directly via email.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <HardwarePanelIn className="mb-10 border-b border-steel-dark/50 pb-6">
          <p className="font-mono text-xs tracking-widest text-racing-bright">
            MODULE_04 // DIRECT TRANSMISSION &amp; RECRUITER UPLINK
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-ivory sm:text-4xl">
            Initiate Contact
          </h2>
        </HardwarePanelIn>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Direct Channels Panel */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: HARDWARE_EASE }}
            className="industrial-panel relative flex flex-col justify-between overflow-hidden p-6 lg:col-span-5 chamfer-card"
          >
            <SchematicLens tag="COMM_BUS" coords="DIRECT_UPLINK" />

            <div className="relative z-10">
              <div className="flex items-center justify-between border-b border-steel-dark/60 pb-3">
                <span className="font-mono text-xs font-bold text-ivory">
                  COMM_CHANNELS
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-phosphor">
                  <span className="h-2 w-2 rounded-full led-green" />
                  RECRUITER_PRIORITY
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ivory-muted">
                Open to Full-Stack Developer internships, Applied AI / Agentic Systems roles,
                and high-velocity hackathon or engineering collaborations.
              </p>

              <div className="mt-6 space-y-3">
                {/* Email */}
                <div className="flex items-center justify-between gap-2 border border-steel-dark/70 bg-charcoal-deep p-3 transition-colors hover:border-racing/50">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-racing" />
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] text-steel">EMAIL</p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="block truncate font-mono text-xs text-ivory hover:text-racing-bright"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', PROFILE.email)}
                    className="shrink-0 border border-steel-dark bg-graphite p-1.5 text-steel hover:border-racing hover:text-ivory"
                    aria-label="Copy email address"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-3.5 w-3.5 text-phosphor" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-between gap-2 border border-steel-dark/70 bg-charcoal-deep p-3 transition-colors hover:border-racing/50">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-racing" />
                    <div>
                      <p className="font-mono text-[10px] text-steel">PHONE</p>
                      <a
                        href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                        className="font-mono text-xs text-ivory hover:text-racing-bright"
                      >
                        {PROFILE.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', PROFILE.phone)}
                    className="shrink-0 border border-steel-dark bg-graphite p-1.5 text-steel hover:border-racing hover:text-ivory"
                    aria-label="Copy phone number"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-3.5 w-3.5 text-phosphor" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 border border-steel-dark/70 bg-charcoal-deep p-3">
                  <MapPin className="h-4 w-4 shrink-0 text-racing" />
                  <div>
                    <p className="font-mono text-[10px] text-steel">BASE_STATION</p>
                    <p className="font-mono text-xs text-ivory">
                      {PROFILE.location} — {PROFILE.college}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Socials & Resume Row */}
            <div className="relative z-10 mt-6 grid grid-cols-3 gap-2 border-t border-steel-dark/50 pt-4">
              <motion.a
                whileHover={{ y: -1 }}
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 border border-steel-dark bg-charcoal-deep py-2.5 font-mono text-xs text-ivory-muted transition-colors hover:border-racing hover:text-ivory"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GITHUB</span>
              </motion.a>
              <motion.a
                whileHover={{ y: -1 }}
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 border border-steel-dark bg-charcoal-deep py-2.5 font-mono text-xs text-ivory-muted transition-colors hover:border-racing hover:text-ivory"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LINKEDIN</span>
              </motion.a>
              <motion.a
                whileHover={{ y: -1 }}
                href={PROFILE.resumeUrl}
                download="Sampreeth_Racharla_Resume.pdf"
                className="flex items-center justify-center gap-1.5 bg-racing py-2.5 font-mono text-xs font-bold text-charcoal transition-colors hover:bg-racing-bright"
              >
                <Download className="h-3.5 w-3.5" />
                <span>RESUME</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Right Form Panel with Segmented VU Transmission Meter */}
          <motion.form
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: HARDWARE_EASE }}
            onSubmit={handleSubmit}
            className="industrial-panel p-6 lg:col-span-7 chamfer-card"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-steel-dark/60 pb-3">
              <span className="font-mono text-xs font-bold text-ivory">
                TRANSMISSION_TERMINAL // CONTACT_MESSAGES
              </span>
              <span className="font-mono text-[10px] text-steel">
                {submitting ? 'UPLINKING...' : 'SUPABASE + EXPRESS'}
              </span>
            </div>

            <SegmentedVUMeter
              label="TX_BUFFER // SIGNAL"
              active={submitting || Boolean(form.message.trim())}
              segments={18}
              className="mb-4"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[11px] tracking-wider text-steel"
                >
                  SENDER_NAME *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  minLength={2}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Alex Mercer / Hiring Lead"
                  className="w-full border border-steel-dark bg-charcoal-deep px-3.5 py-2.5 text-sm text-ivory placeholder-steel/50 transition-colors focus:border-racing focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[11px] tracking-wider text-steel"
                >
                  RETURN_EMAIL *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="recruiter@company.com"
                  className="w-full border border-steel-dark bg-charcoal-deep px-3.5 py-2.5 text-sm text-ivory placeholder-steel/50 transition-colors focus:border-racing focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono text-[11px] tracking-wider text-steel"
              >
                SUBJECT_LINE
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Full-Stack / Applied AI Engineering Opportunity"
                className="w-full border border-steel-dark bg-charcoal-deep px-3.5 py-2.5 text-sm text-ivory placeholder-steel/50 transition-colors focus:border-racing focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[11px] tracking-wider text-steel"
              >
                PAYLOAD_MESSAGE *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                minLength={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Share role details, interview timeline, or project inquiry..."
                className="w-full resize-y border border-steel-dark bg-charcoal-deep px-3.5 py-2.5 text-sm text-ivory placeholder-steel/50 transition-colors focus:border-racing focus:outline-none"
              />
            </div>

            <AnimatePresence>
              {status.type !== 'idle' && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: HARDWARE_EASE }}
                  role="status"
                  className={`mt-4 flex items-center gap-2 border p-3 font-mono text-xs ${
                    status.type === 'success'
                      ? 'border-phosphor/50 bg-phosphor/10 text-phosphor'
                      : 'border-racing bg-racing/10 text-racing-bright'
                  }`}
                >
                  {status.type === 'success' && (
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                  )}
                  <span>
                    {status.type === 'success'
                      ? `TRANSMISSION_LOGGED // ${status.text}`
                      : status.text}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                  form.subject || 'Portfolio Inquiry'
                )}`}
                className="font-mono text-xs text-steel underline-offset-4 hover:text-ivory hover:underline"
              >
                Or open default email client →
              </a>

              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-racing px-6 py-3 font-mono text-xs font-bold tracking-wider text-charcoal transition-all hover:bg-racing-bright hover:shadow-orange-glow disabled:cursor-not-allowed disabled:opacity-60 chamfer-sm"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{submitting ? 'TRANSMITTING...' : 'SEND TRANSMISSION'}</span>
              </motion.button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
