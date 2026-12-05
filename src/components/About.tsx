import { motion } from 'framer-motion';
import { Briefcase, Sparkles } from 'lucide-react';
import { portfolioContent } from '../data/content';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title={portfolioContent.about.heading}
          subtitle="Combining hands-on risk & fraud investigations with production Python, MongoDB, and LLM automation."
        />

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="glass-card group relative mx-auto max-w-sm overflow-hidden rounded-3xl p-3">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={portfolioContent.profile.portraitUrl}
                  alt={portfolioContent.profile.portraitAlt}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="aspect-square w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050816]/85 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-xl border border-slate-700/70 bg-slate-900/80 px-3.5 py-2.5 backdrop-blur-md">
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {portfolioContent.profile.name}
                    </p>
                    <p className="text-xs text-blue-300">SuperProfile (Cosmofeed)</p>
                  </div>
                  <span className="rounded-full bg-teal-500/15 px-2.5 py-1 font-mono text-[11px] font-medium text-teal-300">
                    2+ Yrs Exp
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio & Role Alignment */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="min-w-0 space-y-5 lg:col-span-7"
          >
            <div className="glass-card space-y-4 rounded-3xl p-6 sm:p-8">
              {portfolioContent.about.paragraphs.map((text, idx) => (
                <p key={idx} className="text-base leading-relaxed text-slate-300">
                  {text}
                </p>
              ))}

              <div className="grid gap-4 border-t border-slate-800/80 pt-5 sm:grid-cols-2">
                <div>
                  <p className="mb-2.5 flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-blue-300 uppercase">
                    <Briefcase className="h-3.5 w-3.5" />
                    Open To Roles
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {portfolioContent.about.targetRoles.map((role) => (
                      <span
                        key={role}
                        className="rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 text-xs font-medium text-blue-200"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2.5 flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-violet-300 uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    Target Domains
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {portfolioContent.about.targetIndustries.map((industry) => (
                      <span
                        key={industry}
                        className="rounded-lg border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-200"
                      >
                        {industry}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
