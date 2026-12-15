/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Shield, 
  Database, 
  Layers, 
  BarChart3, 
  ArrowRight,
  CheckCircle2,
  Lock,
  Zap,
  RefreshCw,
  GitBranch,
  FileText,
  Users,
  Quote,
  Mail,
  Phone,
  Plus,
  Cloud,
  Server,
  Cpu,
  Building2,
  ExternalLink
} from 'lucide-react';
import { cn } from './lib/utils';
import './i18n';
import WorldMap from './components/WorldMap';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { IntelligentDataPlatform } from './components/IntelligentDataPlatform';
import { ResultSection } from './components/ResultSection';
import { SecuritySection } from './components/SecuritySection';
import { BenchLogo } from './components/BenchLogo';
import { PartnershipSection } from './components/PartnershipSection';
import { DiscoveryLeadPage } from './components/DiscoveryLeadPage';


// --- Components ---

const UseCasesSection = () => {
  const { t } = useTranslation();
  const items = t('useCases.items', { returnObjects: true }) as Array<{
    badge: string;
    title: string;
    desc: string;
  }>;

  return (
    <section id="use-cases" className="pt-12 pb-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[14px] font-bold tracking-[0.15em] text-[#10b981] uppercase mb-3 block">
            {t('useCases.label')}
          </span>
          <h3 className="text-3xl md:text-4xl font-sans font-bold text-[#0f172a] mb-2 tracking-[-0.01em] leading-tight">
            {t('useCases.title')}
          </h3>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
            {t('useCases.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, i) => {
            const titleColors = [
              'text-[#1d4c6a]',
              'text-[#1d4c6a]',
              'text-[#1d4c6a]',
              'text-[#1d4c6a]',
              'text-[#1d4c6a]',
              'text-[#1d4c6a]'
            ];
            
            return (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white pt-8 pb-8 pl-8 pr-10 md:pt-10 md:pb-10 md:pl-10 md:pr-12 rounded-[2.5rem] border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.06)] transition-all duration-500 flex flex-col h-full text-left group"
              >
                <div className="flex flex-col h-full">
                  <div className="mb-8">
                    <span className="px-5 py-2 bg-slate-50 text-[#10b981] text-[13px] font-black tracking-[0.1em] uppercase rounded-lg border border-slate-100/50 inline-block group-hover:bg-[#10b981] group-hover:text-white group-hover:border-[#10b981] transition-all duration-300">
                      {item.badge}
                    </span>
                  </div>
                  <h3 
                    className={cn("text-xl md:text-2xl font-sans font-bold mb-6 tracking-tight leading-[1.2] min-h-[5.5rem] flex items-start", titleColors[i] || "text-[#0f172a]")}
                    dangerouslySetInnerHTML={{ __html: item.title }}
                  />
                  <div className="w-12 h-[2px] bg-slate-100 mb-6 group-hover:w-20 group-hover:bg-[#10b981] transition-all duration-500" />
                  <p className="text-slate-500 leading-[1.65] text-[15px] md:text-[16px] font-medium flex-grow text-left tracking-normal normal-case break-words">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const AIDataLayerSection = () => {
  const { t } = useTranslation();
  
  const layers = [
    {
      title: 'Semantic Layer',
      icon: <Layers className="w-6 h-6 text-emerald-600" />,
      bullets: ['Automated Graph Assembly', 'Hyper Relations'],
      color: 'emerald'
    },
    {
      title: 'Rules Engine',
      icon: <Shield className="w-6 h-6 text-blue-600" />,
      bullets: ['Embedded Inference', 'Ontology Creation'],
      color: 'blue'
    },
    {
      title: 'Knowledge Graph',
      icon: <GitBranch className="w-6 h-6 text-indigo-600" />,
      bullets: ['Contextualization', 'Governance'],
      color: 'indigo'
    }
  ];

  return (
    <section id="ai-data-layer" className="pt-8 pb-8 bg-[#f8fafc] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-[14px] font-bold tracking-[0.15em] text-[#10b981] uppercase mb-3 block">
              Cognitive Infrastructure
            </span>
            <h2 className="text-3xl md:text-4xl font-sans font-bold text-[#0f172a] mb-6 tracking-[-0.01em] leading-tight flex flex-col items-center">
              <span>Semantic Layer + Rules Engine + Knowledge Graph</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-600 uppercase mt-2">= AI Data Layer</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-500 leading-relaxed font-medium">
              Data Bench hypergraph activates context, embeds inference, reduces hallucinations and optimizes agentic outcomes
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 relative max-w-5xl mx-auto">
          {layers.map((layer, i) => (
            <React.Fragment key={i}>
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true }}
                className={cn(
                  "relative group p-8 rounded-[2rem] border border-slate-100 bg-white shadow-[0_10px_40px_-10px_rgba(0,0,0,0.02)] transition-all duration-500",
                  "hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] hover:-translate-y-1 flex flex-col items-center text-center"
                )}
              >
                <div className="relative z-10 w-full flex flex-col items-center h-full">
                  <div className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110",
                    layer.color === 'emerald' ? "bg-emerald-50 text-emerald-600" : 
                    layer.color === 'blue' ? "bg-blue-50 text-blue-600" : 
                    "bg-indigo-50 text-indigo-600"
                  )}>
                    {layer.icon}
                  </div>
                  
                  <h3 className="text-xl font-display font-bold text-slate-900 mb-4 tracking-tight">
                    {layer.title}
                  </h3>
                  
                  <div className="flex flex-col gap-2.5 w-full">
                    {layer.bullets.map((bullet, j) => (
                      <div 
                        key={j} 
                        className="px-6 py-3.5 rounded-full border border-slate-100 bg-white shadow-[0_2px_12px_-4px_rgba(0,0,0,0.04)] text-slate-600 text-[13px] font-black tracking-[0.15em] uppercase flex items-center justify-center transition-all duration-300 group-hover:shadow-lg group-hover:border-slate-200 group-hover:-translate-y-0.5"
                      >
                        {bullet}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Decorative accent for the background on hover */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-50/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2rem]" />
              </motion.div>

              {/* Plus Sign - Desktop Only */}
              {i < layers.length - 1 && (
                <div className="hidden md:flex absolute items-center justify-center top-1/2 -translate-y-1/2 z-20 pointer-events-none" 
                     style={{ left: `${(i + 1) * 33.33}%`, transform: 'translate(-50%, -50%)' }}>
                  <div className="w-10 h-10 rounded-full bg-white border border-slate-100 shadow-xl flex items-center justify-center">
                    <Plus className="w-6 h-6 text-slate-300" />
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-emerald-50/40 blur-[120px] rounded-full -z-10 -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-blue-50/40 blur-[120px] rounded-full -z-10 translate-y-1/2 -translate-x-1/4" />
    </section>
  );
};

const LinkedInSection = () => {
  const { t } = useTranslation();
  const carouselRef = useRef<HTMLDivElement>(null);

  const posts = [
    { 
      id: 24, 
      badge: "Latest news",
      title: "He Rebuilt His Life. Now He’s Rethinking How the World Manages Data",
      text: "Behind Data Bench is Co-Founder and CEO Matthew Linton, whose journey has been shaped by resilience, curiosity, and challenging conventional thinking. In a recent Business Now interview, Matt shares what inspired him to build Data Bench and his vision for enterprise data and AI.",
      image: "/matthew_linton_story.jpg",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7538654376895107072"
    },
    { 
      id: 23, 
      badge: "Latest news",
      title: "Preparing Data Platforms for AI Agents",
      text: "As AI agents become more autonomous, the quality of the data and context behind their decisions matters more than ever. Exploring the Latent Harness Model—how enterprise data platforms evolve to support AI agents through connected context, governance, and execution.",
      image: "/latent_harness_ai_agents.jpg",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7536817515532947456"
    },
    { 
      id: 22, 
      badge: "Latest news",
      title: "Strategic Partnership: Data Bench & Settlement Infrastructure",
      text: "AI-ready data. Evidence you can stand behind. Through our partnership with Settlement Infrastructure, we bring together Data Bench's data context capabilities with independently verifiable Evidence Rails so teams and auditors can recover and defend critical decisions across finance, compliance, and AI governance.",
      image: "/settlement_partnership_post.jpg",
      url: "https://www.linkedin.com/posts/data-bench_datagovernance-aireadydata-finance-activity-7533546354745303041-vbsU"
    },
    { 
      id: 15, 
      badge: "Latest news",
      title: "Data Bench & NetFoundry: Zero Trust Connectivity for AI-Ready Data",
      text: "AI-ready data has to be secure data. Through our collaboration with NetFoundry, we are bringing Zero Trust connectivity into the Data Bench platform—authenticating and authorizing every endpoint to deliver context, governance, and security at every layer.",
      image: "/zero_trust_data_connectivity.jpg",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7531072000585428994"
    },
    { 
      id: 16, 
      badge: "Latest news",
      title: "The Road to AI: Connected, Trusted, and Secure Data",
      text: "AI readiness begins with the right infrastructure. Organizations need well-structured, accessible, and governed information—connecting fragmented systems and creating meaningful context so data can be trusted and used effectively for enterprise AI.",
      image: "/road_to_ai_data.jpg",
      url: "https://www.linkedin.com/posts/data-bench_data-bench-intelligent-data-platform-for-activity-7529224666549248000-xLI4"
    },
    { 
      id: 17, 
      badge: "Latest news",
      title: "Strategic Partnership: Data Bench & Multilateral Accountability Associates",
      text: "We are pleased to announce our partnership with Multilateral Accountability Associates, uniting governance expertise with connected data, AI, and knowledge-based technologies to strengthen data-driven decision-making and institutional accountability.",
      image: "/maa_partnership_post.jpg",
      url: "https://www.linkedin.com/posts/data-bench_strategicpartnership-digitaltransformation-activity-7526675404107984896-zRIU"
    },
    { 
      id: 18, 
      badge: "Latest news",
      title: "Gartner 2027 Trends: AI Context Platforms & Semantic Layers",
      text: "Context is the missing link between data and AI. Gartner highlights AI Context Platforms, semantic layers, and knowledge graphs as essential to helping AI agents achieve up to 80% higher accuracy and up to 60% lower costs.",
      image: "/gartner_ai_context.jpg",
      url: "https://www.linkedin.com/posts/data-bench_gartner-identifies-the-top-strategic-technology-activity-7525970105810296832-0hvh"
    },
    { 
      id: 19, 
      badge: "Latest news",
      title: "Meet Tucker Grant — Chief Revenue Officer at Data Bench",
      text: "Tucker Grant leads Data Bench's go-to-market strategy, revenue growth, and client success—bringing over 15 years of enterprise tech experience across SaaS, AI, cybersecurity, and data solutions to help enterprises turn data chaos into AI-ready clarity in weeks.",
      image: "/tucker_grant.jpg",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7524136246600908800"
    },
    { 
      id: 20, 
      badge: "Latest news",
      title: "One Customer, Multiple Records, One Trusted View",
      text: "How many versions of the same customer exist across your systems? Data Bench helps organizations identify duplicates, harmonize scattered records across databases and ERPs, and create a unified Golden Record for analytics and AI.",
      image: "/golden_record_unification.jpg",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7523435367254102016"
    },
    { 
      id: 14, 
      badge: "Latest news",
      title: "Dubai AI Festival: Transforming Fragmented Data into a Foundation for AI",
      text: "Dr. Lway Nackasha attended the Dubai AI Festival, exploring the latest conversations and innovations shaping the future of AI. As organizations accelerate AI adoption, Data Bench helps transform fragmented data into a connected, reliable foundation for AI through data modernization, Semantic Layers, and Knowledge Graphs.",
      image: "/dubai_ai_festival_2.jpg",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7521603461910659072"
    },
    { 
      id: 13, 
      badge: "Latest news",
      title: "Your ERP Isn't 30 Years Old — Your Operating Activity Is",
      text: "Enterprises frequently blame legacy ERPs for operational friction, but the real challenge lies in disconnected workflows and fragmented data models. By building an intelligent data layer over core transactional systems, organizations can modernize operating activities, unlock cross-functional intelligence, and drive scalable enterprise agility.",
      image: "/semantic_layer.jpg",
      url: "https://www.linkedin.com/posts/data-bench_your-erp-isnt-30-years-old-your-operating-activity-7520906000816676865-nl8H?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAfTR_wBBByb0C7UERxOLxKheF6sLNa6Wx4"
    },
    { 
      id: 21, 
      badge: "Latest news",
      title: "Data Bench at Ai Everything Abu Dhabi",
      text: "Great to see Dr. Lway Nackasha representing Data Bench at Ai Everything Abu Dhabi—an exciting space for innovation, collaboration, and conversations shaping the future of AI, enterprise data, and strategic partnerships across the GCC.",
      image: "/ai_everything_abu_dhabi.jpg",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7516867408742023170"
    },
    { 
      id: 12, 
      badge: "Latest news",
      title: "Connecting Enterprise Data to Decisions That Drive Business Value",
      text: "Organizations collect data across multiple systems, but turning it into meaningful business insights requires understanding the context behind it. Building a stronger foundation for AI starts with connecting and contextualizing enterprise data around real business processes, customer relationships, and organizational goals.",
      image: "/business_understanding_ai.jpg",
      url: "https://www.linkedin.com/posts/data-bench_a-practical-guide-to-understanding-your-business-activity-7516551658244358146-3K_q"
    },
    { 
      id: 11, 
      badge: "Latest news",
      title: "Meet Reza Babaee — Technology & R&D Leader",
      text: "Meet Reza Babaee, Ph.D. — Technology & R&D Leader at Data Bench. Reza specializes in data integration, knowledge graphs, entity resolution, and NLP, connecting structured and unstructured data with large language models to turn complex enterprise data into actionable insights.",
      image: "/reza_babaee.jpg",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7515808770850230272"
    },
    { 
      id: 10, 
      badge: "Latest news",
      title: "Data Bench: Intelligent Data Platform",
      text: "Enterprises face critical challenges with disconnected databases, fragmented data sources, and missing context. Our Intelligent Data Platform integrates and harmonizes structured and unstructured assets, preparing organizations with reliable, context-rich data ready for next-generation AI.",
      image: "/intelligent_data_platform.jpg",
      url: "https://www.linkedin.com/posts/data-bench_data-bench-intelligent-data-platform-for-activity-7475606270373191680-PGQt?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAfTR_wBBByb0C7UERxOLxKheF6sLNa6Wx4"
    },
    { 
      id: 9, 
      badge: "Latest news",
      title: "Infusing Business Strategy with Data Analytics",
      text: "Unlocking true competitive advantage requires more than just collecting data—it demands infusing your business strategy with robust, governed data analytics. We help companies integrate strategic decision frameworks into modern data systems, empowering leaders with clear, context-rich intelligence that drives long-term growth.",
      image: "/business_strategy_analytics.jpg",
      url: "https://www.linkedin.com/posts/data-bench_infuse-business-strategy-with-data-analytics-activity-7475225962729693186-BU_h?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAfTR_wBBByb0C7UERxOLxKheF6sLNa6Wx4"
    },
    { 
      id: 8, 
      badge: "Latest news",
      title: "Data Modernization & AI Governance",
      text: "Enterprise AI adoption demands a trustworthy, secure, and governed data foundation. We help organizations modernize their infrastructure to establish precise data governance, preparing disparate data sources for secure, scale-ready AI integration.",
      image: "/data_modernization_governance.jpg",
      url: "https://www.linkedin.com/posts/data-bench_datamodernization-ai-datagovernance-activity-7472687639997861888-YN-M?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAfTR_wBBByb0C7UERxOLxKheF6sLNa6Wx4"
    },
    { 
      id: 6, 
      badge: "Latest news",
      title: "Why do AI Agents fail inside enterprises?",
      text: "Building the agent is often the easy part but challenge comes from disconnected data, unclear workflows, limited governance, and low adoption across teams. AI agents need context, access to reliable information, and processes they can operate within.",
      image: "/ai_ready_data.png",
      url: "https://www.linkedin.com/posts/data-bench_data-bench-intelligent-data-platform-for-activity-7470160318044913664-HXDx?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAfTR_wBBByb0C7UERxOLxKheF6sLNa6Wx4"
    },
    { 
      id: 0, 
      badge: "Latest news",
      title: "Data Bench: Intelligent Data Platform for AI-Ready Data",
      text: "We are excited to launch our new website! Guided by our belief that great decisions come from more than data—they come from understanding context—we help organizations integrate, harmonize, and transform fragmented information.",
      image: "/intelligent_data.png",
      url: "https://www.linkedin.com/posts/data-bench_data-bench-intelligent-data-platform-for-activity-7467260260987277312-dumE?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAfTR_wBBByb0C7UERxOLxKheF6sLNa6Wx4"
    },
    { 
      id: 2, 
      badge: "Latest news",
      title: "Toronto Tech Week: Homecoming",
      text: "The Data Bench team heard from an exceptional lineup of Canadian founders and technology leaders at Toronto Tech Week Homecoming, highlighting the scalable global tech transformation and resilient leadership shaping the future of innovation.",
      image: "/toronto_tech_week.png",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7465494536358686720"
    },
    { 
      id: 1, 
      badge: "Latest news",
      title: "Toronto Tech Week: Meet the Funds",
      text: "Toronto Tech Week is here and the energy is inspiring! Our CEO Matthew Linton joined the conversation at Meet the Funds to connect with the ambitious and fast-moving Canadian tech ecosystem.",
      image: "/meet_the_funds.png",
      url: "https://www.linkedin.com/posts/data-bench_torontotechweek-meetthefunds-databench-activity-7465069987737763840-0cI9?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAfTR_wBBByb0C7UERxOLxKheF6sLNa6Wx4"
    },
    { 
      id: 3, 
      badge: "Latest news",
      title: "Golden Records vs Multiple Customer Versions in MDM",
      text: "As AI adoption grows, trusted data foundations are key. Golden Records help create a unified, trusted view across the enterprise, overcoming duplicate customer records and disconnected systems to enable smarter and faster decision-making.",
      image: "/golden_records.png",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7463272428539064320"
    },
    { 
      id: 4, 
      badge: "Latest news",
      title: "Data Modernization for Enterprise AI Success",
      text: "Enterprise AI success depends on one thing: trusted, connected, and governed data. We help organizations modernize and activate their data through stable, semantic-first architectures to move efficiently from data chaos to structural clarity.",
      image: "/nextpost.png",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7462544398891839488"
    },
    { 
      id: 5, 
      badge: "Latest news",
      title: "AI Effectiveness Depends on Data Quality and Governance",
      text: "AI is only as effective as the data behind it. Fragmented systems, outdated records, and disconnected information make scaling much harder than expected. The companies advancing fastest are investing in data quality, governance, and structure first, building the foundation that allows AI to deliver meaningful outcomes at scale.",
      image: "/lastpost.png",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7460759333539217408"
    }
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const container = carouselRef.current;
      const isMobile = window.innerWidth < 768;
      const amount = isMobile ? container.clientWidth : (container.clientWidth / 3);
      container.scrollBy({
        left: direction === 'left' ? -amount : amount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="media" className="pt-16 pb-6 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="flex flex-col items-start gap-4">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 tracking-tight">
              {t('linkedin.title')}
            </h2>
            <a 
              href="https://www.linkedin.com/company/data-bench/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#0a66c2] font-semibold hover:opacity-80 transition-opacity"
            >
              <svg className="w-5 h-5 text-[#0a66c2] fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg> Follow Us
            </a>
          </div>
        </div>

        <div className="relative px-2">
          {/* Left Arrow */}
          <button 
            onClick={() => scroll('left')}
            className="absolute -left-2 md:-left-6 lg:-left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/95 backdrop-blur-xs border border-slate-200/70 shadow-md hover:shadow-lg flex items-center justify-center hover:bg-slate-50 text-slate-600 hover:text-emerald-600 active:scale-95 transition-all focus:outline-none"
            aria-label="Previous posts"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div 
            ref={carouselRef}
            className="flex overflow-x-auto gap-8 pb-6 scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {posts.map((post, idx) => (
              <div 
                key={post.id} 
                className="w-full md:w-[calc((100%-4rem)/3)] shrink-0 snap-start h-auto flex flex-col"
              >
                <motion.a 
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: (idx % 3) * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                  className="group flex flex-col h-full bg-[#f8f9fa] border border-slate-100 border-l-4 border-l-emerald-400 rounded-xl p-8 transition-all hover:shadow-xl hover:shadow-emerald-900/5 hover:border-emerald-100"
                >
                  <div className="mb-6 flex items-start justify-between">
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase tracking-widest rounded-full">
                      {post.badge}
                    </span>
                    <div className="opacity-80 group-hover:opacity-100 transition-opacity">
                      <svg className="w-5 h-5 text-[#0a66c2] fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                      </svg>
                    </div>
                  </div>

                  {/* Thumbnail Image */}
                  <div className="mb-6 rounded-xl overflow-hidden h-48 md:h-52 bg-slate-100 border border-slate-100 shadow-xs relative">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className={`w-full h-full object-cover ${post.id === 15 || post.id === 16 || post.id === 17 || post.id === 18 || post.id === 19 || post.id === 20 || post.id === 21 || post.id === 22 || post.id === 23 ? 'object-center' : 'object-top'} group-hover:scale-105 transition-transform duration-700`} 
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="flex-grow">
                    <h3 className="text-lg font-display font-bold text-[#1d4c6a] leading-tight mb-4 group-hover:text-emerald-700 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-slate-500 text-[14px] leading-relaxed line-clamp-3">
                      {post.text}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-200/50 flex items-center justify-between text-emerald-600 text-sm font-bold transition-all">
                    <span className="flex items-center gap-2 group-hover:text-emerald-700">
                      Read on LinkedIn
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
                  </div>
                </motion.a>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button 
            onClick={() => scroll('right')}
            className="absolute -right-2 md:-right-6 lg:-right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/95 backdrop-blur-xs border border-slate-200/70 shadow-md hover:shadow-lg flex items-center justify-center hover:bg-slate-50 text-slate-600 hover:text-emerald-600 active:scale-95 transition-all focus:outline-none"
            aria-label="Next posts"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

const FinalSection = () => {
  const { t } = useTranslation();
  
  const team = [
    { name: 'Matthew Linton', linkedin: 'https://www.linkedin.com/in/matthew-linton-1b6a453/?skipRedirect=true' },
    { name: 'Tucker Grant', linkedin: 'https://www.linkedin.com/in/tuckerkgrant/' },
    { name: 'Mark McLellan', linkedin: 'https://www.linkedin.com/in/markmclellan/' },
    { name: 'John Flett', linkedin: 'https://www.linkedin.com/in/john-flett-05a2a393/' },
    { name: 'Reza Babaee', linkedin: 'https://www.linkedin.com/in/reza-babaee/' }
  ];

  return (
    <section id="company" className="pt-12 pb-24 bg-white border-t border-emerald-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Company Overview & Reach Section */}
        <div className="mb-10">
          <div className="mb-6 flex flex-col items-start px-4">
            <h3 className="text-3xl md:text-4xl font-display font-bold text-slate-900 tracking-tight">Company</h3>
          </div>
          <div className="bg-slate-50/50 rounded-[4rem] p-8 md:p-16 border border-slate-100 relative overflow-hidden group">
            <div className="relative z-10 grid lg:grid-cols-3 gap-16 items-center">
              <div className="lg:col-span-1">
                <div className="mb-6 flex flex-col items-start">
                  <h4 className="text-2xl font-display font-bold text-slate-800 tracking-tight">Global Presence</h4>
                </div>
                <p className="text-lg text-slate-500 leading-relaxed font-medium">
                  Our teams are strategically located to serve global enterprises across multiple time zones.
                </p>
                <div className="mt-12 grid grid-cols-2 gap-6">
                  {['Toronto', 'Waterloo', 'London', 'Abu Dhabi'].map(loc => (
                    <div key={loc} className="flex items-center gap-3 text-sm text-slate-900 font-bold uppercase tracking-widest group/loc">
                      <div className="w-2 h-2 rounded-full bg-slate-400 group-hover/loc:bg-emerald-500 group-hover/loc:scale-125 transition-all" />
                      {loc}
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-2 aspect-video sm:aspect-auto min-h-0 sm:min-h-[400px] relative overflow-hidden rounded-[3rem] shadow-xl shadow-slate-200/50">
                <WorldMap />
              </div>
            </div>
            
            {/* Ambient Background Accents */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-slate-200/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-50/30 rounded-full blur-[120px] pointer-events-none" />
          </div>
        </div>

        {/* 3-Column Info Footer Row (Matching Image) */}
        <div id="contact" className="grid md:grid-cols-3 gap-16 pt-12 border-t border-slate-100">
          {/* Mission Column */}
          <div className="flex flex-col">
            <span className="text-xs font-black text-emerald-500 uppercase tracking-[0.2em] mb-6">Mission</span>
            <p className="text-[17px] text-slate-600 leading-relaxed font-medium">
              To empower organizations to transition from data chaos to structural clarity through flexible, intelligent data layers.
            </p>
          </div>

          {/* Executive Team Column */}
          <div className="flex flex-col">
            <span className="text-xs font-black text-emerald-500 uppercase tracking-[0.2em] mb-6">Executive Team</span>
            <ul className="flex flex-col gap-4">
              {team.map(member => (
                <li key={member.name} className="flex items-center gap-3 group">
                  <span className="text-lg font-display font-medium text-slate-600 group-hover:text-emerald-600 transition-colors">
                    {member.name}
                  </span>
                  <a 
                    href={member.linkedin} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-slate-400 hover:text-[#0a66c2] transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us Column */}
          <div className="flex flex-col">
            <span className="text-xs font-black text-emerald-500 uppercase tracking-[0.2em] mb-6">Contact Us</span>
            <div className="flex flex-col gap-4">
              <div>
                <a href="mailto:contact@databench.co" className="text-lg font-display font-medium text-slate-600 hover:text-emerald-600 transition-colors">
                  contact@databench.co
                </a>
              </div>
              <div>
                <a href="mailto:partnership@databench.co" className="text-lg font-display font-medium text-slate-600 hover:text-emerald-600 transition-colors">
                  partnership@databench.co
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Main App ---

function isDiscoveryRoute(path: string, hash: string): boolean {
  const normalizedPath = path.replace(/\/+$/, '').toLowerCase() || '/';
  const normalizedHash = hash.replace(/^#\/?|\/+$/g, '').toLowerCase();
  return (
    normalizedPath === '/dicovery' ||
    normalizedPath === '/discovery' ||
    normalizedHash === 'dicovery' ||
    normalizedHash === 'discovery'
  );
}

export default function App() {
  const [isDiscovery, setIsDiscovery] = useState(() =>
    typeof window !== 'undefined'
      ? isDiscoveryRoute(window.location.pathname, window.location.hash)
      : false
  );

  useEffect(() => {
    const syncRoute = () => {
      setIsDiscovery(
        isDiscoveryRoute(window.location.pathname, window.location.hash)
      );
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => {
    document.title = isDiscovery
      ? 'Data Bench | Book a Discovery Call'
      : 'Data Bench';
  }, [isDiscovery]);

  const navigateTo = (targetPath: string) => {
    window.history.pushState({}, '', targetPath);
    setIsDiscovery(isDiscoveryRoute(targetPath, ''));
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  if (isDiscovery) {
    return <DiscoveryLeadPage onNavigateHome={() => navigateTo('/')} />;
  }

  return (
    <div className="min-h-screen bg-white font-sans text-emerald-950 selection:bg-emerald-200 selection:text-emerald-900">
      <Navbar />
      
      <main>
        <Hero />
        <IntelligentDataPlatform />
        <ResultSection />
        <AIDataLayerSection />
        <SecuritySection />
        <UseCasesSection />
        <LinkedInSection />
        <PartnershipSection />
        <FinalSection />
      </main>

      <Footer onOpenDiscovery={() => navigateTo('/dicovery')} />
    </div>
  );
}
