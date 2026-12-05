import { motion, useInView } from 'framer-motion';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { portfolioContent, type MetricItem } from '../data/content';
import { TiltCard } from './TiltCard';

function useAnimatedNumber(target: number, active: boolean, reducedMotion: boolean) {
  const [value, setValue] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (reducedMotion) {
      setValue(target);
      return;
    }
    if (!active) return;

    let rafId = 0;
    const duration = 1250;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, active, reducedMotion]);

  return value;
}

function MetricCard({
  metric,
  index,
  reducedMotion,
  disableTilt,
}: {
  metric: MetricItem;
  index: number;
  reducedMotion: boolean;
  disableTilt: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  const animatedBefore = useAnimatedNumber(metric.beforeValue ?? 0, inView, reducedMotion);
  const animatedTarget = useAnimatedNumber(metric.targetValue, inView, reducedMotion);
  const animatedRangeEnd = useAnimatedNumber(metric.rangeEndValue ?? 0, inView, reducedMotion);

  const accentMap = {
    blue: 'text-blue-400 border-blue-500/30 bg-blue-500/10',
    violet: 'text-violet-400 border-violet-500/30 bg-violet-500/10',
    teal: 'text-teal-400 border-teal-500/30 bg-teal-500/10',
  };

  return (
    <motion.div
      ref={ref}
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="group h-full"
    >
      <TiltCard disabled={disableTilt} className="flex h-full flex-col justify-between p-6">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <span
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium uppercase ${accentMap[metric.accent]}`}
            >
              <TrendingUp className="h-3 w-3" />
              Impact
            </span>
          </div>

          <div className="flex flex-wrap items-baseline gap-2 font-display text-2xl font-bold text-white sm:text-3xl">
            {metric.beforeValue !== undefined && (
              <>
                <span className="text-slate-400 line-through decoration-rose-400/70 decoration-2">
                  {metric.beforePrefix ?? ''}
                  {animatedBefore.toLocaleString()}
                  {metric.beforeSuffix ?? ''}
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-teal-400" aria-hidden="true" />
              </>
            )}
            <span className="text-gradient">
              {metric.targetPrefix ?? ''}
              {animatedTarget.toLocaleString()}
              {metric.rangeEndValue !== undefined ? `–${animatedRangeEnd.toLocaleString()}` : ''}
              {metric.targetSuffix ?? ''}
            </span>
          </div>

          <h3 className="mt-2 font-display text-base font-semibold text-slate-100">
            {metric.label}
          </h3>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-400">{metric.description}</p>
      </TiltCard>
    </motion.div>
  );
}

export function ImpactMetrics({
  reducedMotion,
  disableTilt,
}: {
  reducedMotion: boolean;
  disableTilt: boolean;
}) {
  return (
    <section id="impact" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-500/25 bg-teal-500/10 px-3 py-1 font-mono text-xs font-medium tracking-wider text-teal-300 uppercase">
              Measurable Outcomes
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Operational Risk Impact
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Real operational throughput improvements achieved through AI-assisted risk scoring,
            MongoDB rules, and automated settlement checks.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioContent.metrics.map((metric, index) => (
            <MetricCard
              key={metric.id}
              metric={metric}
              index={index}
              reducedMotion={reducedMotion}
              disableTilt={disableTilt}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
