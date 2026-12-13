import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

/**
 * Interactive X-Ray CAD / Circuit Schematic Cursor Lens (200px radial mask).
 * Attaches passive listeners to its parent card element and keeps `pointer-events-none`
 * so all buttons, tabs, and links inside the card remain 100% clickable.
 */
export default function SchematicLens({
  tag = 'PCB_REV_04',
  coords = 'BUS_01 // GND_REF',
  className = '',
}) {
  const prefersReduced = useReducedMotion();
  const [isTouch, setIsTouch] = useState(false);
  const [active, setActive] = useState(false);
  const containerRef = useRef(null);

  const rawX = useMotionValue(-240);
  const rawY = useMotionValue(-240);
  const smoothX = useSpring(rawX, { stiffness: 320, damping: 32, mass: 0.3 });
  const smoothY = useSpring(rawY, { stiffness: 320, damping: 32, mass: 0.3 });

  const maskImage = useMotionTemplate`radial-gradient(100px circle at ${smoothX}px ${smoothY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.88) 55%, rgba(0,0,0,0) 100%)`;

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      setIsTouch(window.matchMedia('(pointer: coarse)').matches);
    }
  }, []);

  useEffect(() => {
    if (prefersReduced || isTouch) return undefined;
    const parent = containerRef.current?.parentElement;
    if (!parent) return undefined;

    const handleMove = (e) => {
      const rect = parent.getBoundingClientRect();
      rawX.set(e.clientX - rect.left);
      rawY.set(e.clientY - rect.top);
      setActive(true);
    };

    const handleLeave = () => {
      setActive(false);
    };

    parent.addEventListener('pointermove', handleMove, { passive: true });
    parent.addEventListener('pointerleave', handleLeave);
    return () => {
      parent.removeEventListener('pointermove', handleMove);
      parent.removeEventListener('pointerleave', handleLeave);
    };
  }, [isTouch, prefersReduced, rawX, rawY]);

  if (prefersReduced || isTouch) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 z-[5] ${className}`}
      aria-hidden="true"
    >
      <motion.div
        style={{
          WebkitMaskImage: maskImage,
          maskImage,
          opacity: active ? 1 : 0,
        }}
        transition={{ duration: 0.18 }}
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[#101318]/85 transition-opacity duration-200"
      >
        {/* CAD Wireframe & PCB Trace Overlay */}
        <svg
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id={`pcb-${tag}`}
              width="96"
              height="96"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 24 96 M 48 0 L 48 96 M 72 0 L 72 96 M 0 24 L 96 24 M 0 48 L 96 48 M 0 72 L 96 72"
                stroke="rgba(244, 239, 228, 0.11)"
                strokeWidth="0.6"
                fill="none"
              />
              <path
                d="M 8 16 L 32 16 L 44 28 L 76 28"
                stroke="#ff5500"
                strokeWidth="1.15"
                strokeOpacity="0.72"
                fill="none"
              />
              <path
                d="M 16 72 L 40 72 L 56 56 L 88 56"
                stroke="#f4efe4"
                strokeWidth="0.9"
                strokeOpacity="0.45"
                fill="none"
              />
              <path
                d="M 60 8 L 60 36 L 76 52 L 76 88"
                stroke="#ff5500"
                strokeWidth="0.9"
                strokeOpacity="0.52"
                strokeDasharray="4 3"
                fill="none"
              />
              <circle cx="8" cy="16" r="2.2" fill="#0d0f12" stroke="#ff5500" strokeWidth="1.2" />
              <circle cx="76" cy="28" r="2.2" fill="#0d0f12" stroke="#f4efe4" strokeWidth="1" />
              <circle cx="16" cy="72" r="2" fill="#ff5500" fillOpacity="0.8" />
              <rect
                x="41"
                y="41"
                width="14"
                height="14"
                fill="rgba(255,85,0,0.12)"
                stroke="#ff5500"
                strokeWidth="0.9"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#pcb-${tag})`} />
        </svg>

        <div className="absolute left-3 top-3 flex items-center gap-2 font-mono text-[9px] tracking-widest text-racing-bright">
          <span className="border border-racing/70 bg-charcoal-deep/90 px-1.5 py-0.5">
            XRAY // {tag}
          </span>
          <span className="text-ivory/80">{coords}</span>
        </div>
        <div className="absolute bottom-3 right-3 font-mono text-[9px] tracking-widest text-ivory/70">
          VCC_5V · CAD_TRACE_ACTIVE
        </div>
      </motion.div>
    </div>
  );
}
