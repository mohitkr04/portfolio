import { ArrowUp, Mail } from 'lucide-react';
import { portfolioContent } from '../data/content';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#050816]/90 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} {portfolioContent.profile.name}. Built with React, Three.js,
          GSAP &amp; Framer Motion.
        </p>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${portfolioContent.contact.email}`}
            aria-label="Email Mohit Kumar"
            className="rounded-lg border border-slate-800 p-2 text-slate-400 transition hover:border-blue-500/40 hover:text-blue-300"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={portfolioContent.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mohit Kumar LinkedIn"
            className="rounded-lg border border-slate-800 p-2 text-slate-400 transition hover:border-blue-500/40 hover:text-blue-300"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href={portfolioContent.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mohit Kumar GitHub"
            className="rounded-lg border border-slate-800 p-2 text-slate-400 transition hover:border-blue-500/40 hover:text-blue-300"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-1 rounded-lg border border-slate-800 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-teal-500/40 hover:text-teal-300"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
