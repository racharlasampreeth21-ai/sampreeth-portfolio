import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  Bot,
  Cpu,
  Download,
  Github,
  Linkedin,
  MapPin,
  Radio,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  CREDENTIALS,
  PROFILE,
  SKILL_TRACKS,
  TELEMETRY_METRICS,
} from '../data/portfolioData';
import {
  CRTOscilloscope,
  FlipDigit,
  HARDWARE_EASE,
  SegmentedVUMeter,
  TapeMemoLatch,
} from './HardwareMotion';
import SchematicLens from './SchematicLens';

const DECK_TABS = [
  { id: 'TELEMETRY', label: 'TELEMETRY', icon: Activity },
  { id: 'STACK_MATRIX', label: 'STACK_MATRIX', icon: Cpu },
  { id: 'TRACK_RECORD', label: 'TRACK_RECORD', icon: Trophy },
];

export default function Hero({ onOpenChat, aiActive = false }) {
  const prefersReduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState('TELEMETRY');
  const [avatarSrc, setAvatarSrc] = useState(PROFILE.avatarUrl);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [hudHovered, setHudHovered] = useState(false);
  const [degaussKey, setDegaussKey] = useState(0);
  const [degaussing, setDegaussing] = useState(false);
  const [cursorSpeed, setCursorSpeed] = useState(0);
  const lastPointerRef = useRef({ x: 0, y: 0, t: 0 });
  const decayTimerRef = useRef(null);
  const podiumWins = CREDENTIALS.filter((c) => c.tier === 'podium');

  // Subtle CRT degauss entrance pulse on initial mount
  useEffect(() => {
    if (prefersReduced) return undefined;
    const t1 = setTimeout(() => triggerDegauss(), 260);
    return () => clearTimeout(t1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const triggerDegauss = () => {
    if (prefersReduced) return;
    setDegaussKey((k) => k + 1);
    setDegaussing(true);
    setTimeout(() => setDegaussing(false), 720);
  };

  // Measure pointer velocity inside Hero to drive CRT oscilloscope ripple
  const handleHeroPointerMove = (e) => {
    if (prefersReduced) return;
    const now = performance.now();
    const prev = lastPointerRef.current;
    if (prev.t > 0) {
      const dt = Math.max(16, now - prev.t);
      const dist = Math.hypot(e.clientX - prev.x, e.clientY - prev.y);
      const speed = Math.min(45, (dist / dt) * 18);
      setCursorSpeed(speed);
    }
    lastPointerRef.current = { x: e.clientX, y: e.clientY, t: now };

    if (decayTimerRef.current) clearTimeout(decayTimerRef.current);
    decayTimerRef.current = setTimeout(() => setCursorSpeed(0), 220);
  };

  const handleAvatarError = () => {
    if (avatarSrc === PROFILE.avatarUrl && PROFILE.avatarFallbackUrl) {
      setAvatarSrc(PROFILE.avatarFallbackUrl);
    } else {
      setAvatarFailed(true);
    }
  };

  return (
    <section
      id="top"
      onPointerMove={handleHeroPointerMove}
      className="relative overflow-hidden border-b border-steel-dark/60 py-12 sm:py-16 lg:py-20"
    >
      {/* Subtle Ambient Phosphor Glow */}
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #ff5500 0%, transparent 70%)' }}
      />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Identity, CRT Degauss Title & Recruiter Pitch */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: HARDWARE_EASE }}
          className="lg:col-span-6"
        >
          {/* Hardware Terminal Bar with [DEGAUSS] Trigger */}
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <div className="inline-flex flex-wrap items-center gap-2.5 border border-steel-dark/80 bg-graphite/90 px-3 py-1.5 chamfer-sm">
              <span className="h-2 w-2 rounded-full led-green" />
              <span className="font-mono text-[11px] font-medium tracking-widest text-ivory-muted">
                {PROFILE.availability}
              </span>
              <span className="hidden text-steel-dark sm:inline">|</span>
              <span className="hidden items-center gap-1 font-mono text-[11px] text-steel sm:inline-flex">
                <MapPin className="h-3 w-3 text-racing" />
                {PROFILE.location.toUpperCase()}
              </span>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={triggerDegauss}
              className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[11px] font-bold tracking-wider transition-colors chamfer-sm ${
                degaussing
                  ? 'border-racing bg-racing text-charcoal'
                  : 'border-racing/60 bg-charcoal-panel text-racing-bright hover:bg-racing/15'
              }`}
              title="Trigger CRT magnetic degauss pulse"
            >
              <Zap className="h-3 w-3" />
              <span>[DEGAUSS]</span>
            </motion.button>
          </div>

          <h1
            key={degaussKey}
            className={`font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight text-ivory sm:text-5xl lg:text-6xl ${
              degaussing ? 'crt-degauss-active' : ''
            }`}
          >
            Sampreeth{' '}
            <span className="text-racing-bright">Racharla</span>
          </h1>

          <p className="mt-4 font-heading text-lg font-semibold tracking-wide text-ivory-muted sm:text-xl">
            {PROFILE.role}{' '}
            <span className="text-steel">//</span>{' '}
            <span className="text-racing-bright">{PROFILE.subRole}</span>
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-steel sm:text-lg">
            {PROFILE.bio}
          </p>

          {/* Tactical Action Switches */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <motion.a
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.16, ease: HARDWARE_EASE }}
              href="#projects"
              className="inline-flex items-center gap-2 bg-racing px-5 py-3 font-mono text-xs font-bold tracking-wider text-charcoal shadow-switch transition-all hover:bg-racing-bright hover:shadow-orange-glow chamfer-sm"
            >
              <span>INSPECT_DECKS</span>
              <ArrowUpRight className="h-4 w-4" />
            </motion.a>

            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.16, ease: HARDWARE_EASE }}
              onClick={() => onOpenChat()}
              className="inline-flex items-center gap-2 border border-racing/70 bg-graphite px-5 py-3 font-mono text-xs font-semibold tracking-wider text-ivory transition-all hover:bg-racing/15 chamfer-sm"
            >
              <Bot className="h-4 w-4 text-racing" />
              <span>ASK SAMPREETH_AI</span>
            </motion.button>

            <motion.a
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.16, ease: HARDWARE_EASE }}
              href={PROFILE.resumeUrl}
              download="Sampreeth_Racharla_Resume.pdf"
              className="inline-flex items-center gap-2 border border-steel-dark bg-charcoal-panel px-5 py-3 font-mono text-xs font-semibold tracking-wider text-ivory-muted transition-all hover:border-ivory/60 hover:text-ivory chamfer-sm"
            >
              <Download className="h-4 w-4 text-racing-bright" />
              <span>DOWNLOAD RESUME</span>
            </motion.a>
          </div>

          {/* Direct Social & Institutional Strip */}
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-steel-dark/50 pt-5 font-mono text-xs text-steel">
            <span>INSTITUTION: TKREC (B.Tech CSE)</span>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-ivory-muted transition-colors hover:text-racing-bright"
            >
              <Github className="h-3.5 w-3.5" />
              <span>racharlasampreeth21-ai</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-ivory-muted transition-colors hover:text-racing-bright"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>

          {/* Cassette Tape Memo */}
          <TapeMemoLatch
            label="TAPE_MEMO // HARDWARE_PROFILE (HOVER / TAP)"
            secret={PROFILE.hardwareMemo}
            className="mt-4 max-w-xl"
          />
        </motion.div>

        {/* Right Column: Cassette Futurism Telemetry Deck + X-Ray CAD Lens */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: HARDWARE_EASE }}
          onMouseEnter={() => setHudHovered(true)}
          onMouseLeave={() => setHudHovered(false)}
          className="lg:col-span-6"
        >
          <div className="industrial-panel relative overflow-hidden p-4 sm:p-5 chamfer-card">
            <SchematicLens tag="MK_IV_CORE" coords="UNIT_01 // BUS_A" />
            <div className="crt-scanlines absolute inset-0 z-10 opacity-30" />

            {/* Hardware Bezel Header */}
            <div className="relative z-20 flex items-center justify-between border-b border-steel-dark/70 pb-3">
              <div className="flex items-center gap-2">
                <Radio className="h-4 w-4 text-racing" />
                <span className="font-mono text-xs font-bold tracking-widest text-ivory">
                  {PROFILE.systemTag}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="hidden font-mono text-[10px] text-steel sm:inline">
                  HOVER FOR X-RAY CAD
                </span>
                <span className="font-mono text-[10px] text-phosphor">
                  REC_ACTIVE
                </span>
                <span className="h-2 w-2 animate-pulse rounded-full led-orange" />
              </div>
            </div>

            {/* Portrait Module + Live Oscilloscope & Segmented VU Rack */}
            <div className="relative z-20 mt-3 grid gap-3 sm:grid-cols-12">
              {/* Chamfered Portrait Frame */}
              <motion.div
                whileHover={{ scale: 1.015 }}
                transition={{ duration: 0.25, ease: HARDWARE_EASE }}
                className="group relative overflow-hidden border border-racing/50 bg-charcoal-deep sm:col-span-5 chamfer-sm"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  {!avatarFailed ? (
                    <img
                      src={avatarSrc}
                      alt="Sampreeth Racharla portrait"
                      onError={handleAvatarError}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-graphite to-charcoal-deep p-4 text-center">
                      <div className="flex h-16 w-16 items-center justify-center border-2 border-racing bg-charcoal font-display text-2xl font-extrabold text-ivory chamfer-sm">
                        SR
                      </div>
                      <span className="mt-3 font-mono text-[10px] tracking-widest text-racing-bright">
                        {PROFILE.unitCode} // 01
                      </span>
                      <span className="mt-1 font-mono text-[9px] text-steel">
                        HYDERABAD_NODE
                      </span>
                    </div>
                  )}

                  {/* Industrial Vignette & Corner Reticles */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-deep/90 via-transparent to-charcoal-deep/35" />
                  <span className="pointer-events-none absolute left-2 top-2 h-3 w-3 border-l-2 border-t-2 border-racing" />
                  <span className="pointer-events-none absolute right-2 top-2 h-3 w-3 border-r-2 border-t-2 border-racing" />

                  <div className="absolute inset-x-0 bottom-0 border-t border-racing/40 bg-charcoal-deep/85 px-2.5 py-2 backdrop-blur-sm">
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className="font-bold text-racing-bright">
                        {PROFILE.unitCode} // {PROFILE.shortName}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full led-green" />
                    </div>
                    <div className="mt-0.5 flex items-center justify-between font-mono text-[9px] text-ivory-muted">
                      <span>{PROFILE.nodeCode}</span>
                      <span>MODE: FULL-STACK + AI</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right Instrument Rack: CRT Oscilloscope + VU Meter + Mode Readout */}
              <div className="flex flex-col justify-between gap-2.5 sm:col-span-7">
                <CRTOscilloscope activity={cursorSpeed} aiActive={aiActive} />

                <SegmentedVUMeter
                  label="ANALOG_VU // SIGNAL_LVL"
                  active={hudHovered || aiActive || cursorSpeed > 6}
                  segments={14}
                />

                {/* Tactile Mode Switch Tabs */}
                <div
                  className="grid grid-cols-3 gap-1 border border-steel-dark/60 bg-charcoal-deep p-1"
                  role="tablist"
                  aria-label="Hardware Telemetry Modes"
                >
                  {DECK_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative flex items-center justify-center gap-1 px-1.5 py-2 font-mono text-[9px] font-semibold tracking-wider transition-colors sm:text-[10px] ${
                          isActive
                            ? 'text-charcoal'
                            : 'text-steel hover:text-ivory'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="hero-hud-tab"
                            transition={{
                              type: 'spring',
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 bg-racing"
                          />
                        )}
                        <Icon className="relative z-10 h-3 w-3 shrink-0" />
                        <span className="relative z-10 truncate">
                          {tab.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Deck Readout Screen */}
                <div className="min-h-[166px] flex-1 border border-steel-dark/70 bg-charcoal-deep/95 p-3">
                  <AnimatePresence mode="wait">
                    {activeTab === 'TELEMETRY' && (
                      <motion.div
                        key="TELEMETRY"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: HARDWARE_EASE }}
                        className="space-y-2.5"
                      >
                        <div className="grid grid-cols-2 gap-2">
                          {TELEMETRY_METRICS.map((m) => {
                            const isNumeric = /^\d+$/.test(m.value);
                            return (
                              <div
                                key={m.label}
                                className="border border-steel-dark/60 bg-graphite/70 p-2"
                              >
                                <div className="flex items-center justify-between font-mono text-[9px] text-steel">
                                  <span className="truncate">{m.label}</span>
                                  <span className="text-racing-bright">
                                    {m.unit}
                                  </span>
                                </div>
                                <div className="mt-1 flex items-baseline justify-between">
                                  <span className="font-heading text-lg font-bold text-ivory">
                                    {isNumeric ? (
                                      <FlipDigit value={m.value} pad={2} />
                                    ) : (
                                      m.value
                                    )}
                                  </span>
                                  <div className="h-1.5 w-10 overflow-hidden bg-charcoal">
                                    <div
                                      className="h-full bg-racing"
                                      style={{ width: `${m.meter}%` }}
                                    />
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}

                    {activeTab === 'STACK_MATRIX' && (
                      <motion.div
                        key="STACK_MATRIX"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: HARDWARE_EASE }}
                        className="space-y-2"
                      >
                        {SKILL_TRACKS.map((track) => (
                          <div
                            key={track.id}
                            className="border border-steel-dark/60 bg-graphite/60 p-2"
                          >
                            <div className="font-mono text-[9px] font-bold text-racing-bright">
                              {track.id} // {track.title.toUpperCase()}
                            </div>
                            <div className="mt-1.5 flex flex-wrap gap-1">
                              {track.skills.slice(0, 5).map((skill) => (
                                <span
                                  key={skill}
                                  className="border border-steel-dark/70 bg-charcoal px-1.5 py-0.5 font-mono text-[9px] text-ivory-muted"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </motion.div>
                    )}

                    {activeTab === 'TRACK_RECORD' && (
                      <motion.div
                        key="TRACK_RECORD"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: HARDWARE_EASE }}
                        className="space-y-1.5"
                      >
                        {podiumWins.map((win) => (
                          <div
                            key={win.id}
                            className="flex items-start justify-between gap-2 border border-steel-dark/60 bg-graphite/70 p-1.5"
                          >
                            <div className="min-w-0">
                              <p className="truncate font-heading text-[11px] font-semibold text-ivory">
                                {win.title}
                              </p>
                              <p className="font-mono text-[9px] text-steel">
                                {win.date}
                              </p>
                            </div>
                            <span className="shrink-0 border border-racing/40 bg-racing/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-racing-bright">
                              {win.badge}
                            </span>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Quick-Launch Deck Footer */}
            <div className="relative z-20 mt-3 grid grid-cols-2 gap-2">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  onOpenChat(
                    'Give me a quick 30-second recruiter summary of Sampreeth.'
                  )
                }
                className="flex items-center justify-center gap-1.5 border border-racing/60 bg-racing/10 px-3 py-2 font-mono text-[11px] font-semibold text-racing-bright transition-colors hover:bg-racing hover:text-charcoal"
              >
                <Bot className="h-3.5 w-3.5" />
                <span>ASK SAMPREETH_AI</span>
              </motion.button>
              <motion.a
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                href={PROFILE.resumeUrl}
                download="Sampreeth_Racharla_Resume.pdf"
                className="flex items-center justify-center gap-1.5 border border-steel-dark bg-graphite px-3 py-2 font-mono text-[11px] font-semibold text-ivory transition-colors hover:border-ivory/60"
              >
                <Download className="h-3.5 w-3.5 text-racing" />
                <span>DOWNLOAD RESUME</span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
