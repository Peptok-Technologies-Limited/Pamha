import React from 'react';
import { 
  MessageSquareWarning, 
  HeartHandshake, 
  Lightbulb, 
  TrendingUp, 
  Clock, 
  ShieldAlert, 
  Award,
  ArrowRight
} from 'lucide-react';
import { PageId } from '../../types/pamha';

interface ProblemSectionProps {
  onNavigate: (page: PageId) => void;
}

export const ProblemSection: React.FC<ProblemSectionProps> = ({ onNavigate }) => {
  const capabilities = [
    {
      icon: MessageSquareWarning,
      title: 'Language Intelligence',
      challenge: 'Generic LLMs lack specialized affective tokenization, producing sterile responses or clinical over-diagnoses that alienate vulnerable users.'
    },
    {
      icon: HeartHandshake,
      title: 'Emotional Interpretation',
      challenge: 'Decoding complex, multi-layered human emotional nuance requires deep affective context, not simple sentiment polarity analysis.'
    },
    {
      icon: Lightbulb,
      title: 'Personalised Insights',
      challenge: 'Extracting actionable, evidence-informed behavioral themes from qualitative journaling demands scientifically grounded synthesis models.'
    },
    {
      icon: TrendingUp,
      title: 'Longitudinal Wellbeing Measurement',
      challenge: 'Tracking mental health progress requires continuous, multi-dimensional mathematical scoring rather than crude 1-to-10 subjective self-ratings.'
    },
    {
      icon: Clock,
      title: 'Contextual Memory',
      challenge: 'Retaining conversational continuity across weeks requires strict user-governed consent controls and instant right-to-erasure guarantees.'
    },
    {
      icon: ShieldAlert,
      title: 'Safety Mechanisms',
      challenge: 'Detecting acute crisis markers and enforcing clinical boundaries demands sub-50ms deterministic guardrails with guaranteed zero-hallucination escalation.'
    },
    {
      icon: Award,
      title: 'Professional Trust & Verification',
      challenge: 'Validating therapist credentials, statutory registry standing, and disciplinary history manually creates weeks of administrative delay.'
    }
  ];

  return (
    <section className="py-20 bg-[#070B14] border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-xs font-mono font-medium text-indigo-400 mb-2">
            The Industry Challenge
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight leading-tight text-balance">
            Mental-health platforms need more than a chatbot.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed text-balance">
            Building meaningful digital mental-health experiences requires several sophisticated disciplines operating in unison. Developing and maintaining each capability in-house is prohibitively complex, resource-heavy, and legally fraught.
          </p>
        </div>

        {/* 7 Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="p-6 rounded-xl bg-[#0B1120] border border-slate-800/80 flex flex-col justify-between hover:border-slate-700 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-indigo-950/60 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono text-slate-400">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {cap.challenge}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Solution Callout Card occupying the 8th slot */}
          <div className="p-6 rounded-xl bg-gradient-to-br from-indigo-950/60 to-slate-900 border border-indigo-500/40 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-indigo-300 mb-2 font-semibold">
                THE PAMHA ARCHITECTURE
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Unified Backend Infrastructure
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Rather than building isolated models from scratch, platforms integrate PAMHA as a single, modular intelligence layer accessible via secure APIs.
              </p>
            </div>
            
            <div className="pt-6">
              <button
                onClick={() => onNavigate('platform')}
                className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
              >
                <span>Explore PAMHA Modules</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
