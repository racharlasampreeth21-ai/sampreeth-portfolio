import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Calendar, Medal, Rocket } from 'lucide-react';
import { CREDENTIALS } from '../data/portfolioData';
import {
  FlipDigit,
  HARDWARE_EASE,
  HardwarePanelIn,
  TapeMemoLatch,
} from './HardwareMotion';
import SchematicLens from './SchematicLens';

export default function Credentials() {
  const [filter, setFilter] = useState('ALL');

  const filtered = useMemo(() => {
    if (filter === 'PODIUM') {
      return CREDENTIALS.filter((c) => c.tier === 'podium');
    }
    if (filter === 'HACKATHONS') {
      return CREDENTIALS.filter((c) => c.tier !== 'podium');
    }
    return CREDENTIALS;
  }, [filter]);

  const podiumCount = CREDENTIALS.filter((c) => c.tier === 'podium').length;

  return (
    <section
      id="credentials"
      className="relative overflow-hidden border-b border-steel-dark/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Cassette Archive Filter Tabs */}
        <HardwarePanelIn className="mb-10 flex flex-col justify-between gap-5 border-b border-steel-dark/50 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-widest text-racing-bright">
              MODULE_03 // VERIFIED CERTIFICATES &amp; ARCHIVE REELS
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-ivory sm:text-4xl">
              Hackathons, Awards &amp; Milestones
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 border border-steel-dark bg-charcoal-panel p-1"
            role="group"
            aria-label="Filter credentials"
          >
            {[
              { id: 'ALL', label: `ALL (${CREDENTIALS.length})` },
              { id: 'PODIUM', label: `PODIUM WINS (${podiumCount})` },
              {
                id: 'HACKATHONS',
                label: `EVENTS & HACKS (${CREDENTIALS.length - podiumCount})`,
              },
            ].map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-3.5 py-2 font-mono text-xs font-semibold tracking-wider transition-colors ${
                    isActive
                      ? 'text-charcoal'
                      : 'text-steel hover:text-ivory'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="credentials-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-racing"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </HardwarePanelIn>

        {/* Credentials Grid */}
        <motion.div layout className="grid gap-4 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => {
              const isPodium = item.tier === 'podium';
              const Icon =
                item.tier === 'podium'
                  ? Medal
                  : item.tier === 'convention'
                    ? Rocket
                    : Award;
              const numericLog = item.id.replace(/\D/g, '') || String(idx + 1);

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.34,
                    delay: idx * 0.035,
                    ease: HARDWARE_EASE,
                  }}
                  whileHover={{ y: -2 }}
                  className={`industrial-panel group relative flex flex-col justify-between overflow-hidden p-5 transition-colors chamfer-sm ${
                    isPodium
                      ? 'border-racing/70 bg-graphite shadow-[0_0_24px_-14px_rgba(255,85,0,0.5)]'
                      : 'hover:border-steel'
                  }`}
                >
                  <SchematicLens tag={item.id} coords="VERIFIED_ARCHIVE" />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`relative flex h-8 w-8 shrink-0 items-center justify-center border ${
                            isPodium
                              ? 'border-racing bg-racing/15 text-racing-bright'
                              : 'border-steel-dark bg-charcoal-deep text-steel'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                          {isPodium && (
                            <span className="absolute -right-1 -top-1 h-2 w-2 animate-pulse rounded-full led-orange" />
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 font-mono text-[11px] text-steel">
                          <span>LOG</span>
                          <FlipDigit value={numericLog} pad={2} className="text-ivory" />
                        </div>
                      </div>

                      <span
                        className={`shrink-0 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider ${
                          isPodium
                            ? 'bg-racing text-charcoal'
                            : 'border border-steel-dark bg-charcoal-deep text-ivory-muted'
                        }`}
                      >
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-lg font-bold text-ivory">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-racing-bright/90">
                      {item.organizer}
                    </p>
                    <p className="mt-2 text-sm text-steel">{item.detail}</p>
                  </div>

                  <div className="relative z-10 mt-4 space-y-2.5">
                    {item.tapeMemo && (
                      <TapeMemoLatch
                        label="TAPE_MEMO // ARCHIVE_NOTE"
                        secret={item.tapeMemo}
                      />
                    )}
                    <div className="flex items-center justify-between border-t border-steel-dark/40 pt-3 font-mono text-[11px] text-steel">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-racing" />
                        {item.date}
                      </span>
                      <span className="flex items-center gap-1.5 text-[10px] tracking-widest text-steel-dark">
                        <span className="hardware-rivet" />
                        <span>VERIFIED_CREDENTIAL</span>
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
