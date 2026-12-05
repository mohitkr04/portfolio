import { motion } from 'framer-motion';
import { Award, ExternalLink, Medal, Trophy } from 'lucide-react';
import { portfolioContent, type CertificationItem } from '../data/content';
import { SectionHeading } from './SectionHeading';

const CERT_ICON: Record<CertificationItem['type'], typeof Award> = {
  simulation: Award,
  competition: Trophy,
  recognition: Medal,
};

export function Certifications({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section id="certifications" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials & Recognition"
          title="Certifications & Achievements"
          subtitle="Industry simulations, competitive programming, and leadership recognition."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {portfolioContent.certifications.map((cert, idx) => {
            const Icon = CERT_ICON[cert.type];
            return (
              <motion.div
                key={cert.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      {cert.issuer}
                      {cert.date ? ` • ${cert.date}` : ''}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-white">{cert.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{cert.description}</p>
                </div>

                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 transition hover:text-blue-300"
                  >
                    View Repository
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
