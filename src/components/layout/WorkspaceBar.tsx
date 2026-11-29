import React from 'react';
import { GraduationCap, Microscope, Plus, RotateCcw } from 'lucide-react';
import { PageView, UserRole } from '../../types/research';
import { isSupabaseConfigured } from '../../services/storageService';

interface WorkspaceBarProps {
  role: UserRole;
  userName: string;
  onSwitchRole: (role: UserRole) => void;
  onNavigate: (page: PageView) => void;
  onOpenPostOpportunity: () => void;
  onResetDemo: () => void;
}

export const WorkspaceBar: React.FC<WorkspaceBarProps> = ({
  role,
  userName,
  onSwitchRole,
  onNavigate,
  onOpenPostOpportunity,
  onResetDemo,
}) => {
  const supabaseReady = isSupabaseConfigured();

  return (
    <div className="bg-slate-100/80 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          <span className="font-medium text-slate-800">
            {supabaseReady ? 'Connected Workspace' : 'Demo Mode (Browser Storage)'}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Signed in as <strong className="font-semibold text-slate-900">{userName}</strong>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {role === UserRole.RESEARCHER && (
            <div className="hidden md:flex items-center gap-3 text-xs font-medium text-slate-700 mr-2">
              <button
                type="button"
                onClick={onOpenPostOpportunity}
                className="inline-flex items-center gap-1 text-indigo-700 hover:text-indigo-900 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                Post Opportunity
              </button>
              <span className="text-slate-300" aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onNavigate('manage-projects')}
                className="hover:text-slate-900 cursor-pointer whitespace-nowrap shrink-0"
              >
                Manage Projects
              </button>
              <span className="text-slate-300" aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onNavigate('applications-received')}
                className="hover:text-slate-900 cursor-pointer whitespace-nowrap shrink-0"
              >
                Applications Received
              </button>
            </div>
          )}

          {/* Segmented Role Switcher */}
          <div
            className="inline-flex items-center p-0.5 bg-slate-200/80 rounded-lg"
            role="group"
            aria-label="Switch user role"
          >
            <button
              type="button"
              onClick={() => onSwitchRole(UserRole.STUDENT)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                role === UserRole.STUDENT
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              Student
            </button>
            <button
              type="button"
              onClick={() => onSwitchRole(UserRole.RESEARCHER)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                role === UserRole.RESEARCHER
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Microscope className="w-3.5 h-3.5" />
              Researcher
            </button>
          </div>

          <button
            type="button"
            onClick={onResetDemo}
            title="Reset demo data to initial sample state"
            className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Demo
          </button>
        </div>
      </div>
    </div>
  );
};
