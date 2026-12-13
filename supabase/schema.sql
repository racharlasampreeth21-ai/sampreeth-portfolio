-- ============================================================================
-- Sampreeth Racharla Portfolio — Supabase PostgreSQL Schema
-- ============================================================================
-- Run this script in your Supabase project's SQL Editor.
-- Creates contact_messages and chatbot_logs tables with RLS enabled and
-- public insert policies for portfolio submissions & SampreethAI telemetry.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Contact Messages Table
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL CHECK (char_length(trim(name)) > 0),
  email TEXT NOT NULL CHECK (char_length(trim(email)) > 2),
  subject TEXT DEFAULT 'Portfolio Inquiry',
  message TEXT NOT NULL CHECK (char_length(trim(message)) > 0),
  source TEXT DEFAULT 'portfolio-web',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. SampreethAI Chatbot Logs Table
CREATE TABLE IF NOT EXISTS public.chatbot_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id TEXT NOT NULL DEFAULT 'anonymous',
  user_message TEXT NOT NULL,
  assistant_reply TEXT NOT NULL,
  provider TEXT NOT NULL DEFAULT 'fallback-kb',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Helpful indexes for reviewing recent activity
CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at
  ON public.contact_messages (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_chatbot_logs_created_at
  ON public.chatbot_logs (created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chatbot_logs ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if re-running script cleanly
DROP POLICY IF EXISTS "Allow public insert on contact_messages" ON public.contact_messages;
DROP POLICY IF EXISTS "Allow public insert on chatbot_logs" ON public.chatbot_logs;

-- Public Insert Policies (allows anon client or API inserts without exposing reads)
CREATE POLICY "Allow public insert on contact_messages"
  ON public.contact_messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow public insert on chatbot_logs"
  ON public.chatbot_logs
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
