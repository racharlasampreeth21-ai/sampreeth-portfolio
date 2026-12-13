import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Download, Menu, Terminal, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { HARDWARE_EASE } from './HardwareMotion';

const NAV_LINKS = [
  { id: 'about', label: '01 // OVERVIEW', href: '#about' },
  { id: 'projects', label: '02 // SYSTEMS', href: '#projects' },
  { id: 'credentials', label: '03 // CREDENTIALS', href: '#credentials' },
  { id: 'contact', label: '04 // CONTACT', href: '#contact' },
];

export default function Navbar({ onOpenChat, activeSection = 'about' }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-steel-dark/70 bg-charcoal/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Module */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.18, ease: HARDWARE_EASE }}
            className="relative flex h-9 w-9 items-center justify-center border border-racing/60 bg-graphite chamfer-sm transition-colors group-hover:border-racing group-hover:bg-racing/10"
          >
            <Terminal className="h-4 w-4 text-racing" />
            <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full led-orange" />
          </motion.div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-heading text-sm font-bold tracking-wider text-ivory sm:text-base">
                {PROFILE.shortName}
              </span>
              <span className="hidden rounded border border-steel-dark/80 bg-graphite px-1.5 py-0.5 font-mono text-[10px] text-racing-bright sm:inline-block">
                MK-IV
              </span>
              <span className="hidden rounded border border-phosphor/30 bg-phosphor/10 px-1.5 py-0.5 font-mono text-[9px] text-phosphor xl:inline-block">
                DECK_ONLINE
              </span>
            </div>
            <p className="font-mono text-[10px] tracking-widest text-steel">
              HYD // TKREC // SYS_READY
            </p>
          </div>
        </a>

        {/* Desktop Navigation with Cassette Detent Pill */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-3 py-1.5 font-mono text-xs tracking-wider transition-colors ${
                  isActive
                    ? 'font-bold text-charcoal'
                    : 'text-steel hover:bg-graphite-light/60 hover:text-ivory'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-cassette-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-10 bg-racing chamfer-sm"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Action Switches */}
        <div className="hidden items-center gap-2.5 md:flex">
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onOpenChat()}
            className="inline-flex items-center gap-2 border border-steel-dark bg-graphite px-3.5 py-2 font-mono text-xs font-medium tracking-wider text-ivory transition-all hover:border-racing hover:text-racing-bright chamfer-sm"
          >
            <Bot className="h-3.5 w-3.5 text-racing" />
            <span>SAMPREETH_AI</span>
          </motion.button>

          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            href={PROFILE.resumeUrl}
            download="Sampreeth_Racharla_Resume.pdf"
            className="inline-flex items-center gap-2 bg-racing px-4 py-2 font-mono text-xs font-semibold tracking-wider text-charcoal transition-all hover:bg-racing-bright hover:shadow-orange-glow chamfer-sm"
          >
            <Download className="h-3.5 w-3.5" />
            <span>RESUME.PDF</span>
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center border border-steel-dark bg-graphite p-2 text-ivory hover:border-racing md:hidden chamfer-sm"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: HARDWARE_EASE }}
            className="overflow-hidden border-t border-steel-dark/70 bg-charcoal-panel md:hidden"
          >
            <div className="space-y-2 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block border px-3 py-2.5 font-mono text-xs tracking-wider ${
                    activeSection === link.id
                      ? 'border-racing bg-racing/15 text-ivory'
                      : 'border-steel-dark/40 bg-graphite/60 text-ivory-muted hover:border-racing hover:text-ivory'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenChat();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 border border-steel-dark bg-graphite px-3 py-2.5 font-mono text-xs text-ivory"
                >
                  <Bot className="h-3.5 w-3.5 text-racing" />
                  <span>ASK AI</span>
                </button>
                <a
                  href={PROFILE.resumeUrl}
                  download="Sampreeth_Racharla_Resume.pdf"
                  className="inline-flex items-center justify-center gap-1.5 bg-racing px-3 py-2.5 font-mono text-xs font-semibold text-charcoal"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>RESUME</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
