"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Building2, GraduationCap, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import { APP_NAME, APP_TAGLINE } from "@/lib/constants";
import { SectionCard } from "@/components/SectionCard";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { PremiumBadge } from "@/components/ui/premium-badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import { FloatingGlow } from "@/components/ui/floating-glow";
import { PageContainer } from "@/components/ui/page-container";

const features = [
  {
    title: "Natural Conversation Layer",
    description: "A polished chat interface built for students with guided prompts, clear feedback, and premium readability.",
    icon: <Sparkles className="h-5 w-5" />
  },
  {
    title: "Gemini Reasoning Engine",
    description: "Gemini handles intent understanding, educational reasoning, and concise guidance across academic topics.",
    icon: <BrainCircuit className="h-5 w-5" />
  },
  {
    title: "Dynamic Knowledge Sources",
    description: "College Scorecard, Wikipedia, and OpenAlex enrich responses when structured education facts are needed.",
    icon: <Building2 className="h-5 w-5" />
  }
];

const benefits = [
  "Assignment-ready architecture with clear 3-layer explainability",
  "Education-only domain safety with graceful fallback behavior",
  "Modern UI/UX suitable for viva demos and portfolio showcase",
  "No database required while still supporting dynamic knowledge retrieval"
];

export default function LandingPage() {
  return (
    <PageContainer className="relative pb-20 pt-8 sm:pt-12">
      <FloatingGlow className="left-[-140px] top-20 h-80 w-80 animate-pulseGlow" />
      <FloatingGlow className="right-[-120px] top-[280px] h-[340px] w-[340px] animate-float" />

      <section className="relative overflow-hidden">
        <GlassCard className="relative overflow-hidden p-7 sm:p-10 lg:p-14">
          <AnimatedGrid />
          <div className="relative">
            <PremiumBadge>Premium Education AI Assistant</PremiumBadge>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 max-w-5xl text-balance font-display text-4xl font-semibold leading-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
            >
              {APP_NAME}
            </motion.h1>
            <p className="mt-4 max-w-3xl text-lg text-slate-800/90 dark:text-slate-200/90">{APP_TAGLINE}</p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-700/90 dark:text-slate-300/85">
              Designed for modern academic counseling, EduGuide AI combines polished UX, explainable architecture, and Gemini-powered intelligence to
              guide students through courses, universities, careers, and core concepts.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/chat">
                <Button variant="gradient">
                  <GraduationCap className="h-4 w-4" />
                  Open EduGuide Chat
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href="#architecture">
                <Button variant="ghost">
                  <Workflow className="h-4 w-4" />
                  Explore Architecture
                </Button>
              </a>
            </div>
          </div>
        </GlassCard>
      </section>

      <section className="mt-12 grid gap-4 md:grid-cols-3">
        {features.map((feature, index) => (
          <motion.div key={feature.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * index }}>
            <SectionCard title={feature.title} description={feature.description} icon={feature.icon} />
          </motion.div>
        ))}
      </section>

      <section id="architecture" className="mt-12">
        <GlassCard className="p-7 sm:p-10">
          <SectionHeading
            eyebrow="Architecture"
            title="Three-layer structure built for clarity, demos, and technical confidence"
            description="The system uses public APIs as dynamic knowledge sources while preserving a clean separation between UI, inference, and knowledge layers."
          />
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-sm text-slate-700 dark:text-slate-200">Layer 1: Natural Language Interface</div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-sm text-slate-700 dark:text-slate-200">Layer 2: Gemini Inference + Control Layer</div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-sm text-slate-700 dark:text-slate-200">Layer 3: Knowledge APIs (College/Wiki/OpenAlex)</div>
          </div>
        </GlassCard>
      </section>

      <section className="mt-12">
        <GlassCard className="p-7 sm:p-10">
          <SectionHeading
            eyebrow="Why EduGuide AI"
            title="Built to feel like a premium education product, not a rough class prototype"
            description="Every screen is optimized for readability, trust, and presentation quality so you can confidently showcase your coursework."
          />
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {benefits.map((item) => (
              <div key={item} className="flex items-start gap-2 rounded-2xl border border-white/20 bg-white/10 p-4 text-sm text-slate-700 dark:text-slate-200">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                {item}
              </div>
            ))}
          </div>
        </GlassCard>
      </section>
    </PageContainer>
  );
}
