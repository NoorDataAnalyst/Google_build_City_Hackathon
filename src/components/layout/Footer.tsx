import React from 'react';
import { PageView, UserRole } from '../../types/research';

interface FooterProps {
  role: UserRole;
  onNavigate: (page: PageView, options?: { beginnerOnly?: boolean }) => void;
}

export const Footer: React.FC<FooterProps> = ({ role, onNavigate }) => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-100">
          <div className="md:col-span-2 space-y-3">
            <span className="text-lg font-bold tracking-tight text-slate-900">
              ResearchConnect
            </span>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              Academic collaboration platform connecting university students, faculty mentors, and
              independent researchers. Built for accessible undergraduate research discovery and
              ethical participant recruitment.
            </p>
            <p className="text-xs text-slate-500">
              Built for GDG on Campus, COMSATS Lahore 48-Hour Hackathon
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-900 mb-3">Platform</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('explore')}
                  className="hover:text-slate-900 cursor-pointer"
                >
                  Explore Research
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('explore', { beginnerOnly: true })}
                  className="hover:text-slate-900 cursor-pointer"
                >
                  Start Your Research Journey
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('surveys')}
                  className="hover:text-slate-900 cursor-pointer"
                >
                  Research Survey Hub
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-900 mb-3">Workspace</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="hover:text-slate-900 cursor-pointer"
                >
                  {role === UserRole.STUDENT ? 'Student Dashboard' : 'Researcher Dashboard'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      role === UserRole.STUDENT ? 'applications' : 'applications-received'
                    )
                  }
                  className="hover:text-slate-900 cursor-pointer"
                >
                  {role === UserRole.STUDENT ? 'My Applications' : 'Applications Received'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('profile')}
                  className="hover:text-slate-900 cursor-pointer"
                >
                  Academic Profile
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 ResearchConnect. Academic Collaboration MVP.</p>
          <p>Demo mode persists data locally in your browser.</p>
        </div>
      </div>
    </footer>
  );
};
