"use client";

import React, { useState } from 'react';
import { PageHeader } from '@/src/components/PageHeader';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Layers, Database, Globe, Shield, Coins, Users, CheckCircle, Code, Sliders } from 'lucide-react';


import { ComponentType } from 'react';

interface TechItem {
  id: string;
  title: string;
  category: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number; size?: number }>;
  logo: string;
  overview: string;
  allianceValue: string;
  offerings: string[];
  keySolutions: string[];
  advantages: string[];
  industries: string[];
}

export default function Technology() {
  const [activeTech, setActiveTech] = useState<string>('sap');

  const technologies: TechItem[] = [
    {
      id: "sap",
      title: "SAP Enablement",
      category: "Enterprise Core",
      icon: Cpu,
      logo: "/images/SAP.png",
      overview: "SAP is a leading enterprise software provider offering solutions to manage business operations and customer relations, enabling organizations to streamline workflows, integrate data, and drive complete digital transformation.",
      allianceValue: "As a SAP partner, we can take your operations to premium geographies other than India, from which corporate profitability increases multi-fold, supported by veteran scaling advisors.",
      offerings: [
        "Consulting Services: Expert advice on selecting SAP solutions and devising implementation strategies.",
        "Implementation & Migration: Comprehensive support for system configuration, migration to S/4HANA, and onboarding.",
        "Integration Services: Seamlessly connect SAP solutions with third-party ERPs and vendor pipelines.",
        "Support & Maintenance: Ongoing technical support to ensure optimal platform performance and strict security updates."
      ],
      keySolutions: [
        "SAP S/4HANA – Next-gen ERP system for real-time data processing and analytics.",
        "SAP SuccessFactors – Cloud-based HCM suite for effective workforce management.",
        "SAP Business One – Scaled ERP systems for small to medium-sized enterprises.",
        "SAP Ariba – Specialized procurement and global supply chain management.",
        "SAP BTP (Business Technology Platform) – Advanced integration and application development hub."
      ],
      advantages: [
        "Broad Industry Application: Customized modules tailored for diverse industrial constraints.",
        "Integrated Systems: Smooth transactional data flow across all backend departments.",
        "Efficiency & Automation: Streamlines routine operations and significantly reduces manual error rates."
      ],
      industries: ["Manufacturing", "Finance", "Healthcare", "Aerospace & Defense", "Mining", "Utilities", "Public Sector"]
    },
    {
      id: "servicenow",
      title: "ServiceNow Orchestration",
      category: "Workflow Automation",
      icon: Layers,
      logo: "/images/Service-Now.png",
      overview: "ServiceNow is a cloud-based platform designed to streamline IT service management, operations, and enterprise workflows. By automating processes, ServiceNow delivers premium experiences and optimizes infrastructure resource allocation.",
      allianceValue: "Deploy ServiceNow modules as standalone units or roll out the complete solution stack. Our partner network opens channels to high-profit cross-border delivery segments.",
      offerings: [
        "Discovery & Assessment: Initial auditing of active IT assets, server nodes, and custom operational processes.",
        "Solution Design: Creating custom ServiceNow solutions optimized for operational efficiency.",
        "App Engine Custom Development: Building bespoke workflow apps directly on the ServiceNow App Engine.",
        "Training & Change Management: Tailored programs to accelerate user onboarding and maximize ROI."
      ],
      keySolutions: [
        "IT Service Management (ITSM) – Streamlines IT operations, incident management, and change tracking.",
        "IT Operations Management (ITOM) – System reliability with network monitoring and predictive analytics.",
        "Customer Service Management (CSM) – Connects customer support directly with backend workflows.",
        "Governance, Risk & Compliance (GRC) – Automated regulatory audits and real-time risk assessment."
      ],
      advantages: [
        "Improved Efficiency: Drastically reduces manual back-office tasks through workflow automation.",
        "Data-Driven Decisions: Provides live telemetry reporting for operational dashboards.",
        "Enhanced User Experience: Responsive support channels for both employees and global customers."
      ],
      industries: ["Financial Services", "Telecommunications", "Energy & Utilities", "Government", "Retail", "Healthcare"]
    },
    {
      id: "snowflake",
      title: "Snowflake Data Cloud",
      category: "Data & Analytics",
      icon: Database,
      logo: "/images/Snowflake.png",
      overview: "Snowflake is a leading cloud-based data platform that centralizes data storage, analytics, and sharing. It enables organizations to break data silos and drive analytics with near-zero management overhead.",
      allianceValue: "Unlock cross-border data strategy opportunities. Our network delivers Snowflake optimization blueprints to secure top-tier global enterprise accounts.",
      offerings: [
        "Data Warehouse Design: Structuring high-performance virtual warehouses designed for instant elastic scaling.",
        "Data Sharing Architecture: Setting up secure, live data exchange pipelines without copying files.",
        "Snowpark Implementation: Deploying custom Python, Scala, and Java data pipelines directly inside Snowflake.",
        "Performance Optimization: Continuous monitoring of query performance and storage compute costs."
      ],
      keySolutions: [
        "Snowflake Data Marketplace – Access third-party data instantly to enrich internal intelligence.",
        "Snowflake Hybrid Tables – High-throughput transactional data operations.",
        "Snowpark Container Services – Running secure, containerized AI/ML applications inside Snowflake."
      ],
      advantages: [
        "Elastic Scalability: Separate storage and compute layers to scale instantly without resource locks.",
        "Unified Governance: Secure data access controls meeting global HIPAA, GDPR, and PCI-DSS compliance.",
        "Instant Collaboration: Share live tables securely with strategic partners and clients."
      ],
      industries: ["Fintech & Banking", "Retail & E-commerce", "Adtech & Media", "Healthcare & Life Sciences"]
    },
    {
      id: "databricks",
      title: "Databricks Unified Analytics",
      category: "Data & Analytics",
      icon: Sliders,
      logo: "/images/Databricks_Logo.png",
      overview: "Databricks is a unified, open analytics platform built on the Lakehouse architecture, combining the best features of data lakes and data warehouses for comprehensive data engineering and collaborative machine learning.",
      allianceValue: "Empower your technical teams with modern Lakehouse scaling frameworks. Our strategic tech corridor alignments bring top Databricks experts directly into your development teams.",
      offerings: [
        "Lakehouse Implementation: Designing unified storage structures utilizing Delta Lake for transaction reliability.",
        "Machine Learning Pipelines: Streamlining model training, deployment, and monitoring using MLflow.",
        "Real-Time Stream Processing: Building high-throughput data processing pipelines using Spark Structured Streaming.",
        "Data Cataloging: Centralizing data governance across workspaces using Unity Catalog."
      ],
      keySolutions: [
        "Delta Lake – Open-source storage layer delivering ACID transactions to data lakes.",
        "Unity Catalog – Governance tool for files, tables, and AI models within Databricks.",
        "Delta Live Tables – Declarative framework to build reliable, maintainable data pipelines."
      ],
      advantages: [
        "Unified Platform: Unifies data engineering, data science, machine learning, and business intelligence.",
        "High Performance: Advanced Spark optimization technologies providing rapid data queries.",
        "Open Standards: Avoid vendor lock-in by utilizing open data formats and technologies."
      ],
      industries: ["Technology", "Manufacturing", "Financial Services", "Energy", "Healthcare"]
    },
    {
      id: "cloud",
      title: "Cloud & Hyperscalers",
      category: "Infrastructure",
      icon: Globe,
      logo: "/images/cloud.png",
      overview: "Comprehensive cloud migration and DevOps enablement across AWS, Microsoft Azure, and Google Cloud Platform (GCP). Structuring modern, resilient cloud topologies designed for high-availability enterprise services.",
      allianceValue: "Bridge legacy environments with cutting-edge hybrid cloud systems. We align your organization with certified hyperscaler architects to de-risk high-stakes infrastructure transitions.",
      offerings: [
        "Cloud Migration Strategy: Comprehensive planning, roadmap building, and lift-and-shift execution.",
        "DevOps & IAC: Infrastructure as Code implementation utilizing Terraform and automated CI/CD pipelines.",
        "Cost Optimization: Auditing cloud spend, identifying resource waste, and sizing compute capacities.",
        "Security & Compliance: Hardening security layers to meet ISO 27001, SOC2, and government compliance."
      ],
      keySolutions: [
        "AWS Cloud Architecture – Scaled web services, containerization, and serverless compute models.",
        "Azure Enterprise Networks – Active Directory integrations and high-scale corporate data environments.",
        "GCP Analytics Engines – Real-time big data pipelines, Kubernetes clusters, and AI integrations."
      ],
      advantages: [
        "High Availability: Geographically distributed data networks assuring zero operational downtime.",
        "Agility & Scale: Provision server capacities dynamically in response to transactional demands.",
        "Capital Efficiency: Move from heavy CapEx physical hardware to flexible OpEx cloud billing models."
      ],
      industries: ["E-commerce", "SaaS & B2B Software", "Logistics", "Media & Entertainment", "Education"]
    },
    {
      id: "operational-resiliency",
      title: "Operational Resiliency",
      category: "Risk & Governance",
      icon: Shield,
      logo: "/images/Operational-resiliation-150x150.png",
      overview: "Operational Resiliency ensures your business can anticipate, absorb, adapt to, and recover from operational disruptions, safeguarding your brand reputation and regulatory standing during high-stress market anomalies.",
      allianceValue: "De-risk your corporate infrastructure. We bring robust resiliency models and specialized audit practices to ensure your enterprise stands shockproof against market volatility.",
      offerings: [
        "Business Impact Analysis (BIA): Pinpointing critical operational nodes, application dependencies, and resource limits.",
        "Disaster Recovery Automation: Structuring seamless failover pipelines with minimal recovery time objectives (RTO).",
        "Third-Party Risk Assessment: Auditing key vendors, software supply chains, and integration partners.",
        "Crisis Governance: Establishing incident command systems and rapid stakeholder communication trees."
      ],
      keySolutions: [
        "Automated Failover Systems – Seamless recovery for database clusters and backend APIs.",
        "Material Vendor Audits – Scoring third-party suppliers on security and uptime metrics.",
        "Operational Resiliency Dashboard – Real-time reporting on service health and risk metrics."
      ],
      advantages: [
        "Business Continuity: Assures continuous service delivery during severe IT disruptions.",
        "Regulatory Adherence: Meets strict RBI, SEBI, SEC, and EU DORA operational resiliency guidelines.",
        "Trust & Reputation: Protects corporate brand equity by preventing high-visibility customer outages."
      ],
      industries: ["Banking & Finance", "Healthcare", "Critical Infrastructure", "E-Commerce"]
    },
    {
      id: "reconciliation",
      title: "Automated Reconciliation",
      category: "Enterprise Core",
      icon: Coins,
      logo: "/images/reconciliation-removebg-preview-e1734610324424.png",
      overview: "Automated Reconciliation platforms streamline financial audit workflows, matching millions of transactions across legacy ledgers, payment gateways, and banking networks with absolute mathematical precision.",
      allianceValue: "Eliminate manual spreadsheet dependencies. We coordinate with advanced reconciliation partners to deploy secure, automated matching pipelines that safeguard your bottom line.",
      offerings: [
        "Gateway Matching: Unifying data streams from multiple PG APIs, digital wallets, and ledger records.",
        "Exception Processing: Automatically classifying, routing, and raising tickets for mismatched ledger records.",
        "Audit Trail Generation: Producing tamper-proof historical logs of all reconciliations for regulatory reviews.",
        "Database Architecture Tuning: Optimizing backend SQL queries to match millions of data entries in real time."
      ],
      keySolutions: [
        "Multi-Gateway Reconciliation – Unifies payment data across Stripe, Razorpay, and direct bank transfers.",
        "Automated Exception Resolver – Routes ledger discrepancies to the correct finance teams for immediate audit.",
        "Compliance Ledger Auditing – Automated ledger validation matching strict financial reporting standards."
      ],
      advantages: [
        "Precision & Accuracy: Eliminates manual reporting errors and financial leakage with 99.9% precision.",
        "Time Reduction: Shrinks monthly financial closing timelines from weeks to hours.",
        "Fraud Prevention: Detects transactional anomalies and unauthorized withdrawals immediately."
      ],
      industries: ["Fintech", "Retail", "Ride Sharing", "B2B SaaS", "Gaming & Entertainment"]
    },
    {
      id: "hrms",
      title: "Unified HRMS",
      category: "Enterprise Core",
      icon: Users,
      logo: "/images/human-resources-removebg-preview-e1734610457804.png",
      overview: "Modern HRMS integrations automate core human capital management, unifying employee onboarding, global payroll networks, benefits administration, and performance metrics under a singular digital platform.",
      allianceValue: "Empower your workforce through integrated software systems. We support B2B enterprise firms in deploying scaled HRMS hubs that enhance employee retention.",
      offerings: [
        "Core Module Setup: Configuring employee records, organizational structures, and workflow permissions.",
        "Global Payroll Integration: Connecting HRMS systems with local and international payroll platforms.",
        "Onboarding Automation: Custom workflows to automate document collection, background checks, and hardware allocation.",
        "Performance Management: Designing customizable performance scoring templates and feedback tracking."
      ],
      keySolutions: [
        "Onboarding Workflow Automator – Digital documentation and hardware asset provisioning.",
        "Global Payroll Hub – Seamless multi-currency salary disbursements and tax filings.",
        "Talent Analytics Suite – Real-time reporting on employee turnover, costs, and performance scores."
      ],
      advantages: [
        "Operational Efficiency: Reduces HR administrative tasks by automating onboarding and document collection.",
        "Compliance Security: Meets regional labor laws, tax rules, and local payroll regulations.",
        "Employee Adoption: Modern portal design giving employees easy self-service access to records and pay stubs."
      ],
      industries: ["Professional Services", "Technology", "Logistics", "Retail", "Education"]
    },
    {
      id: "workday",
      title: "Workday Enterprise",
      category: "Enterprise Core",
      icon: Sliders,
      logo: "/images/Workday_Logo.png",
      overview: "Workday is a unified cloud platform for finance, HR, and planning, allowing organizations to adapt quickly to changing market environments by unifying employee data and financial metrics.",
      allianceValue: "Scale your corporate back-office on institutional software. We align your leadership with certified Workday architects to assure a seamless transition of core records.",
      offerings: [
        "Workday Implementation: Transitioning legacy systems to Workday Financials and Human Capital Management.",
        "Adaptive Planning: Building dynamic, real-time financial models and headcount projections.",
        "Integration Services: Connecting Workday with third-party software databases using Workday Extend.",
        "Security Configuration: Auditing employee roles and configuring secure, auditable data permissions."
      ],
      keySolutions: [
        "Workday Financial Management – Unifies core transactions, accounting, and cash flow planning.",
        "Workday Adaptive Planning – Dynamic forecasting tools for strategic headcount and business scaling.",
        "Workday HCM – Global workforce planning, compensation, and talent lifecycle tracking."
      ],
      advantages: [
        "Unified Data Core: One platform, one security model, and one source of truth for both finance and HR.",
        "Continuous Calibration: Real-time reporting and forecasting to support rapid pivot decisions.",
        "Enterprise Grade: Hardened corporate platform scaling to support global organizations."
      ],
      industries: ["Healthcare", "Financial Services", "Higher Education", "Technology", "Retail"]
    },
    {
      id: "salesforce",
      title: "Salesforce CRM",
      category: "Workflow Automation",
      icon: Code,
      logo: "/images/Salesforce.png",
      overview: "Salesforce is the world's leading Customer Relationship Management platform, providing unified customer profiles across sales, service, marketing, and commerce departments to drive revenue growth.",
      allianceValue: "Accelerate your customer pipelines. We partner with Salesforce engineering groups to build custom, high-converting customer touchpoints.",
      offerings: [
        "Sales Cloud Implementation: Configuring pipelines, lead scoring, and automated sales email flows.",
        "Service Cloud Setup: Custom customer portals, ticket routing systems, and omnichannel support options.",
        "MuleSoft Integrations: Seamlessly connecting Salesforce with legacy back-end databases.",
        "Apex & Lightning Components: Building proprietary business modules directly within the Salesforce ecosystem."
      ],
      keySolutions: [
        "Salesforce Sales Cloud – Streamlines deal tracking, pipeline velocity, and sales forecasting.",
        "Salesforce Service Cloud – Connects support agents with unified customer histories.",
        "Salesforce Marketing Cloud – Personalizes email, SMS, and ad journeys based on CRM telemetry."
      ],
      advantages: [
        "Unified Customer View: Combines sales, support, and marketing records into one dashboard.",
        "Process Speed: Automates lead routing and support ticket routing to accelerate response times.",
        "Global Scalability: Adapts easily to support multi-language, multi-currency global operations."
      ],
      industries: ["B2B SaaS", "Manufacturing", "Banking & Wealth Management", "Hospitality"]
    },
    {
      id: "software-testing",
      title: "Software Testing & QA",
      category: "Workflow Automation",
      icon: CheckCircle,
      logo: "/images/Software-Testing.png",
      overview: "Comprehensive software testing and quality assurance programs ensuring enterprise applications compile perfectly, scale securely, and operate flawlessly under high-stress conditions.",
      allianceValue: "Unleash robust code systems with zero runtime errors. Our QA alliance networks deliver certified automation engineers to harden your software deployments.",
      offerings: [
        "Automated Test Execution: Building reliable Playwright, Selenium, and Cypress automation frameworks.",
        "Performance & Load Testing: Simulating high-concurrency traffic to test API performance boundaries.",
        "Security & Penetration Testing: Identifying security vulnerabilities, code injections, and authentication leaks.",
        "Mobile App Testing: Validating responsive UI layouts across diverse iOS and Android devices."
      ],
      keySolutions: [
        "Cypress Automation Suites – Playwright-grade end-to-end testing for web applications.",
        "JMeter Performance Testing – High-concurrency load testing for backend endpoints.",
        "OWASP Penetration Audits – Security assessment matching strict international standards."
      ],
      advantages: [
        "Risk Reduction: Detects and resolves critical bugs before they hit production environments.",
        "Deployment Velocity: Automated testing pipelines integrated with CI/CD to speed release times.",
        "Product Integrity: Assures clean, consistent, and beautiful user experiences across all devices."
      ],
      industries: ["SaaS & Web Apps", "Mobile Startups", "Healthcare Technology", "Fintech & Payments"]
    }
  ];

  const activeTechData = technologies.find(t => t.id === activeTech) || technologies[0];
  const ActiveIcon = activeTechData.icon;

  return (
    <>
      
      <PageHeader 
        category="Technology & Ecosystem // Capabilities"
        title="Technology Enablement."
        description="Providing specialized operational alliances and engineering support across core enterprise architectures."
      />

      <section className="py-16 md:py-24 max-w-[1500px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-[1fr,3fr] gap-12 items-start">
          
          {/* Left Navigation Rail */}
          <div className="space-y-2 bg-secondary/50 border border-border p-6 rounded-3xl backdrop-blur-xl">
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-muted-foreground block mb-4 px-2">Tech Capabilities</span>
            {technologies.map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTech(t.id)}
                  className={`w-full flex items-center justify-between p-3.5 rounded-xl text-left transition-all cursor-pointer ${activeTech === t.id ? 'bg-secondary/60 border border-border text-accent font-bold' : 'border border-transparent text-muted-foreground hover:text-foreground'}`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={14} className={activeTech === t.id ? 'text-accent' : 'text-muted-foreground'} />
                    <span className="text-[10px] font-bold uppercase tracking-wider">{t.title.split(' ')[0]}</span>
                  </div>
                  <ChevronRight size={10} className={`transition-transform ${activeTech === t.id ? 'rotate-90 text-accent' : 'text-muted-foreground'}`} />
                </button>
              );
            })}
          </div>

          {/* Right Detail Pane */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTechData.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-12"
              >
                {/* Header card */}
                <div className="p-8 md:p-12 bg-secondary/50 border border-border rounded-3xl relative overflow-hidden">
                  <div className="absolute top-8 right-8 text-7xl font-bold font-mono text-foreground/5 pointer-events-none">
                    {activeTechData.title.split(' ')[0].toUpperCase()}
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-[0.25em] px-2.5 py-1 rounded bg-accent/10 text-accent border border-accent/20 w-max block mb-4">
                    {activeTechData.category}
                  </span>
                  <h3 className="text-3xl md:text-5xl font-display font-medium italic text-foreground mb-6 flex items-center gap-4">
                    <ActiveIcon className="text-accent" size={32} />
                    {activeTechData.title}
                  </h3>
                  <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-light">
                    {activeTechData.overview}
                  </p>
                  <div className="mt-8 pt-6 border-t border-border">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-2">Partner Alliance Value:</h4>
                    <p className="text-sm text-accent leading-relaxed italic font-light">
                      {activeTechData.allianceValue}
                    </p>
                  </div>
                </div>

                {/* Offerings & Solutions Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Offerings */}
                  <div className="p-8 bg-secondary/30 border border-border rounded-3xl">
                    <h4 className="text-lg font-bold uppercase tracking-wider text-foreground border-b border-border pb-4 mb-6">Our Ecosystem Offering</h4>
                    <ul className="space-y-6">
                      {activeTechData.offerings.map((item, i) => (
                        <li key={i} className="flex gap-3">
                          <CheckCircle className="text-accent shrink-0 mt-0.5" size={14} />
                          <div>
                            <span className="text-sm text-foreground font-bold block mb-1">{item.split(':')[0]}</span>
                            <span className="text-xs text-muted-foreground font-light leading-relaxed">{item.split(':')[1]}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Solutions */}
                  <div className="p-8 bg-secondary/30 border border-border rounded-3xl">
                    <h4 className="text-lg font-bold uppercase tracking-wider text-foreground border-b border-border pb-4 mb-6">Key Solutions & Modules</h4>
                    <ul className="space-y-6">
                      {activeTechData.keySolutions.map((item, i) => (
                        <li key={i} className="flex gap-3">
                          <div className="w-5 h-5 rounded-full bg-secondary/60 border border-border flex items-center justify-center shrink-0 mt-0.5">
                            <span className="text-[10px] font-mono font-bold text-accent">{i+1}</span>
                          </div>
                          <div>
                            <span className="text-sm text-foreground font-bold block mb-1">{item.split('–')[0]}</span>
                            <span className="text-xs text-muted-foreground font-light leading-relaxed">{item.split('–')[1]}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Advantages & Industries */}
                <div className="grid md:grid-cols-3 gap-8">
                  {/* Advantages */}
                  <div className="md:col-span-2 p-8 bg-secondary/30 border border-border rounded-3xl">
                    <h4 className="text-lg font-bold uppercase tracking-wider text-foreground border-b border-border pb-4 mb-6">Advantages & Benefits</h4>
                    <div className="grid md:grid-cols-2 gap-6">
                      {activeTechData.advantages.map((adv, i) => (
                        <div key={i} className="space-y-1">
                          <h5 className="text-sm font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                            {adv.split(':')[0]}
                          </h5>
                          <p className="text-xs text-muted-foreground font-light leading-relaxed">{adv.split(':')[1]}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Industries */}
                  <div className="p-8 bg-secondary/30 border border-border rounded-3xl">
                    <h4 className="text-lg font-bold uppercase tracking-wider text-foreground border-b border-border pb-4 mb-6">Industries Served</h4>
                    <div className="flex flex-wrap gap-2">
                      {activeTechData.industries.map((ind, i) => (
                        <span key={i} className="text-[9px] font-bold uppercase tracking-wider px-2.5 py-1.5 rounded bg-secondary/60 border border-border text-muted-foreground">
                          {ind}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </section>
    </>
  );
}

const ChevronRight = ({ size, className, onClick }: { size: number; className?: string; onClick?: () => void }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} onClick={onClick}>
    <path d="m9 18 6-6-6-6"/>
  </svg>
);
