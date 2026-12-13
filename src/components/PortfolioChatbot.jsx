import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Radio, Send, Sparkles, Terminal, X } from 'lucide-react';
import { CHAT_SUGGESTIONS } from '../data/portfolioData';
import { sendChatMessage } from '../lib/supabase';
import { HARDWARE_EASE, SegmentedVUMeter } from './HardwareMotion';

function FormattedReply({ text }) {
  const lines = String(text || '').split('\n');

  const renderInline = (line) => {
    const tokens = line.split(/(\*\*[^*]+\*\*|`[^`]+`|https?:\/\/[^\s)]+)/g);
    return tokens.map((token, idx) => {
      if (token.startsWith('**') && token.endsWith('**')) {
        return (
          <strong key={idx} className="font-semibold text-ivory">
            {token.slice(2, -2)}
          </strong>
        );
      }
      if (token.startsWith('`') && token.endsWith('`')) {
        return (
          <code
            key={idx}
            className="border border-steel-dark/70 bg-graphite px-1 py-0.5 font-mono text-[10px] text-racing-bright"
          >
            {token.slice(1, -1)}
          </code>
        );
      }
      if (/^https?:\/\//.test(token)) {
        return (
          <a
            key={idx}
            href={token}
            target="_blank"
            rel="noreferrer"
            className="break-all text-racing-bright underline underline-offset-2 hover:text-ivory"
          >
            {token}
          </a>
        );
      }
      return <React.Fragment key={idx}>{token}</React.Fragment>;
    });
  };

  return (
    <div className="space-y-1.5 text-xs leading-relaxed text-ivory-muted">
      {lines.map((line, i) =>
        line.trim() === '' ? (
          <div key={i} className="h-1" />
        ) : (
          <p key={i}>{renderInline(line)}</p>
        )
      )}
    </div>
  );
}

export default function PortfolioChatbot({
  isOpen,
  onToggle,
  queuedPrompt,
  onClearQueuedPrompt,
  onActivityChange,
}) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text:
        'Analog-digital terminal online. I am **SampreethAI**.\n\nAsk about Sampreeth Racharla\'s **5 projects** (LumoUs, AI Civic Action Engine, Aegis.ai, Kairos.ai, F1 Paddock), **3 hackathon podium wins**, **Full-Stack & AI skills**, or **contact details**.',
      provider: 'system-init',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [modeLabel, setModeLabel] = useState('READY');
  const sessionIdRef = useRef(
    `sess_${Math.random().toString(36).slice(2, 10)}`
  );
  const bottomRef = useRef(null);

  useEffect(() => {
    onActivityChange?.(isOpen && (loading || input.trim().length > 0));
  }, [input, isOpen, loading, onActivityChange]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, isOpen]);

  const submitQuery = async (textToSend) => {
    const clean = textToSend.trim();
    if (!clean || loading) return;

    const userMsg = {
      id: `u_${Date.now()}`,
      role: 'user',
      text: clean,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    const res = await sendChatMessage({
      message: clean,
      history: nextHistory.slice(-6),
      sessionId: sessionIdRef.current,
    });

    setModeLabel(res.mode === 'online' ? 'API_LIVE' : 'LOCAL_KB');
    setMessages((prev) => [
      ...prev,
      {
        id: `a_${Date.now()}`,
        role: 'assistant',
        text: res.reply,
        provider: res.provider,
      },
    ]);
    setLoading(false);
  };

  useEffect(() => {
    if (isOpen && queuedPrompt) {
      submitQuery(queuedPrompt);
      onClearQueuedPrompt();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, queuedPrompt]);

  return (
    <>
      {/* Floating Launcher Button */}
      {!isOpen && (
        <motion.button
          type="button"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.2, ease: HARDWARE_EASE }}
          onClick={() => onToggle(true)}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 border border-racing bg-charcoal-panel px-4 py-3 font-mono text-xs font-bold tracking-wider text-ivory shadow-orange-glow transition-colors hover:bg-racing hover:text-charcoal chamfer-sm"
          aria-label="Open SampreethAI assistant"
        >
          <span className="h-2 w-2 animate-pulse rounded-full led-orange" />
          <Bot className="h-4 w-4" />
          <span>SAMPREETH_AI</span>
        </motion.button>
      )}

      {/* Hardware Terminal Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.96 }}
            transition={{ duration: 0.24, ease: HARDWARE_EASE }}
            className="fixed bottom-4 right-4 z-50 flex h-[550px] max-h-[82vh] w-[calc(100vw-2rem)] max-w-md flex-col industrial-panel border-racing/70 shadow-2xl chamfer-card"
            aria-label="SampreethAI Assistant"
          >
            {/* Header with Segmented Phosphor-Orange VU Meter */}
            <div className="border-b border-steel-dark/80 bg-charcoal-deep px-4 py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 items-center justify-center border border-racing/60 bg-racing/15 text-racing">
                    <Terminal className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold tracking-wider text-ivory">
                        SAMPREETH_AI
                      </span>
                      <span className="border border-steel-dark bg-graphite px-1.5 py-0.5 font-mono text-[9px] text-phosphor">
                        {modeLabel}
                      </span>
                    </div>
                    <p className="font-mono text-[10px] text-steel">
                      CASSETTE_TERMINAL // ASSISTANT
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onToggle(false)}
                  className="border border-steel-dark bg-graphite p-1.5 text-steel transition-colors hover:border-racing hover:text-ivory"
                  aria-label="Close SampreethAI"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <SegmentedVUMeter
                label="VOICE_COIL // AI_MODULATION"
                active={loading || input.trim().length > 0}
                segments={16}
                className="mt-2.5"
              />
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: HARDWARE_EASE }}
                  className={`flex ${
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] border p-3 ${
                      msg.role === 'user'
                        ? 'border-racing/60 bg-racing/15 text-ivory'
                        : 'border-steel-dark/80 bg-charcoal-deep/95 text-ivory-muted'
                    }`}
                  >
                    <div className="mb-1 flex items-center gap-1.5 font-mono text-[9px] tracking-widest text-steel">
                      {msg.role === 'user' ? (
                        <span>VISITOR</span>
                      ) : (
                        <>
                          <Sparkles className="h-2.5 w-2.5 text-racing" />
                          <span>SAMPREETH_AI</span>
                        </>
                      )}
                    </div>
                    {msg.role === 'user' ? (
                      <p className="text-xs leading-relaxed text-ivory">
                        {msg.text}
                      </p>
                    ) : (
                      <FormattedReply text={msg.text} />
                    )}
                  </div>
                </motion.div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 border border-racing/40 bg-charcoal-deep px-3 py-2 font-mono text-[11px] text-racing-bright">
                    <Radio className="h-3.5 w-3.5 animate-pulse" />
                    <span>DECODING SIGNAL...</span>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-steel-dark/60 bg-charcoal-deep/70 px-3 py-2">
              {CHAT_SUGGESTIONS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => submitQuery(chip)}
                  disabled={loading}
                  className="shrink-0 border border-steel-dark bg-graphite px-2.5 py-1 font-mono text-[10px] text-ivory-muted transition-colors hover:border-racing hover:text-ivory disabled:opacity-50"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitQuery(input);
              }}
              className="flex items-center gap-2 border-t border-steel-dark/80 bg-charcoal-deep p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, hackathons, or stack..."
                className="flex-1 border border-steel-dark bg-graphite px-3 py-2 text-xs text-ivory placeholder-steel/60 focus:border-racing focus:outline-none"
              />
              <motion.button
                type="submit"
                whileTap={{ scale: 0.94 }}
                disabled={loading || !input.trim()}
                className="inline-flex h-8 w-9 items-center justify-center bg-racing text-charcoal transition-colors hover:bg-racing-bright disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Send message"
              >
                <Send className="h-3.5 w-3.5" />
              </motion.button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
