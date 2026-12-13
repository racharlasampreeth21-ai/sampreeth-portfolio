import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, GraduationCap, Layers, ShieldCheck } from 'lucide-react';
import { PROFILE, SKILL_TRACKS } from '../data/portfolioData';
import {
  FlipDigit,
  HARDWARE_EASE,
  HardwarePanelIn,
  TapeMemoLatch,
} from './HardwareMotion';
import SchematicLens from './SchematicLens';

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-steel-dark/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <HardwarePanelIn className="mb-10 flex flex-col justify-between gap-4 border-b border-steel-dark/50 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-widest text-racing-bright">
              MODULE_01 // ENGINEERING PROFILE &amp; ARSENAL
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-ivory sm:text-4xl">
              Architecture &amp; Capabilities
            </h2>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-steel">
            <GraduationCap className="h-4 w-4 text-racing" />
            <span>{PROFILE.college}</span>
          </div>
        </HardwarePanelIn>

        {/* Profile Overview Strip with X-Ray Schematic Lens */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: HARDWARE_EASE }}
          className="industrial-panel relative mb-8 grid gap-6 overflow-hidden p-6 md:grid-cols-3 chamfer-card"
        >
          <SchematicLens tag="OPERATOR_BUS" coords="TKREC // BTECH_CSE" />

          <div className="relative z-10 md:col-span-2">
            <div className="flex items-center gap-2 font-mono text-xs text-racing-bright">
              <ShieldCheck className="h-4 w-4" />
              <span>OPERATOR DOSSIER</span>
            </div>
            <p className="mt-3 text-base leading-relaxed text-ivory-muted">
              I build end-to-end software products where crisp user interfaces meet reliable
              backend APIs and intelligent automation. From citizen legal-aid tooling and
              interactive safety games to complex simulation task managers and motorsport
              telemetry dashboards, I optimize for production clarity, speed, and real-world impact.
            </p>
          </div>

          <div className="relative z-10 space-y-2.5 border-t border-steel-dark/60 pt-4 font-mono text-xs md:border-l md:border-t-0 md:pl-6 md:pt-0">
            <div className="flex justify-between">
              <span className="text-steel">PRIMARY_ID</span>
              <span className="text-ivory">{PROFILE.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-steel">CREDITS</span>
              <span className="text-ivory-muted">R. Sampreeth</span>
            </div>
            <div className="flex justify-between">
              <span className="text-steel">DEGREE</span>
              <span className="text-ivory">B.Tech CSE</span>
            </div>
            <div className="flex justify-between">
              <span className="text-steel">BASE</span>
              <span className="text-ivory">{PROFILE.location}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-steel">TARGET</span>
              <span className="text-racing-bright">Full-Stack / Applied AI</span>
            </div>
          </div>
        </motion.div>

        {/* Dual Engineering Skill Racks */}
        <div className="grid gap-6 lg:grid-cols-2">
          {SKILL_TRACKS.map((track, idx) => {
            const Icon = idx === 0 ? Layers : Cpu;
            return (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: HARDWARE_EASE }}
                whileHover={{ y: -3 }}
                className="industrial-panel group relative flex flex-col justify-between overflow-hidden p-6 transition-colors hover:border-racing/60 chamfer-card"
              >
                <SchematicLens tag={track.id} coords={`${track.badge} // BUS`} />

                <div className="relative z-10">
                  <div className="flex items-center justify-between border-b border-steel-dark/60 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center border border-racing/50 bg-charcoal-deep text-racing chamfer-sm transition-colors group-hover:bg-racing group-hover:text-charcoal">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] tracking-widest text-racing-bright">
                          {track.id} // {track.badge}
                        </span>
                        <h3 className="font-heading text-xl font-bold text-ivory">
                          {track.title}
                        </h3>
                      </div>
                    </div>
                    <div className="hidden items-center gap-1.5 font-mono text-[11px] text-steel sm:flex">
                      <FlipDigit value={track.skills.length} pad={2} className="text-ivory" />
                      <span>MODULES</span>
                    </div>
                  </div>

                  <p className="mt-3 font-mono text-xs text-steel">{track.subtitle}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {track.skills.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{ y: -1, borderColor: '#ff5500' }}
                        className="border border-steel-dark/80 bg-charcoal-deep/90 px-3 py-1.5 font-mono text-xs text-ivory-muted transition-colors hover:text-ivory"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Tape Memo & Rivet Footer */}
                <div className="relative z-10 mt-6 space-y-3 border-t border-steel-dark/40 pt-4">
                  <TapeMemoLatch
                    label={`TAPE_MEMO // ${track.id}_SPEC`}
                    secret={track.tapeMemo}
                  />
                  <div className="flex items-center justify-between font-mono text-[10px] text-steel">
                    <span>CALIBRATION: VERIFIED</span>
                    <div className="flex items-center gap-1.5">
                      <span className="hardware-rivet" />
                      <span className="hardware-rivet" />
                      <span className="h-1.5 w-1.5 rounded-full led-orange" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
