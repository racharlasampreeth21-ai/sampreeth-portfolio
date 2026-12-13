import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// ---------------------------------------------------------------------------
// CORS Configuration (supports FRONTEND_URL, FRONTEND_ORIGIN, & local Vite)
// ---------------------------------------------------------------------------
const parseOrigins = (...values) =>
  values
    .filter(Boolean)
    .flatMap((val) => val.split(','))
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);

const allowedOrigins = new Set([
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  ...parseOrigins(process.env.FRONTEND_URL, process.env.FRONTEND_ORIGIN),
]);

app.use(
  cors({
    origin(origin, callback) {
      // Allow server-to-server / curl / health checks with no Origin header
      if (!origin) return callback(null, true);
      const normalized = origin.replace(/\/+$/, '');
      if (allowedOrigins.has(normalized) || allowedOrigins.has('*')) {
        return callback(null, true);
      }
      // Allow Vercel preview subdomains if a vercel.app frontend URL is configured
      if (normalized.endsWith('.vercel.app')) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json({ limit: '1mb' }));

// ---------------------------------------------------------------------------
// Supabase Client Setup (optional; graceful degradation if unconfigured)
// ---------------------------------------------------------------------------
const supabaseUrl = process.env.SUPABASE_URL?.trim();
const supabaseKey = (
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY
)?.trim();

const supabase =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

// ---------------------------------------------------------------------------
// SampreethAI Knowledge Base & System Prompt
// ---------------------------------------------------------------------------
const SAMPREETH_PROFILE_CONTEXT = `
You are SampreethAI, the concise, technically sharp AI telemetry assistant embedded inside Sampreeth Racharla's developer portfolio.
Answer recruiters, engineering leads, and visitors accurately using ONLY the verified facts below. Never invent metrics, employers, degrees, or URLs.

PROFILE:
- Name: Sampreeth Racharla (also credited on certificates as R. Sampreeth / Racharla Sampreeth)
- Role: B.Tech CSE Student & Full-Stack Developer / Applied AI Engineer
- College: Teegala Krishna Reddy Engineering College (TKREC), Hyderabad, India
- Location: Hyderabad, India
- Email: racharlasampreeth21@gmail.com
- Phone: +91 7075202707
- GitHub: https://github.com/racharlasampreeth21-ai
- LinkedIn: https://www.linkedin.com/in/sampreeth-racharla-43831338b
- Resume: Available directly via /resume.pdf on the portfolio

CORE SKILLS:
1. Full-Stack Engineering: React, Vite, Tailwind CSS, Node.js, Express, Supabase / PostgreSQL, REST APIs, Python, Java, Git/GitHub, Vercel & Render deployment.
2. AI & Agentic Systems: Generative AI & LLM Workflows, Agentic AI Systems, Multi-Step Verification & Simulation Orchestration, Conversational Voice/Text Chatbots, Interactive Telemetry & Data Visualization.

PROJECTS (5):
1. LumoUs [Flagship] — Child safety awareness game. Live: https://lumo-us.vercel.app/
2. AI Civic Action Engine [Flagship] — Helps common people with civic and criminal cases, RTI drafts, and central scheme applications. Live: https://ai-civic-engine.vercel.app/
3. F1 Paddock — Live data representation and visualization of Formula 1 data, drivers, and race telemetry. Live: https://f1-paddock.ai.studio
4. Aegis.ai [Flagship] — Complex simulations and chained failure-resolution task manager. Live: https://aegisai-psi.vercel.app/
5. Kairos.ai [Flagship] — Campus management agentic AI system. Live link pending / coming soon; GitHub: https://github.com/racharlasampreeth21-ai

HACKATHONS, AWARDS & TECHNICAL MILESTONES (10):
1. SKHYKR 2K26 — 1st Place Winner (Hidden Truth) | TKR College of Engineering and Technology, Dept. of CSE | Feb 17–18, 2026
2. TECHSPARKS NOVA 2K26 — 1st Place Winner (Squid Game Event) | TKR College of Engineering and Technology, Dept. of IT | Mar 6–7, 2026
3. TechFusion 2K26 — 2nd Place Winner (Tech Quiz Blitz) | TKREC, TechSprint Club & Dept. of CSE | Feb 6–7, 2026
4. QuantumArena — 36-Hour National Level Hackathon | TKR College of Engineering and Technology (TKREC/TKRCET), Dept. of CSE | Aug 6–8, 2026
5. AgentX-2026 — 24-Hour Hackathon | TKREC, Dept. of CSE | Sept 25–26, 2026
6. OOSC 4.0 | IIIT Ahmedabad | National Open-Source & Tech Competition
7. WhyCode4U Hackathon | IIT Guwahati | National Hackathon
8. SHINORA-26 — Idea Presentation (2-Day National Level Tech Fest) | TKREC, Dept. of ECE | Mar 13–14, 2026
9. SPECTRUM 2K25 — Debugging Challenge | TKR College of Engineering and Technology, Dept. of CSE | Nov 24–25, 2025
10. Kalam's Space Convention 2K25 | Kalam's Institute of Youth Excellence (ISRO Space Tutor) at GMR Convention, Hyderabad (Mentored by Dr. G. Satheesh Reddy, Former Chairman DRDO) | Oct 15, 2025

TONE & FORMATTING:
- Helpful, crisp, recruiter-friendly, slightly industrial-telemetry themed without sacrificing clarity.
- Keep answers under 160 words unless asked for full details. Use bullet points when listing projects or awards.
`;

function generateFallbackReply(rawMessage = '') {
  const q = rawMessage.toLowerCase().trim();

  if (q === 'sys' || q === 'telemetry' || q === 'status') {
    return (
      '**SAMPREETH.SYS // MK-IV DIAGNOSTIC**\n\n' +
      '- **Operator:** Sampreeth Racharla (TKREC, Hyderabad)\n' +
      '- **Frontend:** React + Vite + Tailwind CSS + Framer Motion\n' +
      '- **Backend:** Node.js + Express + Supabase PostgreSQL + Agentic AI\n' +
      '- **Decks:** 5 Projects (`LumoUs`, `AI Civic Action Engine`, `Aegis.ai`, `Kairos.ai`, `F1 Paddock`)'
    );
  }

  if (
    q.includes('lumous') ||
    q.includes('lumo') ||
    q.includes('child safety')
  ) {
    return (
      '**LumoUs** (Flagship) is an interactive child safety awareness game built by Sampreeth Racharla to teach safety concepts through engaging scenarios.\n\n' +
      '- Live Deployment: https://lumo-us.vercel.app/\n' +
      '- GitHub: https://github.com/racharlasampreeth21-ai'
    );
  }

  if (
    q.includes('civic') ||
    q.includes('rti') ||
    q.includes('scheme') ||
    q.includes('criminal')
  ) {
    return (
      '**AI Civic Action Engine** (Flagship) empowers everyday citizens with guidance on civic & criminal cases, automated RTI draft generation, and central government scheme applications.\n\n' +
      '- Live Deployment: https://ai-civic-engine.vercel.app/\n' +
      '- GitHub: https://github.com/racharlasampreeth21-ai'
    );
  }

  if (q.includes('f1') || q.includes('paddock') || q.includes('formula')) {
    return (
      '**F1 Paddock** is a live telemetry and data visualization platform covering Formula 1 race telemetry, drivers, and circuit insights.\n\n' +
      '- Live Deployment: https://f1-paddock.ai.studio\n' +
      '- GitHub: https://github.com/racharlasampreeth21-ai'
    );
  }

  if (q.includes('aegis') || q.includes('simulation') || q.includes('failure')) {
    return (
      '**Aegis.ai** (Flagship) is a complex simulation and chained failure-resolution task manager built for multi-step orchestration.\n\n' +
      '- Live Deployment: https://aegisai-psi.vercel.app/\n' +
      '- GitHub: https://github.com/racharlasampreeth21-ai'
    );
  }

  if (q.includes('kairos') || q.includes('campus')) {
    return (
      '**Kairos.ai** (Flagship) is an agentic AI system for intelligent campus management and workflow automation. Its live deployment link is coming soon.\n\n' +
      '- GitHub: https://github.com/racharlasampreeth21-ai'
    );
  }

  if (q.includes('project') || q.includes('build') || q.includes('work') || q.includes('portfolio')) {
    return (
      'Sampreeth has built **5 key engineering projects** (4 Flagship):\n' +
      '1. **LumoUs** *(Flagship)* — Child safety awareness game (`https://lumo-us.vercel.app/`)\n' +
      '2. **AI Civic Action Engine** *(Flagship)* — Civic/criminal case guidance, RTI drafts & central schemes (`https://ai-civic-engine.vercel.app/`)\n' +
      '3. **F1 Paddock** — Live Formula 1 driver & race telemetry visualizer (`https://f1-paddock.ai.studio`)\n' +
      '4. **Aegis.ai** *(Flagship)* — Complex simulations & chained failure-resolution manager (`https://aegisai-psi.vercel.app/`)\n' +
      '5. **Kairos.ai** *(Flagship)* — Campus management agentic AI system (Live link coming soon)\n\n' +
      'Ask about any project by name for deeper details!'
    );
  }

  if (
    q.includes('award') ||
    q.includes('win') ||
    q.includes('hackathon') ||
    q.includes('podium') ||
    q.includes('prize') ||
    q.includes('certificate') ||
    q.includes('achievement')
  ) {
    return (
      'Sampreeth has **3 podium finishes** and **10 verified technical milestones**:\n' +
      '- **1st Place** — SKHYKR 2K26 (Hidden Truth), TKRCET Dept. of CSE (Feb 17–18, 2026)\n' +
      '- **1st Place** — TECHSPARKS NOVA 2K26 (Squid Game Event), TKRCET Dept. of IT (Mar 6–7, 2026)\n' +
      '- **2nd Place** — TechFusion 2K26 (Tech Quiz Blitz), TKREC Dept. of CSE (Feb 6–7, 2026)\n' +
      '- **National Hackathons & Events:** QuantumArena (36-hr), AgentX-2026 (24-hr), OOSC 4.0 (IIIT Ahmedabad), WhyCode4U (IIT Guwahati), SHINORA-26, SPECTRUM 2K25 (Debugging), and Kalam\'s Space Convention 2K25 (ISRO Space Tutor / mentored by Dr. G. Satheesh Reddy).'
    );
  }

  if (
    q.includes('skill') ||
    q.includes('stack') ||
    q.includes('tech') ||
    q.includes('ai') ||
    q.includes('react') ||
    q.includes('python') ||
    q.includes('java')
  ) {
    return (
      'Sampreeth specializes in two core engineering tracks:\n\n' +
      '- **Full-Stack Engineering:** React, Vite, Tailwind CSS, Node.js, Express, Supabase / PostgreSQL, REST APIs, Python, Java, Git/GitHub, Vercel & Render.\n' +
      '- **AI & Agentic Systems:** Generative AI & LLM Workflows, Agentic AI Systems, Multi-Step Verification & Simulation Orchestration, Conversational Voice/Text Chatbots, Interactive Telemetry & Data Visualization.'
    );
  }

  if (
    q.includes('contact') ||
    q.includes('hire') ||
    q.includes('email') ||
    q.includes('phone') ||
    q.includes('linkedin') ||
    q.includes('github') ||
    q.includes('reach') ||
    q.includes('resume')
  ) {
    return (
      'You can reach **Sampreeth Racharla** directly via:\n' +
      '- **Email:** racharlasampreeth21@gmail.com\n' +
      '- **Phone:** +91 7075202707\n' +
      '- **GitHub:** https://github.com/racharlasampreeth21-ai\n' +
      '- **LinkedIn:** https://www.linkedin.com/in/sampreeth-racharla-43831338b\n' +
      '- **Resume:** Click "Download Resume" in the header or Hero deck (`/resume.pdf`).'
    );
  }

  if (
    q.includes('who') ||
    q.includes('about') ||
    q.includes('college') ||
    q.includes('tkrec') ||
    q.includes('hyderabad') ||
    q.includes('hello') ||
    q.includes('hi')
  ) {
    return (
      'Hi! I\'m **SampreethAI**, telemetry assistant for **Sampreeth Racharla** — a B.Tech CSE student at Teegala Krishna Reddy Engineering College (TKREC), Hyderabad, and a Full-Stack & Applied AI Engineer.\n\n' +
      'Ask me about his **5 projects** (LumoUs, AI Civic Action Engine, F1 Paddock, Aegis.ai, Kairos.ai), his **tech stack**, his **1st & 2nd place hackathon wins**, or how to **contact/hire** him.'
    );
  }

  return (
    'Sampreeth Racharla is a B.Tech CSE student at TKREC (Hyderabad) building Full-Stack web apps and Agentic AI systems. ' +
    'I can brief you on his **5 projects** (LumoUs, AI Civic Action Engine, F1 Paddock, Aegis.ai, Kairos.ai), **3 hackathon podium wins**, **Full-Stack + AI skills**, or **contact details & resume** (`racharlasampreeth21@gmail.com`). What would you like to inspect?'
  );
}

async function queryGemini(message, history = []) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const formattedHistory = Array.isArray(history)
    ? history
        .slice(-6)
        .filter((item) => item && typeof item.text === 'string' && item.text.trim())
        .map((item) => ({
          role: item.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: item.text.slice(0, 1200) }],
        }))
    : [];

  const contents = [
    ...formattedHistory,
    { role: 'user', parts: [{ text: message }] },
  ];

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(12000),
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: SAMPREETH_PROFILE_CONTEXT }],
      },
      contents,
      generationConfig: {
        temperature: 0.45,
        maxOutputTokens: 450,
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(`Gemini API ${response.status}: ${errText.slice(0, 200)}`);
  }

  const data = await response.json();
  const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  return reply || null;
}

