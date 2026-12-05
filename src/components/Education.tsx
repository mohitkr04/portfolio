import { motion } from 'framer-motion';
import { GraduationCap, Languages } from 'lucide-react';
import { portfolioContent } from '../data/content';
import { SectionHeading } from './SectionHeading';

export function Education({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section id="education" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Foundation"
          title="Education & Languages"
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-8">
            {portfolioContent.education.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="glass-card glass-card-hover flex flex-col justify-between gap-3 rounded-2xl p-5 sm:flex-row sm:items-center sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-400">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-white sm:text-lg">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-slate-300">{edu.institution}</p>
                    <p className="mt-1 font-mono text-xs text-slate-400">{edu.period}</p>
                  </div>
                </div>

                <span className="self-start rounded-xl border border-teal-500/30 bg-teal-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-teal-300 sm:self-center">
                  {edu.score}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="glass-card min-w-0 rounded-2xl p-6 lg:col-span-4"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-teal-500/30 bg-teal-500/10 text-teal-400">
                <Languages className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg font-bold text-white">Languages</h3>
            </div>

            <div className="space-y-3">
              {portfolioContent.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-3.5"
                >
                  <p className="font-display text-sm font-semibold text-white">{lang.name}</p>
                  <p className="mt-0.5 font-mono text-xs text-slate-400">{lang.proficiency}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
