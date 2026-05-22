import React, { useState } from 'react';
import { PageHeader } from '@/src/components/PageHeader';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Sparkles, Cpu, Layers, Database, Compass, CheckCircle, TrendingUp, Landmark, Factory, GitBranch } from 'lucide-react';


export default function Ecosystem() {
  const [activeTab, setActiveTab] = useState<'bfsi' | 'manufacturing'>('bfsi');

  return (
    <>
      
      <PageHeader 
        category="Technology & Ecosystem // Integrations"
        title="Enterprise Ecosystems."
        description="Developing integrated digital architectures for highly regulated and operationally intensive sectors."
      />

      {/* Tab Switcher */}
      <section className="pt-12 pb-6 bg-brand-primary relative z-10">
        <div className="max-w-[1500px] mx-auto px-6 md:px-12">
          <div className="flex border-b border-border">
            <button 
              onClick={() => setActiveTab('bfsi')}
              className={`pb-4 px-6 text-sm font-bold uppercase tracking-[0.25em] transition-all relative cursor-pointer ${activeTab === 'bfsi' ? 'text-accent' : 'text-muted-foreground hover:text-foreground'}`}
            >
              BFSI Technology Ecosystem
              {activeTab === 'bfsi' && (
                <motion.div layoutId="ecosystemTabUnderline" className="absolute bottom-0 left-0 right-0 h-px bg-accent" />
              )}
            </button>
            <button 
              onClick={() => setActiveTab('manufacturing')}
              className={`pb-4 px-6 text-sm font-bold uppercase tracking-[0.25em] transition-all relative cursor-pointer ${activeTab === 'manufacturing' ? 'text-accent' : 'text-muted-foreground hover:text-foreground'}`}
            >
              Manufacturing Data Ecosystem
              {activeTab === 'manufacturing' && (
                <motion.div layoutId="ecosystemTabUnderline" className="absolute bottom-0 left-0 right-0 h-px bg-accent" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Content Render */}
      <AnimatePresence mode="wait">
        {activeTab === 'bfsi' ? (
          <motion.div 
            key="bfsi"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="pb-24 md:pb-40"
          >
            {/* BFSI Overview */}
            <section className="py-16 md:py-24">
              <div className="max-w-[1500px] mx-auto px-6 md:px-12">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                  <div className="lg:col-span-5 space-y-6">
                    <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent block">Financial Security</span>
                    <h2 className="text-4xl md:text-5xl font-display font-medium italic leading-tight">Key Solutions for BFSI.</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed font-light">
                      The BFSI sector demands cutting-edge technology to meet growing needs in digital banking, regulatory compliance, back-office automation, payment systems, fraud risk management, and AI/ML applications.
                    </p>
                    <p className="text-md text-muted-foreground leading-relaxed font-light">
                      Our comprehensive suite—including Cloud, Databases, Networks, HRMS, DR Automation, and Testing Software, provides a robust ecosystem tailored for the unique challenges of BFSI.
                    </p>
                  </div>
                  
                  <div className="lg:col-span-4 p-8 md:p-10 bg-secondary/50 rounded-3xl border border-border grid grid-cols-1 gap-6">
                    {[
                      { title: "Digital Banking", desc: "Solutions for online banking, mobile apps, and secure digital transactions." },
                      { title: "Regulatory Compliance", desc: "Tools to streamline compliance processes and manage audit trails in real time." },
                      { title: "Back-Office Automation", desc: "Automation of repetitive tasks within HR, finance, and operations." },
                      { title: "Fraud Risk Management", desc: "Real-time analytics to detect and prevent fraud, reducing exposure." }
                    ].map((item, idx) => (
                      <div key={idx} className="space-y-2">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                          {item.title}
                        </h4>
                        <p className="text-xs text-muted-foreground font-light leading-relaxed">{item.desc}</p>
                      </div>
                    ))}
                  </div>

                  <div className="lg:col-span-3 flex justify-center items-center">
                    <div className="glass-panel p-6 overflow-hidden rounded-3xl border border-border hover:border-accent/30 transition-all duration-700 hover:scale-[1.02] bg-card shadow-md">
                      <img 
                        src="/images/BFSI.png" 
                        alt="BFSI Ecosystem Diagram" 
                        className="max-h-[220px] w-auto object-contain dark:invert dark:opacity-90"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* BFSI Offering Grid */}
            <section className="py-16 md:py-24 border-y border-border bg-secondary/40">
              <div className="max-w-[1500px] mx-auto px-6 md:px-12">
                <div className="mb-20 text-center max-w-xl mx-auto">
                  <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent block mb-4">Discovery to execution</span>
                  <h2 className="text-4xl md:text-5xl font-display font-medium italic">Our BFSI Offering.</h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[
                    { title: "Discovery & Assessment", desc: "Initial evaluation of current technology, data strategy, and compliance needs to guide a targeted implementation approach." },
                    { title: "Solution Design", desc: "Customized solutions aligned with BFSI goals and optimized for secure data handling, regulatory compliance, and high performance." },
                    { title: "Data Migration & Transition", desc: "Secure migration of legacy core banking data, preserving data integrity, structural safety, and operational continuity." },
                    { title: "Network & Data Architecture", desc: "Scalable network and data infrastructures to support high-performance transactions and secure data management." },
                    { title: "Cloud & DR Automation", desc: "Cloud-based solutions for flexible scaling and disaster recovery (DR) automation to safeguard against operational disruptions." },
                    { title: "AI/ML Integration", desc: "Integration of AI and machine learning for predictive analytics, credit scoring, and personalized banking experiences." }
                  ].map((sol, idx) => (
                    <div key={idx} className="p-8 bg-brand-primary border border-border rounded-3xl hover:border-accent/40 transition-all duration-700">
                      <span className="text-xs font-mono font-bold text-accent block mb-4">0{idx+1} //</span>
                      <h4 className="text-xl font-display font-medium text-foreground mb-3">{sol.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed font-light">{sol.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div 
            key="manufacturing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="pb-24 md:pb-40"
          >
            {/* Manufacturing Overview */}
            <section className="py-16 md:py-24">
              <div className="max-w-[1500px] mx-auto px-6 md:px-12">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                  <div className="lg:col-span-5 space-y-6">
                    <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent block">Industrial IoT</span>
                    <h2 className="text-4xl md:text-5xl font-display font-medium italic leading-tight">Key Solutions for Manufacturing.</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed font-light">
                      Our Manufacturing Data Solutions Ecosystem leverages industry-leading platforms—SAP, Snowflake, Databricks, and ServiceNow—to enable digital transformation.
                    </p>
                    <p className="text-md text-muted-foreground leading-relaxed font-light">
                      From ERP integration and demand forecasting to data-driven quality assurance, our solutions empower manufacturers to streamline workflows and scale output.
                    </p>
                  </div>
                  
                  <div className="lg:col-span-4 p-8 md:p-10 bg-secondary/50 rounded-3xl border border-border grid grid-cols-1 gap-6">
                    {[
                      { title: "Predictive Maintenance", desc: "Harness advanced analytics and ML to predict maintenance needs and reduce floor downtime." },
                      { title: "Supply Chain Traceability", desc: "End-to-end product lifecycle visibility for compliance and quality assurance." },
                      { title: "Demand Forecasting", desc: "AI-driven demand prediction to optimize stock levels and reduce overstocking." },
                      { title: "Cloud Data Architecture", desc: "Establish robust, high-performance data structures to centralize manufacturing data." }
                    ].map((item, idx) => (
                      <div key={idx} className="space-y-2">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                          {item.title}
                        </h4>
                        <p className="text-xs text-muted-foreground font-light leading-relaxed">{item.desc}</p>
                      </div>
                    ))}
                  </div>

                  <div className="lg:col-span-3 flex justify-center items-center">
                    <div className="glass-panel p-6 overflow-hidden rounded-3xl border border-border hover:border-accent/30 transition-all duration-700 hover:scale-[1.02] bg-card shadow-md">
                      <img 
                        src="/images/Manufacturing-removebg-preview.png" 
                        alt="Manufacturing Ecosystem Diagram" 
                        className="max-h-[220px] w-auto object-contain dark:opacity-95"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Manufacturing Offering Grid */}
            <section className="py-16 md:py-24 border-y border-border bg-secondary/40">
              <div className="max-w-[1500px] mx-auto px-6 md:px-12">
                <div className="mb-20 text-center max-w-xl mx-auto">
                  <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent block mb-4">Core Architecture</span>
                  <h2 className="text-4xl md:text-5xl font-display font-medium italic">Our Manufacturing Offering.</h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[
                    { title: "ERP/SAP Integration", desc: "Integrates core business processes, streamlining operations and providing real-time insights into production, logistics, and inventory." },
                    { title: "Demand Forecasting & Replenishment", desc: "Predicts customer demand and optimizes factory stock levels, reducing overstocking and costly shortages." },
                    { title: "Warehouse Management Automation", desc: "Automates inventory tracking, bin location optimizing, and floor warehouse movements." },
                    { title: "Vendor & Supplier Portal", desc: "Facilitates secure, efficient dealer and supplier portal communication to optimize procurement." },
                    { title: "Dealer & Retailer Networks", desc: "Centralizes distributor and retailer data, supporting better regional distribution and shipping." },
                    { title: "Track & Trace Traceability", desc: "Ensures complete compliance and quality assurance across the full manufacturing product lifecycle." }
                  ].map((sol, idx) => (
                    <div key={idx} className="p-8 bg-brand-primary border border-border rounded-3xl hover:border-accent/40 transition-all duration-700">
                      <span className="text-xs font-mono font-bold text-accent block mb-4">0{idx+1} //</span>
                      <h4 className="text-xl font-display font-medium text-foreground mb-3">{sol.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed font-light">{sol.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

    </>
  );
}
