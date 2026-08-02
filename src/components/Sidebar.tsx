import React from 'react';
import { LayoutDashboard, FileText, Search, ShieldCheck, History, AlertTriangle, Layers, Settings, Users, MessageSquarePlus, Sparkles } from 'lucide-react';
import { UserRole } from '../../shared/types/common.js';

interface SidebarProps {
  currentTab: string;
  onNavigate: (tab: string) => void;
  userRole: UserRole;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, onNavigate, userRole }) => {
  const isHr = userRole === 'HR_ADMIN';
  const isManager = userRole === 'MANAGER' || isHr;

  return (
    <aside className="w-64 bg-slate-900/95 border-r border-slate-800/80 text-slate-300 flex flex-col justify-between p-4 shrink-0 min-h-[calc(100vh-4rem)]">
      <div className="space-y-6">
        
        {/* Main Section */}
        <div>
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-3">
            Core Workspace
          </div>
          <nav className="space-y-1">
            <button
              onClick={() => onNavigate('dashboard')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                currentTab === 'dashboard'
                  ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30 shadow-sm'
                  : 'hover:bg-slate-800/80 text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <LayoutDashboard className="w-4 h-4 text-purple-400" />
                <span>Dashboard</span>
              </div>
            </button>

            <button
              onClick={() => onNavigate('organization')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                currentTab === 'organization'
                  ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30 shadow-sm'
                  : 'hover:bg-slate-800/80 text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <Users className="w-4 h-4 text-pink-400" />
                <span>Organization</span>
              </div>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-pink-950 text-pink-300 border border-pink-800">
                SaaS
              </span>
            </button>

            {isManager && (
              <button
                onClick={() => onNavigate('reviews')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  currentTab === 'reviews' || currentTab === 'workspace'
                    ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30 shadow-sm'
                    : 'hover:bg-slate-800/80 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-indigo-400" />
                  <span>Review Workspace</span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800">
                  Active
                </span>
              </button>
            )}

            <button
              onClick={() => onNavigate('feedback')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                currentTab === 'feedback'
                  ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30 shadow-sm'
                  : 'hover:bg-slate-800/80 text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <MessageSquarePlus className="w-4 h-4 text-emerald-400" />
                <span>Submit Feedback</span>
              </div>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                Atomic
              </span>
            </button>
          </nav>
        </div>

        {/* Intelligence & Evidence */}
        <div>
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-3">
            AI & Evidence Nodes
          </div>
          <nav className="space-y-1">
            <button
              onClick={() => onNavigate('evidence')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                currentTab === 'evidence'
                  ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30 shadow-sm'
                  : 'hover:bg-slate-800/80 text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <Search className="w-4 h-4 text-amber-400" />
                <span>Evidence Explorer</span>
              </div>
            </button>

            <button
              onClick={() => onNavigate('bias')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                currentTab === 'bias'
                  ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30 shadow-sm'
                  : 'hover:bg-slate-800/80 text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-yellow-400" />
                <span>Bias Guardrails</span>
              </div>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
                4 Rules
              </span>
            </button>
          </nav>
        </div>

        {/* Governance & Admin (HR / Admin) */}
        {isHr && (
          <div>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-3">
              Governance & Compliance
            </div>
            <nav className="space-y-1">
              <button
                onClick={() => onNavigate('audit')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  currentTab === 'audit'
                    ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30 shadow-sm'
                    : 'hover:bg-slate-800/80 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <History className="w-4 h-4 text-purple-400" />
                  <span>Audit Center</span>
                </div>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800">
                  Ledger
                </span>
              </button>

              <button
                onClick={() => onNavigate('ops-queue')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  currentTab === 'ops-queue'
                    ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30 shadow-sm'
                    : 'hover:bg-slate-800/80 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  <span>Operations Queue</span>
                </div>
              </button>

              <button
                onClick={() => onNavigate('agents-health')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  currentTab === 'agents-health'
                    ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30 shadow-sm'
                    : 'hover:bg-slate-800/80 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Layers className="w-4 h-4 text-teal-400" />
                  <span>5-Agent Matrix</span>
                </div>
              </button>
            </nav>
          </div>
        )}

      </div>

      <div className="pt-4 border-t border-slate-800/80 text-[11px] text-slate-500 text-center flex flex-col gap-1">
        <div className="flex items-center justify-center gap-1.5 text-slate-400 font-semibold">
          <Sparkles className="w-3 h-3 text-purple-400" />
          <span>VeriReview Engine v1.0</span>
        </div>
        <div className="text-[10px] text-slate-600">Store-and-Forward Compliance</div>
      </div>
    </aside>
  );
};
