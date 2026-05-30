"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Loader2, Sparkles, AlertCircle, TrendingUp, Cpu, Shield, Globe } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { SpotlightCard } from './SpotlightCard';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

interface LoadingStep {
  text: string;
  progress: number;
}

const loadingSteps: LoadingStep[] = [
  { text: 'Initiating operational diagnostic sequence...', progress: 20 },
  { text: 'Auditing technology stack integration depth...', progress: 40 },
  { text: 'Modeling buy-side exit multiple comparables...', progress: 60 },
  { text: 'Evaluating GCC offshore capability indicators...', progress: 80 },
  { text: 'Compiling executive boardroom summary...', progress: 100 }
];

export default function PitchEvaluator() {
  const [pitch, setPitch] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [displayedFeedback, setDisplayedFeedback] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [chartData, setChartData] = useState<any[]>([]);

  // Typewriter streaming effect for feedback markdown
  useEffect(() => {
    if (!feedback) {
      setDisplayedFeedback('');
      return;
    }

    let index = 0;
    setDisplayedFeedback('');
    
    const interval = setInterval(() => {
      setDisplayedFeedback((prev) => {
        const nextChunk = feedback.slice(index, index + 6);
        index += 6;
        if (index >= feedback.length) {
          clearInterval(interval);
          return feedback;
        }
        return prev + nextChunk;
      });
    }, 12);

    return () => clearInterval(interval);
  }, [feedback]);

  // Real-time keyword analysis for Recharts
  const analyzePitchMetrics = (text: string) => {
    const t = text.toLowerCase();
    let techMoat = 5;
    let tamScale = 5;
    let exitReadiness = 5;
    let capitalSynergy = 5;
    let gccEfficiency = 5;

    // Tech Moat
    if (t.includes('ai') || t.includes('intelligence') || t.includes('machine learning')) techMoat += 3;
    if (t.includes('blockchain') || t.includes('crypto') || t.includes('decentralized')) techMoat += 2;
    if (t.includes('saas') || t.includes('platform') || t.includes('proprietary')) techMoat += 2;
    if (t.includes('custom') || t.includes('consulting')) techMoat -= 1;

    // TAM Scale
    if (t.includes('global') || t.includes('world') || t.includes('scale') || t.includes('cross-border')) tamScale += 3;
    if (t.includes('enterprise') || t.includes('b2b') || t.includes('saas')) tamScale += 2;
    if (t.includes('local') || t.includes('retail') || t.includes('small')) tamScale -= 2;

    // Exit Readiness
    if (t.includes('revenue') || t.includes('profitable') || t.includes('ebitda') || t.includes('scale')) exitReadiness += 3;
    if (t.includes('m&a') || t.includes('exit') || t.includes('acquire')) exitReadiness += 2;

    // Capital Synergy
    if (t.includes('funding') || t.includes('raise') || t.includes('investor') || t.includes('capital')) capitalSynergy += 3;
    if (t.includes('synergy') || t.includes('partner') || t.includes('alliance')) capitalSynergy += 1;

    // GCC Efficiency
    if (t.includes('gcc') || t.includes('offshore') || t.includes('india') || t.includes('talent')) gccEfficiency += 4;
    if (t.includes('remote') || t.includes('hybrid') || t.includes('scale')) gccEfficiency += 1;

    const clamp = (val: number) => Math.max(3, Math.min(10, val));
    return [
      { subject: 'Tech Moat', value: clamp(techMoat), fullMark: 10 },
      { subject: 'TAM Scale', value: clamp(tamScale), fullMark: 10 },
      { subject: 'Exit Readiness', value: clamp(exitReadiness), fullMark: 10 },
      { subject: 'Capital Synergy', value: clamp(capitalSynergy), fullMark: 10 },
      { subject: 'GCC Efficiency', value: clamp(gccEfficiency), fullMark: 10 },
    ];
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pitch.trim()) return;

    setLoading(true);
    setLoadingStep(0);
    setError(null);
    setFeedback(null);
    setDisplayedFeedback('');

    // Dynamic metrics calculated immediately
    const computedMetrics = analyzePitchMetrics(pitch);
    setChartData(computedMetrics);

    // Simulate progress log sequence
    const interval = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev >= loadingSteps.length - 1) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 1100);

    try {
      const response = await fetch('/api/pitch-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pitch }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Something went wrong');
      
      // Delay response slightly to guarantee beautiful visual simulation sequence
      setTimeout(() => {
        setFeedback(data.feedback);
        setLoading(false);
        clearInterval(interval);
      }, 5500);

    } catch (err: any) {
      setError(err.message);
      setLoading(false);
      clearInterval(interval);
    }
  };

  return (
    <section id="pitch-ai" className="py-24 bg-brand-secondary border-t border-border-light text-foreground transition-colors duration-300 overflow-hidden relative">
      {/* Muted background architectural line */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-[1500px] mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-secondary text-muted-foreground border border-border text-[10px] uppercase tracking-[0.2em] font-bold mb-6">
            Advisory Diagnostics
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-light mb-6 tracking-tight text-foreground">
            Evaluate Your Transaction Synergy
          </h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto font-light leading-relaxed">
            Submit your operational metrics or corporate description. Our advisory framework maps your capability indicators against current private equity multiple metrics.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Panel: Pitch Input */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="bg-card/50 backdrop-blur-xl border border-border/80 rounded-2xl p-8 flex-grow flex flex-col justify-between shadow-sm">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-foreground">
                      Operational Narrative
                    </label>
                    <span className="text-[9px] font-mono text-muted-foreground/60 font-bold uppercase tracking-wide">Recommended: 100 - 300 words</span>
                  </div>
                  <textarea
                    value={pitch}
                    onChange={(e) => setPitch(e.target.value)}
                    placeholder="Describe your tech business model, revenue scale, core technology stack (e.g. SAP/Snowflake/AI), global clients, and if you seek M&A advisory or offshore GCC setup support..."
                    className="w-full bg-secondary/30 border border-border/85 focus:border-accent/50 rounded-xl p-5 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-4 focus:ring-accent/5 min-h-[240px] transition-all text-sm leading-relaxed font-sans"
                    disabled={loading}
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={loading || !pitch.trim()}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full bg-primary hover:opacity-95 text-primary-foreground disabled:opacity-40 disabled:cursor-not-allowed font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-2.5 shadow-md hover:shadow-lg cursor-pointer text-xs tracking-widest uppercase"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-primary-foreground" />
                      Analyzing Telemetry...
                    </>
                  ) : (
                    <>
                      Request Strategic Evaluation
                      <Send className="h-3.5 w-3.5" />
                    </>
                  )}
                </motion.button>
              </form>

              {/* simulated visual progress logger */}
              <AnimatePresence>
                {loading && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-8 border-t border-border/60 pt-6 space-y-4"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-muted-foreground/80">Diagnostic Telemetry</span>
                      <span className="text-[9px] font-mono font-bold text-accent tracking-widest">{loadingSteps[loadingStep].progress}%</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-1 bg-secondary rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-gradient-to-r from-accent to-accent-secondary"
                        initial={{ width: '0%' }}
                        animate={{ width: `${loadingSteps[loadingStep].progress}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>

                    <div className="bg-secondary/20 rounded-xl p-4 border border-border/50 text-[11px] leading-relaxed text-muted-foreground font-mono space-y-2 h-[60px] flex items-center">
                      <span className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-accent animate-ping" />
                        {loadingSteps[loadingStep].text}
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 flex items-start gap-3"
                  >
                    <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                    <p className="text-sm font-medium">{error}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Panel: Advanced Live Results & Recharts */}
          <div className="lg:col-span-5 flex flex-col">
            <AnimatePresence mode="wait">
              {loading ? (
                /* Radar Scanning Screen when loading */
                <motion.div
                  key="loading-radar"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-brand-primary border border-border rounded-2xl p-8 text-center h-full flex flex-col justify-center items-center min-h-[450px] shadow-sm"
                >
                  <div className="w-10 h-10 border-2 border-border border-t-accent border-r-transparent rounded-full animate-spin mb-6" />
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-2">Analyzing exit multiples</h3>
                  <p className="text-muted-foreground text-xs max-w-xs mx-auto leading-relaxed font-light">
                    Synthesizing integration synergies, regional cost models, and global target exit multiples...
                  </p>
                </motion.div>
              ) : feedback ? (
                /* Simulation Results display */
                <motion.div
                  key="results"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6 flex-grow flex flex-col"
                >
                  {/* Radar Chart Spotlight Card */}
                  <div className="bg-card/50 backdrop-blur-xl border border-border/80 rounded-2xl p-8 shadow-sm">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground mb-6 flex items-center gap-2">
                      <TrendingUp size={14} className="text-muted-foreground/60" />
                      Synergy Footprint Matrix
                    </h3>
                    
                    <div className="w-full h-[220px] flex justify-center items-center">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                          <PolarGrid stroke="rgba(148,163,184,0.12)" />
                          <PolarAngleAxis 
                            dataKey="subject" 
                            stroke="rgba(148,163,184,0.85)" 
                            fontSize={10} 
                            fontWeight="bold"
                          />
                          <PolarRadiusAxis 
                            angle={30} 
                            domain={[0, 10]} 
                            stroke="rgba(148,163,184,0.1)"
                            fontSize={8}
                          />
                          <Radar 
                            name="Synergy Vector" 
                            dataKey="value" 
                            stroke="var(--accent)" 
                            fill="var(--accent)" 
                            fillOpacity={0.16} 
                          />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Advisor Detailed Text */}
                  <div className="bg-card/50 backdrop-blur-xl border border-border/80 rounded-2xl p-8 flex-grow flex flex-col justify-between shadow-sm">
                    <div className="flex items-center gap-3 mb-6">
                      <div>
                        <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">Boardroom Advisory Summary</h4>
                        <p className="text-[9px] text-accent font-mono font-bold uppercase mt-0.5 tracking-wider">// Trans-Venture Advisory System</p>
                      </div>
                    </div>
                    
                    <div className="prose prose-sm max-w-none text-muted-foreground font-light leading-relaxed space-y-4 h-[240px] overflow-y-auto pr-2 no-scrollbar">
                      <ReactMarkdown>{displayedFeedback}</ReactMarkdown>
                    </div>
                  </div>
                </motion.div>
              ) : (
                /* Default Idle screen */
                <motion.div
                  key="idle"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-brand-primary border border-border rounded-2xl p-12 text-center h-full flex flex-col justify-center items-center min-h-[450px] flex-grow shadow-sm"
                >
                  <div className="w-12 h-12 rounded-full bg-secondary/60 border border-border flex items-center justify-center text-muted-foreground mb-6">
                    <TrendingUp size={20} />
                  </div>
                  <h3 className="text-base font-serif font-light mb-2 text-foreground">Awaiting Operational Narrative</h3>
                  <p className="text-muted-foreground text-xs font-light max-w-xs leading-relaxed">
                    Submit your technology or service business model on the left to generate the strategic valuation footprint and advisory summary.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