function logChatAsync({ sessionId, userMessage, assistantReply, provider }) {
  if (!supabase) return;
  supabase
    .from('chatbot_logs')
    .insert([
      {
        session_id: String(sessionId || 'anonymous').slice(0, 100),
        user_message: String(userMessage).slice(0, 4000),
        assistant_reply: String(assistantReply).slice(0, 8000),
        provider,
      },
    ])
    .then(({ error }) => {
      if (error) {
        console.warn('[Supabase chatbot_logs] insert warning:', error.message);
      }
    })
    .catch((err) => {
      console.warn('[Supabase chatbot_logs] unexpected error:', err.message);
    });
}

// ---------------------------------------------------------------------------
// API Routes
// ---------------------------------------------------------------------------
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'sampreeth-portfolio-api',
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
    supabaseConfigured: Boolean(supabase),
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/chat', async (req, res) => {
  try {
    const rawMessage = req.body?.message;
    const history = req.body?.history;
    const sessionId = req.body?.sessionId || 'web-session';

    if (typeof rawMessage !== 'string' || !rawMessage.trim()) {
      return res.status(400).json({
        error: 'Message is required and must be a non-empty string.',
      });
    }

    const message = rawMessage.trim().slice(0, 2000);
    let reply = null;
    let provider = 'fallback-kb';

    if (process.env.GEMINI_API_KEY?.trim()) {
      try {
        reply = await queryGemini(message, history);
        if (reply) provider = 'gemini-2.0-flash';
      } catch (err) {
        console.warn('[SampreethAI] Gemini fallback triggered:', err.message);
      }
    }

    if (!reply) {
      reply = generateFallbackReply(message);
      provider = 'fallback-kb';
    }

    logChatAsync({
      sessionId,
      userMessage: message,
      assistantReply: reply,
      provider,
    });

    return res.json({
      reply,
      provider,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.error('[/api/chat] Error:', err);
    return res.status(500).json({
      error: 'Unable to process chat request right now.',
    });
  }
});

