import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Mail, MapPin, ShieldAlert } from 'lucide-react';
import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { portfolioContent } from '../data/content';

const HeroScene3D = lazy(() => import('./HeroScene3D'));

interface HeroProps {
  reducedMotion: boolean;
  isLowPower: boolean;
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function StaticCyberFallback() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute top-1/4 right-[8%] h-72 w-72 rounded-full bg-blue-600/20 blur-[110px]" />
      <div className="absolute bottom-1/4 right-[20%] h-64 w-64 rounded-full bg-violet-600/20 blur-[110px]" />
      <div className="absolute top-1/3 left-[10%] h-56 w-56 rounded-full bg-teal-500/10 blur-[100px]" />
    </div>
  );
}

export function Hero({ reducedMotion, isLowPower }: HeroProps) {
  const roles = portfolioContent.profile.roles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(roles[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setTypedText(roles[0]);
      return;
    }

    const currentRole = roles[roleIndex];
    let timeout: number;

    if (!deleting && typedText.length < currentRole.length) {
      timeout = window.setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      }, 65);
    } else if (!deleting && typedText.length === currentRole.length) {
      timeout = window.setTimeout(() => setDeleting(true), 1700);
    } else if (deleting && typedText.length > 0) {
      timeout = window.setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      }, 38);
    } else {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => window.clearTimeout(timeout);
  }, [typedText, deleting, roleIndex, roles, reducedMotion]);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      {/* Background Cyber Grid + Radial Glow */}
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(59,130,246,0.16),transparent_45%),radial-gradient(circle_at_25%_75%,rgba(139,92,246,0.12),transparent_45%)]"
        aria-hidden="true"
      />

      {/* Lazy-Loaded 3D Risk Graph Scene */}
      <div className="pointer-events-auto absolute inset-0 z-0 opacity-45 md:opacity-90" aria-hidden="true">
        {reducedMotion ? (
          <StaticCyberFallback />
        ) : (
          <CanvasErrorBoundary fallback={<StaticCyberFallback />}>
            <Suspense fallback={<StaticCyberFallback />}>
              <HeroScene3D isLowPower={isLowPower} />
            </Suspense>
          </CanvasErrorBoundary>
        )}
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <div className="mb-6 inline-flex flex-wrap items-center gap-3 rounded-full border border-blue-500/30 bg-slate-900/75 px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md">
            <span className="inline-flex items-center gap-1.5 text-teal-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-teal-400" />
              Risk &amp; Compliance Systems
            </span>
            <span className="text-slate-600">|</span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-blue-400" />
              {portfolioContent.profile.location}
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {portfolioContent.profile.name}
          </h1>

          <div className="mt-4 flex min-h-[2.5rem] items-center gap-2 font-display text-xl font-semibold sm:text-2xl lg:text-3xl">
            <ShieldAlert className="h-6 w-6 shrink-0 text-blue-400" aria-hidden="true" />
            <span className="text-gradient">{typedText}</span>
            {!reducedMotion && (
              <span
                className="inline-block h-7 w-[2px] animate-pulse bg-teal-400"
                aria-hidden="true"
              />
            )}
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {portfolioContent.profile.tagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_-6px_rgba(59,130,246,0.65)] transition hover:scale-[1.02] hover:shadow-[0_0_38px_-4px_rgba(139,92,246,0.8)]"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={portfolioContent.profile.resumeUrl}
              download={portfolioContent.profile.resumeFileName}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/75 px-5 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:border-blue-400/60 hover:bg-slate-800/80"
            >
              <Download className="h-4 w-4 text-blue-400" />
              Download Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-teal-500/35 bg-teal-500/10 px-5 py-3.5 text-sm font-semibold text-teal-300 backdrop-blur-md transition hover:border-teal-400 hover:bg-teal-500/20"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
