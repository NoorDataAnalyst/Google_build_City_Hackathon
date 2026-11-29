import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageView, UserRole } from '../../types/research';
import { Button } from '../ui/Button';

interface NavbarProps {
  currentPage: PageView;
  role: UserRole;
  onNavigate: (page: PageView, options?: { beginnerOnly?: boolean }) => void;
  onOpenPostOpportunity: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  role,
  onNavigate,
  onOpenPostOpportunity,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks: { label: string; page: PageView }[] =
    role === UserRole.STUDENT
      ? [
          { label: 'Home', page: 'home' },
          { label: 'Explore Research', page: 'explore' },
          { label: 'Find Surveys', page: 'surveys' },
          { label: 'My Applications', page: 'applications' },
          { label: 'Dashboard', page: 'dashboard' },
          { label: 'Profile', page: 'profile' },
        ]
      : [
          { label: 'Home', page: 'home' },
          { label: 'Explore Research', page: 'explore' },
          { label: 'Find Surveys', page: 'surveys' },
          { label: 'Manage Projects', page: 'manage-projects' },
          { label: 'Applications Received', page: 'applications-received' },
          { label: 'Dashboard', page: 'dashboard' },
          { label: 'Profile', page: 'profile' },
        ];

  const handleLinkClick = (page: PageView) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-md"
        >
          ResearchConnect
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 overflow-x-auto"
        >
          {navLinks.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleLinkClick(item.page)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  isActive
                    ? 'text-indigo-700 border-indigo-600'
                    : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          {role === UserRole.RESEARCHER ? (
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setMobileOpen(false);
                onOpenPostOpportunity();
              }}
              className="hidden sm:inline-flex"
            >
              Post Opportunity
            </Button>
          ) : (
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('explore', { beginnerOnly: true });
              }}
              className="hidden sm:inline-flex"
            >
              Start Your Journey
            </Button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {navLinks.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleLinkClick(item.page)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
          <div className="pt-2 border-t border-slate-100">
            {role === UserRole.RESEARCHER ? (
              <Button
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPostOpportunity();
                }}
              >
                Post Opportunity
              </Button>
            ) : (
              <Button
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate('explore', { beginnerOnly: true });
                }}
              >
                Start Your Journey
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
