import { motion } from 'framer-motion';
import { CheckCircle2, Mail, Phone, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { portfolioContent } from '../data/content';
import { SectionHeading } from './SectionHeading';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export function Contact({ reducedMotion }: { reducedMotion: boolean }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const endpoint = portfolioContent.contact.formspreeEndpoint.trim();

    if (endpoint) {
      setStatus('sending');
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, message }),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatus('sent');
        setName('');
        setEmail('');
        setMessage('');
      } catch {
        setStatus('error');
      }
      return;
    }

    // Default: open pre-filled mailto link
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${portfolioContent.contact.email}?subject=${subject}&body=${body}`;
    setStatus('sent');
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Connect"
          subtitle="Open to Risk Analyst, Fraud Analyst, Data Analyst, and Business Analyst opportunities."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Details */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="min-w-0 space-y-4 lg:col-span-5"
          >
            <a
              href={`mailto:${portfolioContent.contact.email}`}
              className="glass-card glass-card-hover flex items-center gap-4 rounded-2xl p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/35 bg-blue-500/10 text-blue-400">
                <Mail className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-xs text-slate-400 uppercase">Email</p>
                <p className="truncate text-sm font-semibold text-white">
                  {portfolioContent.contact.email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${portfolioContent.contact.phone.replace(/\s+/g, '')}`}
              className="glass-card glass-card-hover flex items-center gap-4 rounded-2xl p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-teal-500/35 bg-teal-500/10 text-teal-400">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-xs text-slate-400 uppercase">Phone</p>
                <p className="text-sm font-semibold text-white">
                  {portfolioContent.contact.phone}
                </p>
              </div>
            </a>

            <a
              href={portfolioContent.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover flex items-center gap-4 rounded-2xl p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/35 bg-blue-500/10 text-blue-400">
                <LinkedinIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-xs text-slate-400 uppercase">LinkedIn</p>
                <p className="truncate text-sm font-semibold text-white">
                  linkedin.com/in/mohit-kumar-8b632220b
                </p>
              </div>
            </a>

            <a
              href={portfolioContent.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover flex items-center gap-4 rounded-2xl p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/35 bg-violet-500/10 text-violet-400">
                <GithubIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-xs text-slate-400 uppercase">GitHub</p>
                <p className="truncate text-sm font-semibold text-white">github.com/mohitkr04</p>
              </div>
            </a>
          </motion.div>

          {/* Simple Contact Form (mailto or Formspree) */}
          <motion.form
            onSubmit={handleSubmit}
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-card min-w-0 space-y-5 rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-xs font-medium text-slate-300">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Recruiter / Hiring Manager"
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-xs font-medium text-slate-300">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-2 block text-xs font-medium text-slate-300">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details about the role, team, or analytics challenge..."
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(59,130,246,0.7)] transition hover:scale-[1.02] disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'sent' && (
                <p className="flex items-center gap-1.5 text-xs font-medium text-teal-400">
                  <CheckCircle2 className="h-4 w-4" />
                  {portfolioContent.contact.formspreeEndpoint
                    ? 'Message sent successfully!'
                    : 'Opened your email client with the draft.'}
                </p>
              )}
              {status === 'error' && (
                <p className="text-xs font-medium text-rose-400">
                  Submission failed — please email {portfolioContent.contact.email} directly.
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
