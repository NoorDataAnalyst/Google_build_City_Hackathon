import React, { useMemo, useState } from 'react';
import { Lock, Plus, Unlock, UserCog, Users } from 'lucide-react';
import {
  Application,
  ApplicationStatus,
  Opportunity,
  PageView,
  ResearcherProfile,
} from '../types/research';
import { Button } from '../components/ui/Button';
import { StatusIndicator } from '../components/ui/StatusIndicator';
import { Modal } from '../components/ui/Modal';

interface ResearcherDashboardPageProps {
  activeSection: 'dashboard' | 'manage-projects' | 'applications-received';
  profile: ResearcherProfile;
  opportunities: Opportunity[];
  applications: Application[];
  onNavigate: (page: PageView) => void;
  onOpenPostOpportunity: () => void;
  onToggleOpportunityStatus: (opportunityId: string) => void;
  onUpdateApplicationStatus: (applicationId: string, status: ApplicationStatus) => void;
}

export const ResearcherDashboardPage: React.FC<ResearcherDashboardPageProps> = ({
  activeSection,
  profile,
  opportunities,
  applications,
  onNavigate,
  onOpenPostOpportunity,
  onToggleOpportunityStatus,
  onUpdateApplicationStatus,
}) => {
  const [selectedProjectFilter, setSelectedProjectFilter] = useState<string>('All');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<ApplicationStatus | 'All'>('All');
  const [reviewingApp, setReviewingApp] = useState<Application | null>(null);

  const myProjects = useMemo(
    () =>
      opportunities.filter(
        (opp) =>
          opp.researcherId === profile.id ||
          opp.researcherName.toLowerCase() === profile.fullName.toLowerCase()
      ),
    [opportunities, profile.id, profile.fullName]
  );

  const myProjectIds = useMemo(() => new Set(myProjects.map((p) => p.id)), [myProjects]);

  const receivedApplications = useMemo(
    () =>
      applications.filter(
        (app) =>
          myProjectIds.has(app.opportunityId) ||
          app.researcherName.toLowerCase() === profile.fullName.toLowerCase()
      ),
    [applications, myProjectIds, profile.fullName]
  );

  const filteredApplications = useMemo(() => {
    return receivedApplications.filter((app) => {
      if (selectedProjectFilter !== 'All' && app.opportunityId !== selectedProjectFilter) {
        return false;
      }
      if (selectedStatusFilter !== 'All' && app.status !== selectedStatusFilter) {
        return false;
      }
      return true;
    });
  }, [receivedApplications, selectedProjectFilter, selectedStatusFilter]);

  const openCount = myProjects.filter((p) => p.status === 'Open').length;
  const pendingCount = receivedApplications.filter(
    (a) => a.status === ApplicationStatus.PENDING || a.status === ApplicationStatus.UNDER_REVIEW
  ).length;
  const acceptedCount = receivedApplications.filter(
    (a) => a.status === ApplicationStatus.ACCEPTED
  ).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-indigo-700">Researcher Workspace</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {profile.fullName}
          </h1>
          <p className="text-sm text-slate-600">
            {profile.title} · {profile.department} · {profile.affiliation}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Button variant="outline" size="sm" onClick={() => onNavigate('profile')}>
            <UserCog className="w-4 h-4" aria-hidden="true" />
            Edit Researcher Profile
          </Button>
          <Button variant="primary" size="sm" onClick={onOpenPostOpportunity}>
            <Plus className="w-4 h-4" aria-hidden="true" />
            Post New Opportunity
          </Button>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit">
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            activeSection === 'dashboard'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Overview
        </button>
        <button
          type="button"
          onClick={() => onNavigate('manage-projects')}
          className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
            activeSection === 'manage-projects'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Manage Projects ({myProjects.length})
        </button>
        <button
          type="button"
          onClick={() => onNavigate('applications-received')}
          className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
            activeSection === 'applications-received'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Applications Received ({receivedApplications.length})
        </button>
      </div>

      {/* Overview Metrics */}
      {activeSection === 'dashboard' && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <span className="text-xs text-slate-500">Published Projects</span>
            <p className="mt-2 text-3xl font-bold text-slate-900 tabular-nums">
              {myProjects.length}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <span className="text-xs text-slate-500">Currently Open</span>
            <p className="mt-2 text-3xl font-bold text-emerald-700 tabular-nums">{openCount}</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <span className="text-xs text-slate-500">Awaiting Review</span>
            <p className="mt-2 text-3xl font-bold text-indigo-700 tabular-nums">
              {pendingCount}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <span className="text-xs text-slate-500">Accepted Assistants</span>
            <p className="mt-2 text-3xl font-bold text-slate-900 tabular-nums">
              {acceptedCount}
            </p>
          </div>
        </div>
      )}

      {/* Manage Projects Section */}
      {(activeSection === 'dashboard' || activeSection === 'manage-projects') && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Published Research Projects & Applicant Counts
            </h2>
            <Button variant="outline" size="sm" onClick={onOpenPostOpportunity}>
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Publish Opportunity
            </Button>
          </div>

          {myProjects.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
              <p className="text-base font-semibold text-slate-900">
                No published research opportunities yet
              </p>
              <p className="text-sm text-slate-600">
                Create your first listing to recruit undergraduate or postgraduate research
                assistants.
              </p>
              <Button variant="primary" onClick={onOpenPostOpportunity}>
                Post Research Opportunity
              </Button>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600">
                      <th className="py-3.5 px-5">Project Title</th>
                      <th className="py-3.5 px-5">Level & Mode</th>
                      <th className="py-3.5 px-5">Deadline</th>
                      <th className="py-3.5 px-5 text-right">Applicants</th>
                      <th className="py-3.5 px-5">Status</th>
                      <th className="py-3.5 px-5 text-right">Manage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {myProjects.map((proj) => {
                      const count = receivedApplications.filter(
                        (a) => a.opportunityId === proj.id
                      ).length;
                      return (
                        <tr key={proj.id} className="hover:bg-slate-50/70">
                          <td className="py-4 px-5">
                            <p className="font-semibold text-slate-900">{proj.title}</p>
                            <p className="text-xs text-slate-500 mt-0.5">{proj.domain}</p>
                          </td>
                          <td className="py-4 px-5 text-xs text-slate-600">
                            {proj.experienceLevel} · {proj.workMode}
                          </td>
                          <td className="py-4 px-5 text-xs text-slate-600 font-mono tabular-nums">
                            {proj.deadline}
                          </td>
                          <td className="py-4 px-5 text-right font-mono font-semibold text-slate-900 tabular-nums">
                            <span className="inline-flex items-center justify-end gap-1.5">
                              <Users className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                              {count}
                            </span>
                          </td>
                          <td className="py-4 px-5">
                            <StatusIndicator status={proj.status} />
                          </td>
                          <td className="py-4 px-5 text-right whitespace-nowrap space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setSelectedProjectFilter(proj.id);
                                onNavigate('applications-received');
                              }}
                            >
                              Applicants ({count})
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => onToggleOpportunityStatus(proj.id)}
                            >
                              {proj.status === 'Open' ? (
                                <>
                                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                                  Close
                                </>
                              ) : (
                                <>
                                  <Unlock className="w-3.5 h-3.5" aria-hidden="true" />
                                  Reopen
                                </>
                              )}
                            </Button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Applications Received Section */}
      {(activeSection === 'dashboard' || activeSection === 'applications-received') && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Student Applications Received
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <select
                aria-label="Filter applications by project"
                value={selectedProjectFilter}
                onChange={(e) => setSelectedProjectFilter(e.target.value)}
                className="px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="All">All Projects</option>
                {myProjects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter applications by status"
                value={selectedStatusFilter}
                onChange={(e) =>
                  setSelectedStatusFilter(e.target.value as ApplicationStatus | 'All')
                }
                className="px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="All">All Statuses</option>
                <option value={ApplicationStatus.PENDING}>Pending</option>
                <option value={ApplicationStatus.UNDER_REVIEW}>Under Review</option>
                <option value={ApplicationStatus.ACCEPTED}>Accepted</option>
                <option value={ApplicationStatus.REJECTED}>Rejected</option>
              </select>
            </div>
          </div>

          {filteredApplications.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-600">
              No student applications match the selected filter.
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600">
                      <th className="py-3.5 px-5">Applicant</th>
                      <th className="py-3.5 px-5">Project</th>
                      <th className="py-3.5 px-5">Submitted</th>
                      <th className="py-3.5 px-5">Status</th>
                      <th className="py-3.5 px-5 text-right">Review & Decision</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredApplications.map((app) => (
                      <tr key={app.id} className="hover:bg-slate-50/70">
                        <td className="py-4 px-5">
                          <p className="font-semibold text-slate-900">{app.studentName}</p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {app.academicBackground} · {app.university}
                          </p>
                        </td>
                        <td className="py-4 px-5">
                          <p className="text-slate-800 font-medium">{app.opportunityTitle}</p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            Skills: {app.relevantSkills.join(', ')}
                          </p>
                        </td>
                        <td className="py-4 px-5 text-xs text-slate-600 font-mono tabular-nums whitespace-nowrap">
                          {app.submittedAt}
                        </td>
                        <td className="py-4 px-5">
                          <StatusIndicator status={app.status} />
                        </td>
                        <td className="py-4 px-5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setReviewingApp(app)}
                            >
                              Inspect Profile
                            </Button>
                            <select
                              aria-label={`Change application status for ${app.studentName}`}
                              value={app.status}
                              onChange={(e) =>
                                onUpdateApplicationStatus(
                                  app.id,
                                  e.target.value as ApplicationStatus
                                )
                              }
                              className="px-2.5 py-1.5 text-xs font-medium border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                              <option value={ApplicationStatus.PENDING}>Pending</option>
                              <option value={ApplicationStatus.UNDER_REVIEW}>Under Review</option>
                              <option value={ApplicationStatus.ACCEPTED}>Accepted</option>
                              <option value={ApplicationStatus.REJECTED}>Rejected</option>
                            </select>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Applicant Profile & Motivation Review Modal */}
      <Modal
        open={Boolean(reviewingApp)}
        onClose={() => setReviewingApp(null)}
        title={reviewingApp ? `Applicant: ${reviewingApp.studentName}` : ''}
        subtitle={
          reviewingApp
            ? `${reviewingApp.academicBackground} · ${reviewingApp.university}`
            : undefined
        }
        maxWidth="lg"
      >
        {reviewingApp && (
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-slate-200">
              <span className="text-xs text-slate-500">
                Applied for <strong className="text-slate-900">{reviewingApp.opportunityTitle}</strong>
              </span>
              <StatusIndicator status={reviewingApp.status} />
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-500 mb-1">Relevant Skills</h3>
              <p className="text-slate-900">{reviewingApp.relevantSkills.join(', ')}</p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-500 mb-1">
                Why the Applicant Is Interested
              </h3>
              <p className="text-slate-700 leading-relaxed">{reviewingApp.whyInterested}</p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-500 mb-1">
                Proposed Contribution
              </h3>
              <p className="text-slate-700 leading-relaxed">{reviewingApp.contribution}</p>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-500 mb-1">
                Previous Experience
              </h3>
              <p className="text-slate-700">
                {reviewingApp.relevantExperience || 'No prior formal research experience listed.'}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-medium text-slate-600">Update Decision:</span>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    onUpdateApplicationStatus(reviewingApp.id, ApplicationStatus.UNDER_REVIEW);
                    setReviewingApp({
                      ...reviewingApp,
                      status: ApplicationStatus.UNDER_REVIEW,
                    });
                  }}
                >
                  Mark Under Review
                </Button>
                <Button
                  variant="emerald"
                  size="sm"
                  onClick={() => {
                    onUpdateApplicationStatus(reviewingApp.id, ApplicationStatus.ACCEPTED);
                    setReviewingApp({
                      ...reviewingApp,
                      status: ApplicationStatus.ACCEPTED,
                    });
                  }}
                >
                  Accept Applicant
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => {
                    onUpdateApplicationStatus(reviewingApp.id, ApplicationStatus.REJECTED);
                    setReviewingApp({
                      ...reviewingApp,
                      status: ApplicationStatus.REJECTED,
                    });
                  }}
                >
                  Reject
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
