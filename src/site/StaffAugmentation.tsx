import React from 'react';
import { PageHeader } from '@/src/components/PageHeader';
import { motion } from 'motion/react';
import { Shield, Sparkles, Video, BrainCircuit, Code, Users, BarChart3, Clock, CheckCircle2, Globe, Heart } from 'lucide-react';


export default function StaffAugmentation() {
  return (
    <>
      
      <PageHeader 
        category="Technology & Ecosystem // Talent Sourcing"
        title="Staff Augmentation."
        description="Transforming tech hiring with a standardized and impartial interview platform prioritizing instant sourcing and top-tier engineering talent."
      />

      {/* Overview */}
      <section className="py-20 md:py-32 bg-brand-primary">
        <div className="max-w-[1500px] mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent block">Talent Acceleration</span>
              <h2 className="text-4xl md:text-5xl font-display font-medium italic text-foreground leading-tight">AI-Powered Tech Hiring.</h2>
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                We're transforming tech hiring with a standardized and impartial interview platform that prioritizes instant hiring. Get guaranteed fair and objective assessments of each candidate.
              </p>
              <p className="text-md text-muted-foreground leading-relaxed font-light">
                The most extensive bottleneck of the recruitment process is time. We help you solve such delays by accomplishing higher assessment results in significantly shorter periods, utilizing our advanced AI-enabled search engine.
              </p>
            </div>
            
            <div className="lg:col-span-4 p-8 md:p-10 bg-secondary/50 rounded-3xl border border-border grid grid-cols-1 gap-6">
              {[
                { title: "Quick Turnaround", desc: "Avoid coordination delays due to candidate unavailability." },
                { title: "Engineer Focused", desc: "Designed for giving the best interview experience to developers." },
                { title: "Detailed Insights", desc: "Make hiring decisions well-informed and free from subjective bias." },
                { title: "Global Pools", desc: "Tap into certified tech engineering talent across the globe." }
              ].map((adv, idx) => (
                <div key={idx} className="space-y-2">
                  <span className="text-accent font-mono font-bold text-sm block">0{idx+1} //</span>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">{adv.title}</h4>
                  <p className="text-xs text-muted-foreground font-light leading-relaxed">{adv.desc}</p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-3 flex justify-center items-center">
              <div className="glass-panel p-6 overflow-hidden rounded-3xl border border-border hover:border-accent/30 transition-all duration-700 hover:scale-[1.02] bg-card shadow-md">
                <img 
                  src="/images/sourcing_logo-removebg-preview.png" 
                  alt="Talent Sourcing Diagram" 
                  className="max-h-[220px] w-auto object-contain dark:opacity-95"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sourcing Platform Offerings */}
      <section className="py-20 md:py-32 border-y border-border bg-secondary/40">
        <div className="max-w-[1500px] mx-auto px-6 md:px-12">
          <div className="mb-20 text-center max-w-xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent block mb-4">Feature Grid</span>
            <h2 className="text-4xl md:text-5xl font-display font-medium italic">What We Offer.</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Video,
                title: "Cloud Interview Records",
                desc: "Secure, cloud-stored audio and video recordings of technical interviews for easy review, audits, and compliance documentation."
              },
              {
                icon: BrainCircuit,
                title: "AI Video Intelligence",
                desc: "Advanced AI-powered video analysis to evaluate candidate response quality, non-verbal cues, stress management, and engagement."
              },
              {
                icon: Code,
                title: "Technical Skill Tests",
                desc: "Automated evaluation of core engineering skills through live sandbox coding challenges, architecture design, and logical problems."
              },
              {
                icon: Users,
                title: "Certified Expert Panel",
                desc: "Access to industry-certified expert interviewers who specialize in deeply evaluating developer skills and modern frameworks."
              },
              {
                icon: BarChart3,
                title: "Detailed Interview Insights",
                desc: "Exhaustive candidate reports mapping core strengths, growth areas, technological proficiency limits, and code sanity."
              },
              {
                icon: CheckCircle2,
                title: "Score-Based Summary",
                desc: "Objective, mathematically structured candidate scores to streamline hiring decisions and compare talents with complete ease."
              },
              {
                icon: Clock,
                title: "Instant Hiring Pipelines",
                desc: "Eliminates coordination bottlenecks, enabling quick scheduling and technical vetting within sub-48-hour timelines."
              },
              {
                icon: Globe,
                title: "Bias-Free Evaluation",
                desc: "Standardized grading metrics that assess talent purely on analytical logic, code efficiency, and role-specific competencies."
              }
            ].map((sol, idx) => {
              const Icon = sol.icon;
              return (
                <div key={idx} className="p-8 bg-brand-primary border border-border rounded-2xl hover:border-accent/40 transition-all duration-700">
                  <div className="w-10 h-10 bg-secondary/60 rounded-xl flex items-center justify-center mb-6 border border-border">
                    <Icon className="text-accent" size={16} />
                  </div>
                  <h3 className="text-lg font-bold uppercase tracking-wider text-foreground mb-3">{sol.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed font-light">{sol.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </>
  );
}
