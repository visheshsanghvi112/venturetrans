"use client";

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageCircle, X, Send, Loader2, Bot, User,
  ArrowRight, RotateCcw, ChevronDown, Sparkles,
  Minimize2, Maximize2,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';

// ─── Types ────────────────────────────────────────────────────────────────────

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  error?: boolean;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const WELCOME: Message = {
  id: 'welcome',
  role: 'assistant',
  content: "Hey — I'm Vance, Trans-Venture's AI advisor. Ask me anything about M&A, GCC setup, fundraising, or growth strategy. What's on your mind?",
  timestamp: new Date(),
};

const CHIPS = [
  { label: 'M&A Advisory',    q: 'How does Trans-Venture help with M&A exits?' },
  { label: 'GCC Setup',       q: 'What does setting up a GCC involve?' },
  { label: 'Fundraising',     q: 'How can Trans-Venture help me raise capital?' },
  { label: 'Growth Strategy', q: 'What does your growth advisory actually look like?' },
];

function uid() { return Math.random().toString(36).slice(2, 9); }
function fmt(d: Date) { return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); }

// ─── Typing indicator ─────────────────────────────────────────────────────────

function TypingDots() {
  return (
    <div className="flex items-center gap-[3px] px-0.5 py-1">
      {[0, 1, 2].map(i => (
        <motion.span
          key={i}
          className="w-[5px] h-[5px] rounded-full bg-muted-foreground/50 block"
          animate={{ y: [0, -3, 0], opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.16, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

// ─── Single message ───────────────────────────────────────────────────────────

function Bubble({ msg }: { msg: Message }) {
  const isUser = msg.role === 'user';
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`flex gap-2.5 ${isUser ? 'flex-row-reverse' : 'flex-row'} items-end`}
    >
      {/* Avatar */}
      <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mb-0.5 ring-2 ${
        isUser
          ? 'bg-primary text-primary-foreground ring-primary/10'
          : 'bg-gradient-to-br from-accent to-accent-secondary text-white ring-accent/10'
      }`}>
        {isUser ? <User size={9} /> : <Bot size={9} />}
      </div>

      <div className={`flex flex-col gap-1 max-w-[80%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div className={`px-4 py-2.5 text-[13px] leading-relaxed shadow-sm ${
          isUser
            ? 'bg-accent text-accent-foreground rounded-2xl rounded-br-sm'
            : msg.error
            ? 'bg-destructive/10 text-destructive border border-destructive/20 rounded-2xl rounded-bl-sm'
            : 'bg-card border border-border/85 text-foreground rounded-2xl rounded-bl-sm backdrop-blur-md'
        }`}>
          {isUser ? (
            <p className="whitespace-pre-wrap">{msg.content}</p>
          ) : (
            <div className="prose prose-sm max-w-none text-inherit
              [&>p]:mb-1.5 [&>p:last-child]:mb-0
              [&>ul]:mt-1 [&>ul]:mb-1.5 [&>ul]:pl-4 [&>ul]:space-y-0.5
              [&>ol]:mt-1 [&>ol]:mb-1.5 [&>ol]:pl-4
              [&>li]:text-[13px]
              [&>h3]:text-[12px] [&>h3]:font-bold [&>h3]:mb-1 [&>h3]:mt-2 [&>h3]:uppercase [&>h3]:tracking-wide
              [&>strong]:font-semibold
              [&>hr]:my-2 [&>hr]:border-border/40
              [&>blockquote]:border-l-2 [&>blockquote]:border-accent/40 [&>blockquote]:pl-3 [&>blockquote]:italic [&>blockquote]:text-muted-foreground
            ">
              <ReactMarkdown>{msg.content}</ReactMarkdown>
            </div>
          )}
        </div>
        <span className="text-[9px] text-muted-foreground/35 px-1 font-mono tracking-wider">{fmt(msg.timestamp)}</span>
      </div>
    </motion.div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function ChatWidget() {
  const [open, setOpen]           = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [messages, setMessages]   = useState<Message[]>([WELCOME]);
  const [input, setInput]         = useState('');
  const [loading, setLoading]     = useState(false);
  const [showChips, setShowChips] = useState(true);
  const [unread, setUnread]       = useState(0);
  const [atBottom, setAtBottom]   = useState(true);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef  = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Clear unread on open
  useEffect(() => { if (open) setUnread(0); }, [open]);

  // Scroll to bottom
  const scrollToBottom = useCallback(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (atBottom) scrollToBottom();
  }, [messages, loading, atBottom, scrollToBottom]);

  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setAtBottom(el.scrollHeight - el.scrollTop - el.clientHeight < 60);
  };

  // Focus on open
  useEffect(() => {
    if (open && !collapsed) setTimeout(() => inputRef.current?.focus(), 200);
  }, [open, collapsed]);

  // ── Send ─────────────────────────────────────────────────────────────────────

  const send = useCallback(async (text: string) => {
    const t = text.trim();
    if (!t || loading) return;

    setShowChips(false);
    setInput('');
    setAtBottom(true);

    const userMsg: Message = { id: uid(), role: 'user', content: t, timestamp: new Date() };
    const next = [...messages, userMsg];
    setMessages(next);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.map(m => ({ role: m.role, content: m.content })) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');

      setMessages(prev => [...prev, {
        id: uid(), role: 'assistant', content: data.reply, timestamp: new Date(),
      }]);
      if (!open) setUnread(n => n + 1);
    } catch (err: any) {
      setMessages(prev => [...prev, {
        id: uid(), role: 'assistant',
        content: err.message || 'Something went wrong. Please try again.',
        timestamp: new Date(), error: true,
      }]);
    } finally {
      setLoading(false);
    }
  }, [loading, messages, open]);

  const reset = () => { setMessages([WELCOME]); setShowChips(true); setInput(''); };

  // ── Render ───────────────────────────────────────────────────────────────────

  return (
    <div className="fixed bottom-6 right-6 z-[200] flex flex-col items-end gap-3 select-none">

      {/* ── Panel ─────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className="relative w-[360px] sm:w-[400px] flex flex-col rounded-2xl overflow-hidden border border-border/80 bg-background shadow-[0_24px_64px_-8px_rgba(0,0,0,0.22),0_0_0_1px_rgba(0,0,0,0.03)]"
            style={{ maxHeight: 'min(600px, calc(100dvh - 110px))' }}
          >

            {/* Ambient glow top */}
            <div className="pointer-events-none absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-accent/5 to-transparent z-0" />

            {/* ── Header ──────────────────────────────────────────────────── */}
            <div className="relative z-10 flex items-center justify-between px-4 py-3.5 border-b border-border/60 bg-background/95 backdrop-blur-xl shrink-0">
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div className="relative shrink-0">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-accent-secondary flex items-center justify-center shadow-sm">
                    <Sparkles size={15} className="text-white" />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-background shadow-sm" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-[13px] font-bold text-foreground leading-none">Vance</p>
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-accent bg-accent/8 border border-accent/15 px-1.5 py-0.5 rounded-full">AI</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-0.5 font-mono">
                    {loading ? (
                      <span className="flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-accent animate-pulse inline-block" />
                        Thinking...
                      </span>
                    ) : 'Trans-Venture Advisor · Online'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-0.5">
                <button onClick={reset} title="New chat"
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer">
                  <RotateCcw size={12} />
                </button>
                <button onClick={() => setCollapsed(c => !c)} title={collapsed ? 'Expand' : 'Minimize'}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer">
                  {collapsed ? <Maximize2 size={12} /> : <Minimize2 size={12} />}
                </button>
                <button onClick={() => setOpen(false)} title="Close"
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer">
                  <X size={13} />
                </button>
              </div>
            </div>

            {/* ── Body (collapsible) ───────────────────────────────────────── */}
            <AnimatePresence initial={false}>
              {!collapsed && (
                <motion.div
                  key="body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: 'easeInOut' }}
                  className="flex flex-col min-h-0 overflow-hidden"
                  style={{ maxHeight: 'calc(min(600px, calc(100dvh - 110px)) - 60px)' }}
                >

                  {/* Messages */}
                  <div
                    ref={scrollRef}
                    onScroll={onScroll}
                    className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-0"
                    style={{ minHeight: 220 }}
                  >
                    {messages.map(m => <Bubble key={m.id} msg={m} />)}

                    {/* Typing */}
                    <AnimatePresence>
                      {loading && (
                        <motion.div
                          key="typing"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="flex gap-2 items-end"
                        >
                          <div className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center shrink-0 mb-0.5 ring-1 ring-accent/20">
                            <Bot size={10} />
                          </div>
                          <div className="bg-secondary border border-border/60 rounded-2xl rounded-bl-[4px] px-3.5 py-2.5">
                            <TypingDots />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <div ref={bottomRef} />
                  </div>

                  {/* Scroll to bottom */}
                  <AnimatePresence>
                    {!atBottom && (
                      <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        onClick={scrollToBottom}
                        className="absolute bottom-[72px] right-4 w-7 h-7 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform z-20"
                      >
                        <ChevronDown size={13} />
                      </motion.button>
                    )}
                  </AnimatePresence>

                  {/* Quick chips */}
                  <AnimatePresence>
                    {showChips && !loading && (
                      <motion.div
                        initial={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.15 }}
                        className="px-4 pb-3 shrink-0 overflow-hidden border-t border-border/40 pt-3"
                      >
                        <p className="type-eyebrow mb-2.5">Quick topics</p>
                        <div className="flex flex-wrap gap-1.5">
                          {CHIPS.map(c => (
                            <button
                              key={c.label}
                              onClick={() => send(c.q)}
                              className="inline-flex items-center gap-1 text-[11px] font-medium text-foreground bg-secondary hover:bg-muted border border-border/60 hover:border-accent/30 rounded-full px-3 py-1.5 transition-all duration-150 cursor-pointer group"
                            >
                              {c.label}
                              <ArrowRight size={9} className="text-muted-foreground group-hover:text-accent transition-colors" />
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Input */}
                  <div className="px-3 py-3 border-t border-border/60 bg-secondary/30 shrink-0">
                    <form
                      onSubmit={e => { e.preventDefault(); send(input); }}
                      className="flex items-center gap-2"
                    >
                      <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input); } }}
                        placeholder="Ask Vance anything..."
                        disabled={loading}
                        maxLength={1000}
                        className="flex-1 bg-background border border-border/70 rounded-xl px-3.5 py-2.5 text-[13px] text-foreground placeholder:text-muted-foreground/50 outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/10 transition-all disabled:opacity-50 min-w-0 font-sans"
                      />
                      <motion.button
                        type="submit"
                        disabled={loading || !input.trim()}
                        whileTap={{ scale: 0.9 }}
                        className="w-9 h-9 rounded-xl bg-accent text-accent-foreground flex items-center justify-center shrink-0 hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm shadow-accent/20"
                      >
                        {loading ? <Loader2 size={13} className="animate-spin" /> : <Send size={12} />}
                      </motion.button>
                    </form>

                    {/* Footer line */}
                    <p className="text-[9px] text-muted-foreground/35 text-center mt-2 font-mono tracking-wide">
                      Vance · Trans-Venture AI · Responses are informational only
                    </p>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── FAB ───────────────────────────────────────────────────────────── */}
      <motion.button
        onClick={() => { setOpen(o => !o); setCollapsed(false); }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex items-center gap-2.5 bg-primary text-primary-foreground pl-4 pr-5 py-3.5 rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.2)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.28)] transition-shadow duration-300 cursor-pointer"
        aria-label={open ? 'Close chat' : 'Chat with Vance'}
      >
        {/* Pulse — only when closed */}
        {!open && (
          <>
            <span className="absolute inset-0 rounded-full animate-ping bg-accent/20 pointer-events-none" />
            <span className="absolute inset-0 rounded-full animate-pulse bg-accent/5 pointer-events-none" />
          </>
        )}

        {/* Unread badge */}
        <AnimatePresence>
          {unread > 0 && !open && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute -top-1.5 -right-1 w-5 h-5 rounded-full bg-destructive text-white text-[10px] font-bold flex items-center justify-center shadow-sm"
            >
              {unread}
            </motion.span>
          )}
        </AnimatePresence>

        {/* Icon swap */}
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.12 }}>
              <X size={17} />
            </motion.span>
          ) : (
            <motion.span key="msg" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.12 }}>
              <MessageCircle size={17} />
            </motion.span>
          )}
        </AnimatePresence>

        <span className="text-[13px] font-semibold tracking-wide">
          {open ? 'Close' : 'Ask Vance'}
        </span>
      </motion.button>
    </div>
  );
}
