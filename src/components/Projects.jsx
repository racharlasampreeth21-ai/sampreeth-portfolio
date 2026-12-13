import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Clock,
  ExternalLink,
  FolderGit2,
  Github,
  Sparkles,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import {
  FlipDigit,
  HARDWARE_EASE,
  HardwarePanelIn,
  TapeReelsPair,
} from './HardwareMotion';
import SchematicLens from './SchematicLens';

function CassetteCartridgeCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const ejected = hovered || pinned;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.36,
        delay: index * 0.05,
        ease: HARDWARE_EASE,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="industrial-panel group relative flex flex-col justify-between overflow-hidden p-5 transition-colors hover:border-racing/80 chamfer-card"
    >
      {/* X-Ray CAD / PCB Schematic Lens */}
      <SchematicLens tag={project.id} coords={`${project.slug.toUpperCase()} // PCB`} />

      {/* 4 Corner Industrial Rivets */}
      <span aria-hidden="true" className="hardware-rivet pointer-events-none absolute left-2.5 top-2.5 z-20" />
      <span aria-hidden="true" className="hardware-rivet pointer-events-none absolute right-2.5 top-2.5 z-20" />
      <span aria-hidden="true" className="hardware-rivet pointer-events-none absolute bottom-2.5 left-2.5 z-20" />
      <span aria-hidden="true" className="hardware-rivet pointer-events-none absolute bottom-2.5 right-2.5 z-20" />

      {/* Sliding Cartridge Faceplate */}
      <motion.div
        animate={{ y: ejected ? -4 : 0 }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        className="relative z-10 pt-2"
      >
        {/* Top Cartridge Latch Strip + Twin Scroll-Driven Tape Reels */}
        <div className="flex items-center justify-between gap-2 border-b border-steel-dark/70 pb-3">
          <div className="flex items-center gap-2">
            <FlipDigit
              value={project.slotIndex}
              pad={2}
              className="font-mono text-xs font-bold text-racing-bright"
            />
            <span className="font-mono text-xs font-bold text-ivory">
              {project.id}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <TapeReelsPair spinningBoost={ejected} />

            {/* Physical Racing-Orange Latch Button (tap/focus accessible) */}
            <button
              type="button"
              onClick={() => setPinned((p) => !p)}
              aria-expanded={ejected}
              aria-label={`Toggle cassette latch for ${project.title}`}
              className="flex items-center gap-1.5 border border-steel-dark bg-charcoal-deep px-2 py-1 font-mono text-[9px] tracking-wider transition-colors hover:border-racing"
            >
              <motion.span
                animate={{
                  scaleY: ejected ? 0.55 : 1,
                  backgroundColor: ejected ? '#ff6b1a' : '#ff5500',
                }}
                transition={{ duration: 0.16 }}
                className="inline-block h-2.5 w-2 rounded-[1px] bg-racing shadow-[0_0_6px_rgba(255,85,0,0.65)]"
              />
              <span className={ejected ? 'text-racing-bright' : 'text-steel'}>
                {ejected ? 'EJECTED' : 'LATCH'}
              </span>
            </button>
          </div>
        </div>

        {/* Category + Flagship Stamp */}
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-steel">
            {project.category}
          </span>
          {project.flagship && (
            <span className="inline-flex shrink-0 items-center gap-1 border border-racing/45 bg-racing/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-racing-bright">
              <Sparkles className="h-2.5 w-2.5" />
              FLAGSHIP
            </span>
          )}
        </div>

        {/* Cartridge Title */}
        <div className="mt-2.5 flex items-start justify-between gap-3">
          <h3 className="font-heading text-2xl font-bold text-ivory transition-colors group-hover:text-racing-bright">
            {project.title}
          </h3>
          <FolderGit2 className="mt-1 h-5 w-5 shrink-0 text-steel-dark transition-colors group-hover:text-racing" />
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-ivory-muted">
          {project.summary}
        </p>

        {/* Stack Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="border border-steel-dark/70 bg-charcoal-deep px-2 py-0.5 font-mono text-[10px] text-steel"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Revealed Cartridge Tray: Hidden Architecture Specs + Spring-Loaded Launch Trigger */}
      <div className="relative z-10 mt-4">
        <AnimatePresence initial={false}>
          {ejected && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: HARDWARE_EASE }}
              className="overflow-hidden"
            >
              <div className="mb-3 space-y-2 border border-racing/45 bg-charcoal-deep/95 p-3">
                <div className="flex items-center justify-between font-mono text-[9px] tracking-widest text-racing-bright">
                  <span>TAPE_MEMO // EXPOSED_BAY</span>
                  <span>ARCH_SPEC</span>
                </div>
                <p className="font-mono text-[11px] leading-relaxed text-ivory-muted">
                  {project.tapeMemo}
                </p>
                <ul className="space-y-1 border-l-2 border-racing/50 pl-2.5 text-[11px] text-steel">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Spring-Loaded Launch Trigger Footer */}
        <div className="flex items-center justify-between gap-2 border-t border-steel-dark/50 pt-3.5 pb-1">
          {project.liveUrl ? (
            <motion.a
              animate={{
                scale: ejected ? 1.03 : 1,
                y: ejected ? -1 : 0,
              }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-racing px-3.5 py-2 font-mono text-xs font-bold text-charcoal transition-shadow hover:bg-racing-bright hover:shadow-orange-glow chamfer-sm"
            >
              <span>{ejected ? 'LAUNCH_DECK' : 'LIVE_DEPLOY'}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </motion.a>
          ) : (
            <span className="inline-flex items-center gap-1.5 border border-amber-telemetry/40 bg-amber-telemetry/10 px-3 py-2 font-mono text-[11px] font-semibold text-amber-telemetry">
              <Clock className="h-3.5 w-3.5" />
              <span>LINK COMING SOON</span>
            </span>
          )}

          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 border border-steel-dark bg-charcoal-deep px-3 py-2 font-mono text-xs text-ivory-muted transition-colors hover:border-ivory/60 hover:text-ivory chamfer-sm"
          >
            <Github className="h-3.5 w-3.5" />
            <span>SOURCE</span>
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('ALL');

  const visibleProjects = useMemo(() => {
    if (filter === 'FLAGSHIP') {
      return PROJECTS.filter((p) => p.flagship);
    }
    return PROJECTS;
  }, [filter]);

  const flagshipCount = PROJECTS.filter((p) => p.flagship).length;

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-b border-steel-dark/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Cartridge Filter Switchgear */}
        <HardwarePanelIn className="mb-10 flex flex-col justify-between gap-5 border-b border-steel-dark/50 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-widest text-racing-bright">
              MODULE_02 // ANALOG DATA CARTRIDGES
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-ivory sm:text-4xl">
              Selected Engineering Decks
            </h2>
          </div>

          <div
            className="inline-flex border border-steel-dark bg-charcoal-panel p-1"
            role="group"
            aria-label="Filter projects"
          >
            {[
              { id: 'ALL', label: `ALL (${String(PROJECTS.length).padStart(2, '0')})` },
              {
                id: 'FLAGSHIP',
                label: `FLAGSHIP (${String(flagshipCount).padStart(2, '0')})`,
              },
            ].map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-4 py-2 font-mono text-xs font-semibold tracking-wider transition-colors ${
                    isActive
                      ? 'text-charcoal'
                      : 'text-steel hover:text-ivory'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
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

        {/* Project Cartridges Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <CassetteCartridgeCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
