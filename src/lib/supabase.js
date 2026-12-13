import { createClient } from '@supabase/supabase-js';
import { CREDENTIALS, PROFILE, PROJECTS, SKILL_TRACKS } from '../data/portfolioData';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

const rawApiBase = import.meta.env.VITE_API_BASE_URL?.trim() || '';
export const API_BASE_URL = rawApiBase.replace(/\/+$/, '');

function buildClientFallbackReply(rawMessage = '') {
  const q = rawMessage.toLowerCase().trim();

  if (q === 'sys' || q === 'telemetry' || q === 'status') {
    return (
      '**SAMPREETH.SYS // MK-IV DIAGNOSTIC**\n\n' +
      '• **Operator:** Sampreeth Racharla (TKREC, Hyderabad)\n' +
      '• **Chassis:** React + Vite + Tailwind CSS + Framer Motion\n' +
      '• **Backend:** Node.js + Express + Supabase PostgreSQL + Agentic AI\n' +
      '• **Decks:** 5 Projects (`LumoUs`, `AI Civic Action Engine`, `Aegis.ai`, `Kairos.ai`, `F1 Paddock`)'
    );
  }

  if (q.includes('lumous') || q.includes('lumo') || q.includes('child')) {
    const p = PROJECTS.find((item) => item.slug === 'lumous');
    return `**${p.title}** *(Flagship)* — ${p.summary}\n\n• Live: ${p.liveUrl}\n• GitHub: ${p.githubUrl}`;
  }

  if (q.includes('civic') || q.includes('rti') || q.includes('scheme') || q.includes('criminal')) {
    const p = PROJECTS.find((item) => item.slug === 'ai-civic-action-engine');
    return `**${p.title}** *(Flagship)* — ${p.summary}\n\n• Live: ${p.liveUrl}\n• GitHub: ${p.githubUrl}`;
  }

  if (q.includes('f1') || q.includes('paddock') || q.includes('formula')) {
    const p = PROJECTS.find((item) => item.slug === 'f1-paddock');
    return `**${p.title}** — ${p.summary}\n\n• Live: ${p.liveUrl}\n• GitHub: ${p.githubUrl}`;
  }

  if (q.includes('aegis') || q.includes('simulation') || q.includes('failure')) {
    const p = PROJECTS.find((item) => item.slug === 'aegis-ai');
    return `**${p.title}** *(Flagship)* — ${p.summary}\n\n• Live: ${p.liveUrl}\n• GitHub: ${p.githubUrl}`;
  }

  if (q.includes('kairos') || q.includes('campus')) {
    const p = PROJECTS.find((item) => item.slug === 'kairos-ai');
    return `**${p.title}** *(Flagship)* — ${p.summary}\n\n• Status: Live Link Coming Soon\n• GitHub: ${p.githubUrl}`;
  }

  if (q.includes('project') || q.includes('build') || q.includes('flagship')) {
    const list = PROJECTS.map(
      (p, idx) =>
        `${idx + 1}. **${p.title}**${p.flagship ? ' *(Flagship)*' : ''} — ${p.category} (${p.liveUrl || 'Link Coming Soon'})`
    ).join('\n');
    return `Sampreeth has shipped **${PROJECTS.length} core engineering projects**:\n\n${list}`;
  }

  if (
    q.includes('win') ||
    q.includes('award') ||
    q.includes('hackathon') ||
    q.includes('podium') ||
    q.includes('credential') ||
    q.includes('certificate')
  ) {
    const podiums = CREDENTIALS.filter((c) => c.tier === 'podium')
      .map((c) => `• **${c.badge}**: ${c.title} (${c.date})`)
      .join('\n');
    return (
      `Sampreeth holds **3 podium finishes** and **10 verified technical milestones**:\n\n${podiums}\n\n` +
      `Plus national hackathons & conventions at **IIIT Ahmedabad (OOSC 4.0)**, **IIT Guwahati (WhyCode4U)**, **QuantumArena (36h)**, **AgentX-2026 (24h)**, **SHINORA-26**, **SPECTRUM 2K25**, and **Kalam's Space Convention 2K25** (ISRO Space Tutor / mentored by Dr. G. Satheesh Reddy).`
    );
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('ai')) {
    return SKILL_TRACKS.map(
      (track) => `**${track.title}:** ${track.skills.join(', ')}`
    ).join('\n\n');
  }

  if (
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('phone') ||
    q.includes('hire') ||
    q.includes('linkedin') ||
    q.includes('github') ||
    q.includes('resume')
  ) {
    return (
      `Connect with **${PROFILE.name}**:\n` +
      `• Email: ${PROFILE.email}\n` +
      `• Phone: ${PROFILE.phone}\n` +
      `• GitHub: ${PROFILE.github}\n` +
      `• LinkedIn: ${PROFILE.linkedin}\n` +
      `• Resume: ${PROFILE.resumeUrl}`
    );
  }

  return (
    `I'm **SampreethAI** (local telemetry mode). **${PROFILE.name}** is a ${PROFILE.role} at ${PROFILE.college} in ${PROFILE.location}.\n\n` +
    `Ask me about his **5 projects** (LumoUs, AI Civic Action Engine, Aegis.ai, Kairos.ai, F1 Paddock), **3 hackathon podium wins**, **Full-Stack & AI skills**, or **contact details**.`
  );
}

