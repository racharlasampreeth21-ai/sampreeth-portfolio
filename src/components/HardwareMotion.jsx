import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { ChevronDown, ChevronUp, Disc, Lock, Unlock } from 'lucide-react';

// Crisp mechanical detent curve for Cassette Futurism hardware switches
export const HARDWARE_EASE = [0.22, 1, 0.36, 1];

/**
 * Top Cassette Tape Transport Progress Bar driven by page scroll.
 */
export function TapeTransportBar({ activeDeck = '01 // OVERVIEW' }) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });
  const [tapeCounter, setTapeCounter] = useState('000');

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      const val = Math.round(latest * 999);
      setTapeCounter(String(val).padStart(3, '0'));
    });
  }, [scrollYProgress]);

  return (
    <div
      className="pointer-events-none fixed left-0 right-0 top-0 z-50"
      aria-hidden="true"
    >
      <div className="relative h-[3px] w-full bg-charcoal-deep/95">
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="h-full w-full bg-gradient-to-r from-ivory via-racing to-racing-bright shadow-[0_0_10px_rgba(255,85,0,0.75)]"
        />
        <span className="absolute left-[25%] top-0 h-[5px] w-px bg-steel-dark" />
        <span className="absolute left-[50%] top-0 h-[5px] w-px bg-steel-dark" />
        <span className="absolute left-[75%] top-0 h-[5px] w-px bg-steel-dark" />
      </div>

      <div className="mx-auto hidden max-w-7xl justify-end px-6 lg:flex">
        <div className="mt-1 inline-flex items-center gap-2 border border-steel-dark/70 bg-charcoal-deep/90 px-2.5 py-0.5 font-mono text-[9px] tracking-widest text-steel backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-racing" />
          <span>TAPE_{tapeCounter}</span>
          <span className="text-steel-dark">|</span>
          <span className="text-ivory-muted">{activeDeck}</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Hardware Chassis Panel Entrance Wrapper.
 */
export function HardwarePanelIn({
  children,
  delay = 0,
  className = '',
  y = 16,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.42, delay, ease: HARDWARE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Mechanical Split-Flap / Flip-Clock Digit Counter.
 * Flips smoothly with 3D perspective when entering view or hovered.
 */
export function FlipDigit({
  value,
  pad = 2,
  className = '',
  hoverFlip = true,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReduced = useReducedMotion();
  const [flipTick, setFlipTick] = useState(0);
  const formatted = /^\d+$/.test(String(value))
    ? String(value).padStart(pad, '0')
    : String(value);

  useEffect(() => {
    if (inView && !prefersReduced) {
      setFlipTick((t) => t + 1);
    }
  }, [inView, prefersReduced]);

  return (
    <span
      ref={ref}
      onMouseEnter={() => {
        if (hoverFlip && !prefersReduced) setFlipTick((t) => t + 1);
      }}
      className={`flip-perspective inline-flex items-center gap-0.5 tabular-nums ${className}`}
    >
      {formatted.split('').map((char, idx) => (
        <span
          key={`${idx}-${char}`}
          className="relative inline-flex min-w-[0.92em] items-center justify-center overflow-hidden border border-steel-dark/80 bg-charcoal-deep px-1 py-0.5 shadow-inner"
        >
          {/* Split-flap center hinge line */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-px bg-charcoal/90"
          />
          <motion.span
            key={`${flipTick}-${idx}`}
            initial={
              prefersReduced ? false : { rotateX: -85, opacity: 0.35, y: -4 }
            }
            animate={{ rotateX: 0, opacity: 1, y: 0 }}
            transition={{
              duration: 0.38,
              delay: idx * 0.06,
              ease: HARDWARE_EASE,
            }}
            style={{ transformOrigin: '50% 50%' }}
            className="relative z-0 inline-block"
          >
            {char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * Twin Scroll-Driven Magnetic Tape Reels (useScroll + useVelocity).
 */
export function TapeReelsPair({ spinningBoost = false, className = '' }) {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 120,
    damping: 26,
  });

  // Base scroll rotation + velocity kick
  const reelAngle = useTransform(
    [scrollY, smoothVelocity],
    ([y, v]) => y * 0.35 + v * 0.06
  );

  return (
    <div className={`flex items-center gap-2 ${className}`} aria-hidden="true">
      {[0, 1].map((reel) => (
        <motion.div
          key={reel}
          style={prefersReduced ? undefined : { rotate: reelAngle }}
          animate={
            spinningBoost && !prefersReduced
              ? { rotate: 360 }
              : undefined
          }
          transition={
            spinningBoost
              ? { repeat: Infinity, duration: 1.6, ease: 'linear' }
              : undefined
          }
          className="flex h-5 w-5 items-center justify-center rounded-full border border-steel-dark bg-charcoal-deep text-steel"
        >
          <Disc className="h-3.5 w-3.5 text-racing/80" />
        </motion.div>
      ))}
    </div>
  );
}

/**
 * Phosphor-Orange Segmented Analog VU / Signal Level Meter.
 */
export function SegmentedVUMeter({
  label = 'VU_SIGNAL',
  active = false,
  segments = 12,
  className = '',
}) {
  const prefersReduced = useReducedMotion();
  const [level, setLevel] = useState(active ? 9 : 4);

  useEffect(() => {
    if (prefersReduced) {
      setLevel(active ? Math.ceil(segments * 0.85) : Math.ceil(segments * 0.35));
      return undefined;
    }

    const interval = setInterval(
      () => {
        if (active) {
          const min = Math.ceil(segments * 0.58);
          setLevel(min + Math.floor(Math.random() * (segments - min + 1)));
        } else {
          const min = 2;
          const max = Math.max(3, Math.floor(segments * 0.42));
          setLevel(min + Math.floor(Math.random() * (max - min + 1)));
        }
      },
      active ? 150 : 620
    );

    return () => clearInterval(interval);
  }, [active, prefersReduced, segments]);

  return (
    <div className={`space-y-1 ${className}`}>
      <div className="flex items-center justify-between font-mono text-[9px] tracking-widest text-steel">
        <span>{label}</span>
        <span className={active ? 'text-racing-bright' : 'text-ivory-muted'}>
          {active ? 'PEAK_ACTIVE' : 'IDLE_DBM'}
        </span>
      </div>

      <div
        className="flex items-center gap-[3px] border border-steel-dark/70 bg-charcoal-deep p-1"
        aria-hidden="true"
      >
        {Array.from({ length: segments }).map((_, idx) => {
          const lit = idx < level;
          const isHot = idx >= segments - 3;
          return (
            <span
              key={idx}
              className={`h-2 flex-1 transition-all duration-100 ${
                lit
                  ? isHot
                    ? 'bg-racing shadow-[0_0_6px_rgba(255,85,0,0.85)]'
                    : 'bg-racing-bright/90'
                  : 'bg-steel-dark/30'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

/**
 * Live Inline-SVG Phosphor-Orange CRT Oscilloscope Waveform.
 * Calm low-amplitude carrier at rest; ripples dynamically with cursor speed & AI activity.
 */
export function CRTOscilloscope({ activity = 0, aiActive = false, className = '' }) {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (prefersReduced) return undefined;
    let rafId;
    let last = performance.now();

    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      const speed = 2.4 + (aiActive ? 5.2 : 0) + Math.min(activity * 0.08, 4.5);
      setPhase((p) => (p + dt * speed) % (Math.PI * 20));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activity, aiActive, prefersReduced]);

  const points = [];
  const width = 320;
  const height = 44;
  const mid = height / 2;
  const amp = prefersReduced
    ? 4
    : Math.min(17, 4.5 + (aiActive ? 8.5 : 0) + activity * 0.28);

  for (let x = 0; x <= width; x += 6) {
    const norm = x / width;
    const envelope = Math.sin(norm * Math.PI);
    const wave =
      Math.sin(norm * 16 + phase) * amp * 0.65 +
      Math.sin(norm * 31 - phase * 1.4) * amp * 0.35;
    const y = mid + wave * envelope;
    points.push(`${x},${y.toFixed(1)}`);
  }

  return (
    <div
      className={`relative overflow-hidden border border-steel-dark/70 bg-charcoal-deep px-2.5 py-2 ${className}`}
    >
      <div className="mb-1 flex items-center justify-between font-mono text-[9px] tracking-widest text-steel">
        <span>CRT_SCOPE // 1.2kHz</span>
        <span className={aiActive ? 'text-racing-bright' : 'text-phosphor'}>
          {aiActive ? 'AI_TX_MODULATION' : 'CARRIER_STABLE'}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-9 w-full"
        aria-hidden="true"
      >
        <line
          x1="0"
          y1={mid}
          x2={width}
          y2={mid}
          stroke="rgba(139, 147, 158, 0.18)"
          strokeDasharray="3 4"
        />
        <polyline
          fill="none"
          stroke="#ff5500"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points.join(' ')}
          style={{ filter: 'drop-shadow(0 0 4px rgba(255, 85, 0, 0.7))' }}
        />
      </svg>
    </div>
  );
}

/**
 * Cassette Tape Memo / Hardware Latch Reveal Panel.
 * Opens on hover and toggles cleanly on tap/click/keyboard.
 */
export function TapeMemoLatch({
  label = 'TAPE_MEMO // ARCHITECTURE',
  secret,
  className = '',
}) {
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const isOpen = pinned || hovered;

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <button
        type="button"
        onClick={() => setPinned((prev) => !prev)}
        aria-expanded={isOpen}
        className={`flex w-full items-center justify-between gap-2 border px-2.5 py-1.5 text-left font-mono text-[10px] transition-colors ${
          isOpen
            ? 'border-racing bg-racing/15 text-ivory'
            : 'border-steel-dark/70 bg-charcoal-deep/80 text-steel hover:border-racing/60 hover:text-ivory-muted'
        }`}
      >
        <span className="flex items-center gap-1.5 truncate">
          {isOpen ? (
            <Unlock className="h-3 w-3 shrink-0 text-racing-bright" />
          ) : (
            <Lock className="h-3 w-3 shrink-0 text-steel" />
          )}
          <span className="truncate tracking-wider">{label}</span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 text-[9px] text-racing-bright">
          <span>{isOpen ? 'EJECTED' : 'LATCHED'}</span>
          {isOpen ? (
            <ChevronUp className="h-3 w-3" />
          ) : (
            <ChevronDown className="h-3 w-3" />
          )}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: HARDWARE_EASE }}
            className="overflow-hidden border border-t-0 border-racing/50 bg-charcoal-deep/95"
          >
            <div className="px-2.5 py-2 font-mono text-[10px] leading-relaxed text-ivory-muted">
              {secret}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
