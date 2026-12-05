import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { portfolioContent } from '../data/content';
import { SectionHeading } from './SectionHeading';
import { LinkedinIcon } from './SocialIcons';

export function LinkedInPosts({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section id="posts" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Data Analysis Writing"
            title="Recent LinkedIn Insights"
            subtitle="Notes and breakdowns on SQL, MongoDB risk pipelines, Python EDA, and AI-assisted analytics."
          />
          <a
            href={portfolioContent.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-12 inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-blue-500/35 bg-blue-500/10 px-4 py-2.5 text-sm font-medium text-blue-300 transition hover:border-blue-400 hover:bg-blue-500/20 sm:self-end"
          >
            <LinkedinIcon className="h-4 w-4" />
            Follow on LinkedIn
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {portfolioContent.linkedinPosts.map((post, idx) => (
            <motion.a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="glass-card glass-card-hover group flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-lg border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 font-mono text-xs text-violet-300">
                    {post.topic}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                    <LinkedinIcon className="h-3.5 w-3.5 text-blue-400" />
                    {post.dateLabel}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-white transition group-hover:text-blue-300">
                  {post.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{post.excerpt}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-900/80 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-400 transition group-hover:translate-x-0.5">
                  Read Post
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
