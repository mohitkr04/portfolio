import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2, Lock } from 'lucide-react';
import { portfolioContent } from '../data/content';
import { SectionHeading } from './SectionHeading';
import { TiltCard } from './TiltCard';

export function Projects({
  reducedMotion,
  disableTilt,
}: {
  reducedMotion: boolean;
  disableTilt: boolean;
}) {
  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Selected Work"
          title="Production Systems & Analytics Projects"
          subtitle="Automation agents, AI risk tooling, and analytical workflows built for speed, accuracy, and compliance."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {portfolioContent.projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={reducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group h-full"
            >
              <TiltCard disabled={disableTilt} className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 font-mono text-xs font-medium text-blue-300">
                      <FolderGit2 className="h-3.5 w-3.5" />
                      {project.badge}
                    </span>
                    <span className="font-mono text-xs text-slate-400">{project.context}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white transition group-hover:text-blue-300">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.summary}</p>

                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-400">
                    {project.highlights.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-slate-800/80 pt-4">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-slate-700/70 bg-slate-900/70 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition hover:text-blue-300"
                    >
                      View Source on GitHub
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : (
                    <p className="flex items-start gap-2 text-xs text-slate-400">
                      <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400" />
                      <span>{project.architectureNote}</span>
                    </p>
                  )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
