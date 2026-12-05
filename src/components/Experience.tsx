import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { portfolioContent } from '../data/content';
import { SectionHeading } from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export function Experience({ reducedMotion }: { reducedMotion: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 75%',
              end: 'bottom 80%',
              scrub: 0.6,
            },
          }
        );
      }

      const cards = gsap.utils.toArray<HTMLElement>('.exp-card');
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Career Timeline"
          subtitle="Progression from telecom DBMS & AI engineering into high-velocity fintech risk & compliance."
        />

        <div ref={containerRef} className="relative pl-6 sm:pl-10">
          {/* Animated Timeline Spine */}
          <div
            className="absolute top-2 bottom-2 left-2.5 w-[2px] bg-slate-800 sm:left-4"
            aria-hidden="true"
          >
            <div
              ref={lineRef}
              className="h-full w-full bg-gradient-to-b from-blue-500 via-violet-500 to-teal-400"
            />
          </div>

          <div className="space-y-8">
            {portfolioContent.experience.map((item) => (
              <article
                key={item.id}
                className="exp-card glass-card glass-card-hover relative rounded-2xl p-6 sm:p-7"
              >
                {/* Timeline Dot */}
                <span
                  className={`absolute top-7 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[33px] ${
                    item.current
                      ? 'border-teal-300 bg-teal-400 shadow-[0_0_16px_rgba(20,184,166,0.8)]'
                      : 'border-blue-400 bg-[#050816]'
                  }`}
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-xl font-bold text-white">{item.role}</h3>
                      {item.current && (
                        <span className="rounded-full border border-teal-400/40 bg-teal-500/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-teal-300">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 flex items-center gap-2 text-sm font-medium text-blue-300">
                      <Briefcase className="h-4 w-4" />
                      {item.company}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 font-mono text-xs text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-violet-400" />
                    {item.period}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-300">
                  {item.highlights.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-slate-700/70 bg-slate-900/60 px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
