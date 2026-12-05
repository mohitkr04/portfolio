import { motion } from 'framer-motion';
import { Bot, Database, LineChart, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { portfolioContent, type SkillGroup } from '../data/content';
import { SectionHeading } from './SectionHeading';

const GROUP_ICONS: Record<string, typeof ShieldCheck> = {
  'risk-compliance': ShieldCheck,
  'data-analytics': LineChart,
  'databases-tools': Database,
  'ai-automation': Bot,
};

const ACCENT_STYLES: Record<
  SkillGroup['accent'],
  { pill: string; badge: string; glow: string }
> = {
  blue: {
    pill: 'border-blue-500/35 bg-blue-500/10 text-blue-200 hover:border-blue-400 hover:bg-blue-500/20',
    badge: 'text-blue-400 bg-blue-500/15 border-blue-500/30',
    glow: 'hover:shadow-[0_0_25px_-6px_rgba(59,130,246,0.5)]',
  },
  violet: {
    pill: 'border-violet-500/35 bg-violet-500/10 text-violet-200 hover:border-violet-400 hover:bg-violet-500/20',
    badge: 'text-violet-400 bg-violet-500/15 border-violet-500/30',
    glow: 'hover:shadow-[0_0_25px_-6px_rgba(139,92,246,0.5)]',
  },
  teal: {
    pill: 'border-teal-500/35 bg-teal-500/10 text-teal-200 hover:border-teal-400 hover:bg-teal-500/20',
    badge: 'text-teal-400 bg-teal-500/15 border-teal-500/30',
    glow: 'hover:shadow-[0_0_25px_-6px_rgba(20,184,166,0.5)]',
  },
  cyan: {
    pill: 'border-sky-500/35 bg-sky-500/10 text-sky-200 hover:border-sky-400 hover:bg-sky-500/20',
    badge: 'text-sky-400 bg-sky-500/15 border-sky-500/30',
    glow: 'hover:shadow-[0_0_25px_-6px_rgba(56,189,248,0.5)]',
  },
};

export function Skills({ reducedMotion }: { reducedMotion: boolean }) {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');

  const visibleGroups =
    selectedGroup === 'all'
      ? portfolioContent.skillGroups
      : portfolioContent.skillGroups.filter((g) => g.id === selectedGroup);

  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="Interactive Skill Matrix"
          subtitle="Filter by domain or explore the complete stack powering risk investigations, data pipelines, and AI workflows."
        />

        {/* Interactive Filter Bar */}
        <div className="mb-8 flex flex-wrap gap-2.5" role="tablist" aria-label="Skill categories">
          <button
            type="button"
            role="tab"
            aria-selected={selectedGroup === 'all'}
            onClick={() => setSelectedGroup('all')}
            className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
              selectedGroup === 'all'
                ? 'border-blue-400 bg-blue-500/20 text-white shadow-[0_0_20px_-6px_rgba(59,130,246,0.7)]'
                : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            All Domains
          </button>

          {portfolioContent.skillGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={selectedGroup === group.id}
              onClick={() => setSelectedGroup(group.id)}
              className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
                selectedGroup === group.id
                  ? 'border-blue-400 bg-blue-500/20 text-white shadow-[0_0_20px_-6px_rgba(59,130,246,0.7)]'
                  : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              {group.title}
            </button>
          ))}
        </div>

        {/* Grouped Animated Skill Cloud Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {visibleGroups.map((group, groupIdx) => {
            const Icon = GROUP_ICONS[group.id] ?? ShieldCheck;
            const style = ACCENT_STYLES[group.accent];

            return (
              <motion.div
                key={group.id}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: groupIdx * 0.06 }}
                className="glass-card glass-card-hover rounded-2xl p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border ${style.badge}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{group.title}</h3>
                    <p className="text-xs text-slate-400">{group.description}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {group.skills.map((skill, idx) => (
                    <motion.span
                      key={skill}
                      whileHover={reducedMotion ? undefined : { y: -3, scale: 1.04 }}
                      animate={
                        reducedMotion
                          ? undefined
                          : {
                              y: [0, idx % 2 === 0 ? -2.5 : 2.5, 0],
                            }
                      }
                      transition={
                        reducedMotion
                          ? undefined
                          : {
                              y: {
                                duration: 3.4 + (idx % 4) * 0.5,
                                repeat: Infinity,
                                ease: 'easeInOut',
                                delay: idx * 0.15,
                              },
                            }
                      }
                      className={`cursor-default rounded-xl border px-3 py-1.5 text-xs font-medium transition ${style.pill} ${style.glow}`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
