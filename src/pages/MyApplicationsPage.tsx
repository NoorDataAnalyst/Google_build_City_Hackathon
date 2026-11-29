import React, { useMemo, useState } from 'react';
import { ArrowRight, Trash2 } from 'lucide-react';
import { Application, ApplicationStatus, PageView } from '../types/research';
import { StatusIndicator } from '../components/ui/StatusIndicator';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';

interface MyApplicationsPageProps {
  studentName: string;
  applications: Application[];
  onWithdraw: (applicationId: string) => void;
  onNavigate: (page: PageView) => void;
}

export const MyApplicationsPage: React.FC<MyApplicationsPageProps> = ({
  studentName,
  applications,
  onWithdraw,
  onNavigate,
}) => {
  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | 'All'>('All');
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);

  const myApps = useMemo(
    () =>
      applications.filter(
        (a) => a.studentName.toLowerCase() === studentName.toLowerCase()
      ),
    [applications, studentName]
  );

  const filteredApps = useMemo(() => {
    if (statusFilter === 'All') return myApps;
    return myApps.filter((a) => a.status === statusFilter);
  }, [myApps, statusFilter]);

  const filterTabs: (ApplicationStatus | 'All')[] = [
    'All',
    ApplicationStatus.PENDING,
    ApplicationStatus.UNDER_REVIEW,
    ApplicationStatus.ACCEPTED,
    ApplicationStatus.REJECTED,
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            My Research Applications
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600">
            Track review progress and revisit your submitted project statements.
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={() => onNavigate('explore')}>
          Browse Opportunities
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit">
        {filterTabs.map((tab) => {
          const count =
            tab === 'All'
              ? myApps.length
              : myApps.filter((a) => a.status === tab).length;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                statusFilter === tab
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab} ({count})
            </button>
          );
        })}
      </div>

      {/* Applications List */}
      {filteredApps.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
          <h2 className="text-lg font-semibold text-slate-900">
            {myApps.length === 0
              ? 'You have not submitted any applications yet'
              : `No applications marked as ${statusFilter}`}
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Explore beginner-friendly research assistantships and submit your first statement of
            interest in a few minutes.
          </p>
          <div className="pt-2">
            <Button variant="secondary" onClick={() => onNavigate('explore')}>
              Explore Research Opportunities
            </Button>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-5">Research Project</th>
                  <th className="py-3.5 px-5">Lead Researcher</th>
                  <th className="py-3.5 px-5">Submitted</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredApps.map((app) => (
                  <tr key={app.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 px-5">
                      <p className="font-semibold text-slate-900">{app.opportunityTitle}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{app.domain}</p>
                    </td>
                    <td className="py-4 px-5">
                      <p className="text-slate-900 font-medium">{app.researcherName}</p>
                      <p className="text-xs text-slate-500">{app.researcherAffiliation}</p>
                    </td>
                    <td className="py-4 px-5 text-xs text-slate-600 font-mono tabular-nums whitespace-nowrap">
                      {app.submittedAt}
                    </td>
                    <td className="py-4 px-5">
                      <StatusIndicator status={app.status} />
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedApp(app)}
                      >
                        View Statement
                      </Button>
                      {app.status === ApplicationStatus.PENDING && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onWithdraw(app.id)}
                          aria-label={`Withdraw application for ${app.opportunityTitle}`}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Withdraw
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Application Detail Modal */}
      <Modal
        open={Boolean(selectedApp)}
        onClose={() => setSelectedApp(null)}
        title={selectedApp?.opportunityTitle || ''}
        subtitle={
          selectedApp
            ? `${selectedApp.researcherName} · Submitted ${selectedApp.submittedAt}`
            : undefined
        }
      >
        {selectedApp && (
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-slate-200">
              <span className="text-xs font-medium text-slate-500">Current Application Status</span>
              <StatusIndicator status={selectedApp.status} />
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-500 mb-1">Academic Background</h3>
              <p className="text-slate-900">
                {selectedApp.academicBackground} · {selectedApp.university}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-500 mb-1">Relevant Skills</h3>
              <p className="text-slate-800">{selectedApp.relevantSkills.join(', ')}</p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-500 mb-1">Why I Am Interested</h3>
              <p className="text-slate-700 leading-relaxed">{selectedApp.whyInterested}</p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-500 mb-1">
                Planned Contribution
              </h3>
              <p className="text-slate-700 leading-relaxed">{selectedApp.contribution}</p>
            </div>

            {selectedApp.relevantExperience && (
              <div>
                <h3 className="text-xs font-semibold text-slate-500 mb-1">
                  Relevant Experience
                </h3>
                <p className="text-slate-700">{selectedApp.relevantExperience}</p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};
