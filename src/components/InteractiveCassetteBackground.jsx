import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const MODES = [
  { id: 'MAGNETIC_GRID', short: 'FIELD' },
  { id: 'PHOSPHOR_RADAR', short: 'RADAR' },
  { id: 'STEALTH', short: 'STEALTH' },
];

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label, [role="button"], [role="tab"], aside, header, footer, .industrial-panel';

export default function InteractiveCassetteBackground() {
  const canvasRef = useRef(null);
  const [modeIndex, setModeIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const modeRef = useRef(MODES[0].id);
  const stateRef = useRef({
    width: 0,
    height: 0,
    particles: [],
    shockwaves: [],
    beacons: [],
    radarBlips: [],
    radarAngle: 0,
    pointer: { x: -9999, y: -9999, active: false, down: false, downAt: 0 },
  });

  const activeMode = MODES[modeIndex];

  useEffect(() => {
    modeRef.current = activeMode.id;
  }, [activeMode.id]);

  // Respect prefers-reduced-motion dynamically
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const spawnShockwave = useCallback((x, y, maxRadius = 360) => {
    stateRef.current.shockwaves.push({
      x,
      y,
      radius: 12,
      maxRadius,
      alpha: 0.95,
    });
  }, []);

  const spawnBeacon = useCallback((x, y) => {
    stateRef.current.beacons.push({
      x,
      y,
      life: 1,
      ring: 8,
      label: `${String(Math.round(x)).padStart(4, '0')}:${String(
        Math.round(y)
      ).padStart(4, '0')}`,
    });
    if (stateRef.current.beacons.length > 12) {
      stateRef.current.beacons.shift();
    }
  }, []);

  const triggerPulseButton = () => {
    const s = stateRef.current;
    const cx = (s.width || window.innerWidth) * 0.5;
    const cy = (s.height || window.innerHeight) * 0.45;

    if (activeMode.id === 'STEALTH') {
      setModeIndex(0);
      modeRef.current = 'MAGNETIC_GRID';
    }

    if (modeRef.current === 'PHOSPHOR_RADAR') {
      spawnBeacon(cx + (Math.random() - 0.5) * 160, cy + (Math.random() - 0.5) * 120);
    } else {
      spawnShockwave(cx, cy, Math.max(320, Math.min(s.width, s.height) * 0.6));
    }
  };

  const cycleMode = () => {
    setModeIndex((prev) => (prev + 1) % MODES.length);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const initField = (w, h) => {
      const isMobile = w < 768;
      const cols = isMobile ? 6 : 11;
      const rows = isMobile ? 6 : 7;
      const spacingX = w / cols;
      const spacingY = h / rows;

      const particles = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ax = (c + 0.5) * spacingX + (Math.random() - 0.5) * spacingX * 0.38;
          const ay = (r + 0.5) * spacingY + (Math.random() - 0.5) * spacingY * 0.38;
          particles.push({
            ax,
            ay,
            x: ax,
            y: ay,
            vx: 0,
            vy: 0,
            phase: Math.random() * Math.PI * 2,
            size: Math.random() > 0.72 ? 2.1 : 1.45,
            warm: Math.random() > 0.65,
          });
        }
      }

      const blipCount = isMobile ? 10 : 18;
      const radarBlips = Array.from({ length: blipCount }, () => ({
        angle: Math.random() * Math.PI * 2,
        distRatio: 0.16 + Math.random() * 0.74,
        drift: (Math.random() - 0.5) * 0.0025,
        glow: 0,
      }));

      stateRef.current.particles = particles;
      stateRef.current.radarBlips = radarBlips;
    };

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stateRef.current.width = w;
      stateRef.current.height = h;
      initField(w, h);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Pointer listeners on window (ignores foreground UI elements cleanly)
    const onPointerMove = (e) => {
      stateRef.current.pointer.x = e.clientX;
      stateRef.current.pointer.y = e.clientY;
      stateRef.current.pointer.active = true;
    };

    const onPointerDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      if (e.target instanceof Element && e.target.closest(INTERACTIVE_SELECTOR)) {
        return;
      }
      stateRef.current.pointer.x = e.clientX;
      stateRef.current.pointer.y = e.clientY;
      stateRef.current.pointer.active = true;
      stateRef.current.pointer.down = true;
      stateRef.current.pointer.downAt = performance.now();
    };

    const onPointerUp = (e) => {
      const p = stateRef.current.pointer;
      if (!p.down) return;
      const holdDuration = performance.now() - p.downAt;
      p.down = false;

      if (e.target instanceof Element && e.target.closest(INTERACTIVE_SELECTOR)) {
        return;
      }

      if (modeRef.current === 'PHOSPHOR_RADAR') {
        spawnBeacon(e.clientX, e.clientY);
      } else if (modeRef.current === 'MAGNETIC_GRID' && holdDuration < 340) {
        spawnShockwave(e.clientX, e.clientY, 340);
      }
    };

    const onPointerLeave = () => {
      stateRef.current.pointer.active = false;
      stateRef.current.pointer.down = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerLeave);
    window.addEventListener('blur', onPointerLeave);

    let rafId = null;
    let lastTime = performance.now();

    const drawStealth = (w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(139, 147, 158, 0.05)';
      ctx.lineWidth = 1;
      const step = 80;
      for (let x = step; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = step; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    };

    const drawMagneticGrid = (w, h, dt, nowSec) => {
      const s = stateRef.current;
      const { particles, shockwaves, pointer } = s;
      const linkDist = w < 768 ? 135 : 175;
      const influenceDist = 175;

      ctx.clearRect(0, 0, w, h);

      // Update expanding sonar shockwaves & apply radial impulse
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.radius += dt * 420;
        sw.alpha = Math.max(0, 1 - sw.radius / sw.maxRadius);

        // Draw expanding Racing Orange sonar ring
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 85, 0, ${(sw.alpha * 0.72).toFixed(3)})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(sw.x, sw.y, Math.max(2, sw.radius - 14), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(244, 239, 228, ${(sw.alpha * 0.25).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        if (sw.radius >= sw.maxRadius) {
          shockwaves.splice(i, 1);
        }
      }

      // Draw Magnetic Gravity Well visual if pointer is held down
      if (pointer.down) {
        const pulseR = 26 + Math.sin(nowSec * 9) * 5;
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          2,
          pointer.x,
          pointer.y,
          140
        );
        grad.addColorStop(0, 'rgba(255, 85, 0, 0.24)');
        grad.addColorStop(0.55, 'rgba(255, 85, 0, 0.06)');
        grad.addColorStop(1, 'rgba(255, 85, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 140, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, pulseR, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 85, 0, 0.65)';
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      // Update particle physics
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const floatX = p.ax + Math.sin(nowSec * 0.8 + p.phase) * 7;
        const floatY = p.ay + Math.cos(nowSec * 0.7 + p.phase) * 7;

        // Spring back to home anchor
        p.vx += (floatX - p.x) * 3.8 * dt;
        p.vy += (floatY - p.y) * 3.8 * dt;

        // Cursor hover bend or gravity well orbit
        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy) || 1;

          if (pointer.down && dist < 280) {
            const pull = (1 - dist / 280) * 520 * dt;
            // Radial pull + tangential orbital swirl
            p.vx += (dx / dist) * pull - (dy / dist) * pull * 0.75;
            p.vy += (dy / dist) * pull + (dx / dist) * pull * 0.75;
          } else if (dist < influenceDist) {
            const push = (1 - dist / influenceDist) * 140 * dt;
            p.vx -= (dx / dist) * push;
            p.vy -= (dy / dist) * push;
          }
        }

        // Shockwave outward impulse
        for (let j = 0; j < shockwaves.length; j++) {
          const sw = shockwaves[j];
          const dx = p.x - sw.x;
          const dy = p.y - sw.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (Math.abs(dist - sw.radius) < 38) {
            const kick = 520 * sw.alpha * dt;
            p.vx += (dx / dist) * kick;
            p.vy += (dy / dist) * kick;
          }
        }

        // Velocity damping
        const damp = Math.pow(0.06, dt);
        p.vx *= damp;
        p.vy *= damp;
        p.x += p.vx;
        p.y += p.vy;
      }

      // Draw tension filaments
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        const aDistPtr = pointer.active
          ? Math.hypot(a.x - pointer.x, a.y - pointer.y)
          : 9999;

        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d > linkDist) continue;

          const baseAlpha = (1 - d / linkDist) * 0.17;
          const nearPtr = aDistPtr < influenceDist ||
            (pointer.active && Math.hypot(b.x - pointer.x, b.y - pointer.y) < influenceDist);

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = nearPtr
            ? `rgba(255, 85, 0, ${(baseAlpha * 2.4).toFixed(3)})`
            : `rgba(139, 147, 158, ${baseAlpha.toFixed(3)})`;
          ctx.lineWidth = nearPtr ? 1.05 : 0.75;
          ctx.stroke();
        }
      }

      // Draw micro-nodes
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const distPtr = pointer.active
          ? Math.hypot(p.x - pointer.x, p.y - pointer.y)
          : 9999;
        const hot = distPtr < influenceDist;

        ctx.beginPath();
        ctx.arc(p.x, p.y, hot ? p.size + 1.1 : p.size, 0, Math.PI * 2);
        if (hot) {
          ctx.fillStyle = '#ff5500';
        } else if (p.warm) {
          ctx.fillStyle = 'rgba(244, 239, 228, 0.34)';
        } else {
          ctx.fillStyle = 'rgba(139, 147, 158, 0.36)';
        }
        ctx.fill();
      }
    };

    const drawPhosphorRadar = (w, h, dt) => {
      const s = stateRef.current;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const maxR = Math.hypot(cx, cy) * 0.78;

      ctx.clearRect(0, 0, w, h);

      // Concentric CRT radar range rings & crosshairs
      ctx.strokeStyle = 'rgba(139, 147, 158, 0.12)';
      ctx.lineWidth = 1;
      [0.25, 0.5, 0.75, 1].forEach((ratio) => {
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * ratio, 0, Math.PI * 2);
        ctx.stroke();
      });

      ctx.beginPath();
      ctx.moveTo(cx - maxR, cy);
      ctx.lineTo(cx + maxR, cy);
      ctx.moveTo(cx, cy - maxR);
      ctx.lineTo(cx, cy + maxR);
      ctx.strokeStyle = 'rgba(139, 147, 158, 0.08)';
      ctx.stroke();

      // Advance sweep beam
      s.radarAngle = (s.radarAngle + dt * 0.85) % (Math.PI * 2);

      // Trailing phosphor wedge
      const wedgeSteps = 14;
      for (let i = 0; i < wedgeSteps; i++) {
        const a0 = s.radarAngle - (i / wedgeSteps) * 0.55;
        const a1 = s.radarAngle - ((i + 1) / wedgeSteps) * 0.55;
        const alpha = (1 - i / wedgeSteps) * 0.09;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, maxR, a1, a0);
        ctx.closePath();
        ctx.fillStyle = `rgba(255, 85, 0, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      // Main sweep ray
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(
        cx + Math.cos(s.radarAngle) * maxR,
        cy + Math.sin(s.radarAngle) * maxR
      );
      ctx.strokeStyle = 'rgba(255, 107, 26, 0.68)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Telemetry blips brightened when swept
      for (let i = 0; i < s.radarBlips.length; i++) {
        const b = s.radarBlips[i];
        b.angle = (b.angle + b.drift) % (Math.PI * 2);
        const diff = Math.abs(
          Math.atan2(
            Math.sin(s.radarAngle - b.angle),
            Math.cos(s.radarAngle - b.angle)
          )
        );
        if (diff < 0.08) b.glow = 1;
        b.glow = Math.max(0.18, b.glow - dt * 0.35);

        const bx = cx + Math.cos(b.angle) * maxR * b.distRatio;
        const by = cy + Math.sin(b.angle) * maxR * b.distRatio;

        ctx.beginPath();
        ctx.arc(bx, by, 2.2, 0, Math.PI * 2);
        ctx.fillStyle =
          b.glow > 0.55
            ? `rgba(255, 85, 0, ${b.glow.toFixed(2)})`
            : `rgba(244, 239, 228, ${b.glow.toFixed(2)})`;
        ctx.fill();
      }

      // User-dropped ping beacons with coordinate readouts
      ctx.font = '10px "JetBrains Mono", monospace';
      for (let i = s.beacons.length - 1; i >= 0; i--) {
        const bc = s.beacons[i];
        bc.life -= dt * 0.22;
        bc.ring += dt * 55;
        if (bc.life <= 0) {
          s.beacons.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(bc.x, bc.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 85, 0, ${bc.life.toFixed(2)})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(bc.x, bc.y, (bc.ring % 52) + 6, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 85, 0, ${(bc.life * 0.55).toFixed(2)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.fillStyle = `rgba(244, 239, 228, ${(bc.life * 0.88).toFixed(2)})`;
        ctx.fillText(`PING ${bc.label}`, bc.x + 10, bc.y - 8);
      }
    };

    const renderFrame = (now) => {
      const dt = Math.min(0.05, Math.max(0.008, (now - lastTime) / 1000));
      lastTime = now;

      const { width, height } = stateRef.current;
      const mode = modeRef.current;

      if (reducedMotion || mode === 'STEALTH') {
        drawStealth(width, height);
        return;
      }

      if (mode === 'PHOSPHOR_RADAR') {
        drawPhosphorRadar(width, height, dt);
      } else {
        drawMagneticGrid(width, height, dt, now / 1000);
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (rafId) cancelAnimationFrame(rafId);
      lastTime = performance.now();
      if (reducedMotion || modeRef.current === 'STEALTH') {
        drawStealth(stateRef.current.width, stateRef.current.height);
      } else {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        startLoop();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    startLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
    };
  }, [activeMode.id, reducedMotion, spawnBeacon, spawnShockwave]);

  return (
    <>
      {/* Full-Viewport Interactive Simulation Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
      />

      {/* Compact Bottom-Left Tactile Hardware Control Switch */}
      <div className="fixed bottom-5 left-5 z-30 flex items-center border border-steel-dark bg-charcoal-panel/95 shadow-chassis backdrop-blur-md chamfer-sm">
        <button
          type="button"
          onClick={cycleMode}
          className="flex items-center gap-2 px-3 py-2 font-mono text-[11px] font-semibold tracking-wider text-ivory transition-colors hover:bg-graphite-light"
          title="Cycle interactive background mode (FIELD → RADAR → STEALTH)"
          aria-label={`Background mode ${activeMode.short}. Click to switch.`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              activeMode.id === 'STEALTH' ? 'bg-steel-dark' : 'led-orange'
            }`}
          />
          <span>BG // {activeMode.short}</span>
        </button>

        <span className="h-5 w-px bg-steel-dark/70" aria-hidden="true" />

        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={triggerPulseButton}
          className="px-2.5 py-2 font-mono text-[10px] font-bold tracking-wider text-racing-bright transition-colors hover:bg-racing hover:text-charcoal"
          title="Fire sonar shockwave pulse in background"
        >
          [PULSE]
        </motion.button>
      </div>
    </>
  );
}