export async function sendChatMessage({ message, history = [], sessionId = 'web-session' }) {
  const endpoint = API_BASE_URL ? `${API_BASE_URL}/api/chat` : '/api/chat';

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({ message, history, sessionId }),
    });

    if (response.ok) {
      const data = await response.json();
      if (data?.reply) {
        return {
          reply: data.reply,
          provider: data.provider || 'api',
          mode: 'online',
        };
      }
    }
  } catch {
    // Graceful fallback when Express API is offline or unreachable
  }

  const fallbackReply = buildClientFallbackReply(message);

  if (supabase) {
    supabase
      .from('chatbot_logs')
      .insert([
        {
          session_id: sessionId,
          user_message: message.slice(0, 4000),
          assistant_reply: fallbackReply.slice(0, 8000),
          provider: 'client-fallback-kb',
        },
      ])
      .then(() => {})
      .catch(() => {});
  }

  return {
    reply: fallbackReply,
    provider: 'client-fallback-kb',
    mode: 'offline-resilient',
  };
}

export async function submitContactMessage({ name, email, subject, message }) {
  const payload = {
    name: name.trim(),
    email: email.trim(),
    subject: (subject || 'Portfolio Inquiry').trim(),
    message: message.trim(),
  };

  const endpoint = API_BASE_URL ? `${API_BASE_URL}/api/contact` : '/api/contact';

  // 1. Try Express Backend API first
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(9000),
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      const data = await response.json();
      return {
        ok: true,
        channel: data.savedToDatabase ? 'api-supabase' : 'api-acknowledged',
        message:
          data.message ||
          'Transmission confirmed. Sampreeth will respond shortly.',
      };
    }

    if (response.status >= 400 && response.status < 500) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || 'Please verify all required contact fields.');
    }
  } catch (err) {
    if (err.message && err.message.includes('Please')) {
      throw err;
    }
  }

  // 2. Fallback: Direct Supabase insert if frontend env vars are configured
  if (supabase) {
    const { error } = await supabase.from('contact_messages').insert([
      {
        ...payload,
        source: 'client-supabase-fallback',
      },
    ]);

    if (!error) {
      return {
        ok: true,
        channel: 'supabase-direct',
        message: 'Transmission persisted directly to Supabase. Sampreeth will respond soon.',
      };
    }
  }

  // 3. Offline Resilience: Store local draft receipt so the visitor never hits a dead end
  try {
    const existing = JSON.parse(localStorage.getItem('sampreeth_contact_outbox') || '[]');
    existing.unshift({ ...payload, savedAt: new Date().toISOString() });
    localStorage.setItem('sampreeth_contact_outbox', JSON.stringify(existing.slice(0, 10)));
  } catch {
    // Ignore storage quota issues
  }

  return {
    ok: true,
    channel: 'local-queued',
    message:
      'API is currently offline — your message was queued locally. You can also click "Open Email Client" below for instant delivery.',
  };
}