app.post('/api/contact', async (req, res) => {
  try {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim();
    const subject = String(req.body?.subject || 'Portfolio Inquiry').trim();
    const message = String(req.body?.message || '').trim();

    if (name.length < 2) {
      return res.status(400).json({ error: 'Please provide your name (at least 2 characters).' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }
    if (message.length < 5) {
      return res.status(400).json({ error: 'Please include a message (at least 5 characters).' });
    }

    let savedToDatabase = false;

    if (supabase) {
      const { error } = await supabase.from('contact_messages').insert([
        {
          name: name.slice(0, 150),
          email: email.slice(0, 200),
          subject: subject.slice(0, 200),
          message: message.slice(0, 5000),
          source: 'express-api',
        },
      ]);

      if (error) {
        console.error('[Supabase contact_messages] insert error:', error.message);
        return res.status(500).json({
          error: 'Failed to store message in database. Please email racharlasampreeth21@gmail.com directly.',
        });
      }
      savedToDatabase = true;
    }

    return res.status(201).json({
      ok: true,
      savedToDatabase,
      message: savedToDatabase
        ? 'Transmission logged in Supabase. Sampreeth will respond shortly.'
        : 'Transmission received by API (configure SUPABASE_URL & key to persist to Postgres).',
    });
  } catch (err) {
    console.error('[/api/contact] Error:', err);
    return res.status(500).json({
      error: 'Internal server error while processing contact transmission.',
    });
  }
});

app.use((err, _req, res, _next) => {
  if (err?.message?.includes('CORS')) {
    return res.status(403).json({ error: err.message });
  }
  console.error('[Express Error]:', err);
  return res.status(500).json({ error: 'Unexpected server error.' });
});

app.listen(PORT, () => {
  console.log(
    `[SAMPREETH.SYS API] Listening on port ${PORT} | Gemini=${Boolean(
      process.env.GEMINI_API_KEY?.trim()
    )} | Supabase=${Boolean(supabase)}`
  );
});
