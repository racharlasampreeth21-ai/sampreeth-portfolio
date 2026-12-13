import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="relative border-t border-steel-dark/70 bg-charcoal-deep py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-ivory">
            {PROFILE.systemTag} // {PROFILE.name.toUpperCase()}
          </p>
          <p className="mt-1 font-mono text-[11px] text-steel">
            Credited on academic &amp; hackathon records as R. Sampreeth / Racharla Sampreeth · {PROFILE.location}
          </p>
          <p className="mt-1.5 font-mono text-[10px] tracking-widest text-steel/45 transition-colors hover:text-racing-bright">
            DIAGNOSTIC_CMD: Type `SYS` in SampreethAI · Hover hardware panels for X-Ray CAD lens
          </p>
        </div>

        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] text-steel">
            <span className="h-2 w-2 rounded-full led-green" />
            ALL SYSTEMS NOMINAL
          </span>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 border border-steel-dark bg-graphite px-3 py-1.5 font-mono text-[11px] text-ivory-muted transition-colors hover:border-racing hover:text-ivory"
          >
            <ArrowUp className="h-3.5 w-3.5 text-racing" />
            <span>TOP</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
