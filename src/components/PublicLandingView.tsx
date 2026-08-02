import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Brain, Layers, Cpu, CheckCircle2, ArrowRight, Lock, Eye, Database, Sparkles, AlertTriangle, FileText, Activity } from 'lucide-react';
import { UserRole } from '../../shared/types/common.js';

interface PublicLandingViewProps {
  onLogin: (email: string, role: UserRole) => void;
  onExploreDemo: () => void;
}

export const PublicLandingView: React.FC<PublicLandingViewProps> = ({ onLogin, onExploreDemo }) => {
  const [activeTab, setActiveTab] = useState<'agents' | 'guardrails' | 'audit' | 'evidence'>('agents');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-purple-500 selection:text-white">
      
      {/* Landing Header */}
      <nav className="border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-purple-500/20 text-white font-extrabold">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight text-white">VeriReview AI</span>
              <span className="ml-2 text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800">
                Enterprise v1.0
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onLogin('hr.admin@verireview.ai', 'HR_ADMIN')}
              className="text-xs font-semibold px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all"
            >
              Sign In
            </button>
            <button
              onClick={onExploreDemo}
              className="text-xs font-bold px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-600/30 transition-all flex items-center gap-1.5"
            >
              <span>Launch Command Center</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden py-20 px-6 max-w-7xl mx-auto w-full text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))]" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 space-y-6 max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-800/80 text-purple-300 text-xs font-semibold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            <span>Store-and-Forward AI Architecture for Enterprise HR Governance</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight">
            Bias-Aware Performance Intelligence with <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400">Cryptographic Compliance</span>
          </h1>

          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Eliminate recency weight, source imbalance, and hallucinations in performance reviews. VeriReview AI runs a 5-Agent pipeline that atomizes raw feedback, enforces guardrails, and records immutable audit ledgers.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => onLogin('hr.admin@verireview.ai', 'HR_ADMIN')}
              className="px-6 py-3.5 bg-purple-600 hover:bg-purple-500 text-white text-sm font-bold rounded-xl shadow-xl shadow-purple-600/25 transition-all flex items-center gap-2"
            >
              <span>Demo as HR Governance Admin</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onLogin('marcus.manager@verireview.ai', 'MANAGER')}
              className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold rounded-xl border border-slate-700 transition-all flex items-center gap-2"
            >
              <span>Demo as Engineering Manager</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Interactive Architectural Showcase */}
      <div className="max-w-7xl mx-auto px-6 py-12 w-full">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-8">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div>
              <h2 className="text-2xl font-black text-white tracking-tight">System Architecture Pillars</h2>
              <p className="text-xs text-slate-400 mt-1">Explore how VeriReview AI turns unstructured feedback into cited, bias-checked evaluations.</p>
            </div>

            {/* Pillar Selector Tabs */}
            <div className="flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700 text-xs">
              <button
                onClick={() => setActiveTab('agents')}
                className={`px-4 py-2 rounded-lg font-bold transition-all ${
                  activeTab === 'agents' ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                5-Agent Pipeline
              </button>
              <button
                onClick={() => setActiveTab('guardrails')}
                className={`px-4 py-2 rounded-lg font-bold transition-all ${
                  activeTab === 'guardrails' ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                Bias Guardrails
              </button>
              <button
                onClick={() => setActiveTab('audit')}
                className={`px-4 py-2 rounded-lg font-bold transition-all ${
                  activeTab === 'audit' ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                Immutable Audit Log
              </button>
              <button
                onClick={() => setActiveTab('evidence')}
                className={`px-4 py-2 rounded-lg font-bold transition-all ${
                  activeTab === 'evidence' ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                Evidence Atomization
              </button>
            </div>
          </div>

          {/* Active Tab Panel */}
          {activeTab === 'agents' && (
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="p-5 bg-slate-800/50 border border-slate-700/80 rounded-2xl space-y-3">
                <div className="w-8 h-8 rounded-lg bg-blue-950 text-blue-400 border border-blue-800 flex items-center justify-center font-bold text-xs">01</div>
                <h3 className="font-bold text-sm text-white">Collector Agent</h3>
                <p className="text-xs text-slate-400">Ingests peer, manager, and self-assessment notes into normalized atomic facts.</p>
              </div>

              <div className="p-5 bg-slate-800/50 border border-slate-700/80 rounded-2xl space-y-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-950 text-indigo-400 border border-indigo-800 flex items-center justify-center font-bold text-xs">02</div>
                <h3 className="font-bold text-sm text-white">Retrieval Agent</h3>
                <p className="text-xs text-slate-400">Enforces min 0.3 coverage floor across source feedback to prevent cherry-picking.</p>
              </div>

              <div className="p-5 bg-slate-800/50 border border-slate-700/80 rounded-2xl space-y-3">
                <div className="w-8 h-8 rounded-lg bg-amber-950 text-amber-400 border border-amber-800 flex items-center justify-center font-bold text-xs">03</div>
                <h3 className="font-bold text-sm text-white">Bias Detection</h3>
                <p className="text-xs text-slate-400">Scans for recency bias, source imbalance, sentiment spikes, and uncited claims.</p>
              </div>

              <div className="p-5 bg-slate-800/50 border border-slate-700/80 rounded-2xl space-y-3">
                <div className="w-8 h-8 rounded-lg bg-teal-950 text-teal-400 border border-teal-800 flex items-center justify-center font-bold text-xs">04</div>
                <h3 className="font-bold text-sm text-white">Synthesis Agent</h3>
                <p className="text-xs text-slate-400">Generates objective review drafts with strict citation mapping to evidence nodes.</p>
              </div>

              <div className="p-5 bg-slate-800/50 border border-slate-700/80 rounded-2xl space-y-3">
                <div className="w-8 h-8 rounded-lg bg-purple-950 text-purple-400 border border-purple-800 flex items-center justify-center font-bold text-xs">05</div>
                <h3 className="font-bold text-sm text-white">Human Review</h3>
                <p className="text-xs text-slate-400">Allows managers to edit drafts while recording immutable human override diffs.</p>
              </div>
            </div>
          )}

          {activeTab === 'guardrails' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-slate-800/40 border border-slate-700 rounded-2xl space-y-4">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                  <AlertTriangle className="w-5 h-5" />
                  <span>Automated Bias Flags & Severity Categorization</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  The Bias Detection Agent runs 4 guardrail models against every generated draft:
                </p>
                <ul className="space-y-2 text-xs text-slate-400">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> <strong>Recency Weight:</strong> Flags evaluations over-indexing on recent 30-day feedback.</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> <strong>Source Imbalance:</strong> Detects missing peer perspective or manager dominance.</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> <strong>Sentiment Extremity:</strong> Highlights emotive adjectives lacking quantitative backup.</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> <strong>Unsupported Claims:</strong> Blocks claims that lack indexed atomic evidence nodes.</li>
                </ul>
              </div>

              <div className="p-6 bg-slate-800/40 border border-slate-700 rounded-2xl space-y-4">
                <div className="flex items-center gap-2 text-purple-400 font-bold text-sm">
                  <Shield className="w-5 h-5" />
                  <span>Mandatory Human Override Acknowledgment</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  High-severity bias flags cannot be ignored. Managers must explicitly acknowledge the flag and provide justification before finalizing the report.
                </p>
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300 font-mono">
                  `ACK_REQUIRED: High severity flag requires mandatory human reviewer justification.`
                </div>
              </div>
            </div>
          )}

          {activeTab === 'audit' && (
            <div className="p-6 bg-slate-800/40 border border-slate-700 rounded-2xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-purple-400 font-bold text-sm">
                  <Lock className="w-5 h-5" />
                  <span>Immutable Cryptographic Audit Trail</span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800 uppercase">
                  Append-Only Ledger
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Every state transition, AI draft modification, manager edit, and feedback submission is permanently written to an append-only audit stream.
              </p>
            </div>
          )}

          {activeTab === 'evidence' && (
            <div className="p-6 bg-slate-800/40 border border-slate-700 rounded-2xl space-y-4">
              <div className="flex items-center gap-2 text-teal-400 font-bold text-sm">
                <Database className="w-5 h-5" />
                <span>Atomic Evidence Extraction & Citation Map</span>
              </div>
              <p className="text-xs text-slate-300">
                Feedback isn't just processed as raw text. The Collector Agent segments inputs into distinct atomic facts tagged with sentiment, date, and source type, providing traceable line-by-line citations for every review assertion.
              </p>
            </div>
          )}

        </div>
      </div>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-800/80 py-8 px-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>© 2026 VeriReview AI • Enterprise Governance Engine</div>
          <div className="flex items-center gap-4">
            <span>Privacy & Compliance</span>
            <span>GDPR / SOC2 Ready</span>
            <span>Audit Ledger API</span>
          </div>
        </div>
      </footer>

    </div>
  );
};
