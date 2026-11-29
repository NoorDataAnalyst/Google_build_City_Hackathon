import React, { useMemo } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  UserCog,
} from 'lucide-react';
import {
  Application,
  ApplicationStatus,
  ExperienceLevel,
  Opportunity,
  PageView,
  StudentProfile,
  Survey,
} from '../types/research';
import { Button } from '../components/ui/Button';
import { OpportunityCard } from '../components/opportunities/OpportunityCard';
import { StatusIndicator } from '../components/ui/StatusIndicator';

interface StudentDashboardPageProps {
  profile: StudentProfile;
  opportunities: Opportunity[];
  applications: Application[];
  surveys: Survey[];
  completedSurveyIds: string[];
  applicationCountByOpp: Record<string, number>;
  appliedOpportunityIds: Set<string>;
  onNavigate: (page: PageView, options?: { beginnerOnly?: boolean }) => void;
  onSelectOpportunity: (opp: Opportunity) => void;
  onToggleSurveyComplete: (surveyId: string) => void;
}

export const StudentDashboardPage: React.FC<StudentDashboardPageProps> = ({
  profile,
  opportunities,
  applications,
  surveys,
  completedSurveyIds,
  applicationCountByOpp,
  appliedOpportunityIds,
  onNavigate,
  onSelectOpportunity,
  onToggleSurveyComplete,
}) => {
  const myApplications = useMemo(
    () =>
      applications.filter(
        (app) => app.studentName.toLowerCase() === profile.fullName.toLowerCase()
      ),
    [applications, profile.fullName]
  );

  const statusCounts = useMemo(() => {
    const counts: Record<ApplicationStatus, number> = {
      [ApplicationStatus.PENDING]: 0,
      [ApplicationStatus.UNDER_REVIEW]: 0,
      [ApplicationStatus.ACCEPTED]: 0,
      [ApplicationStatus.REJECTED]: 0,
    };
    myApplications.forEach((app) => {
      counts[app.status] = (counts[app.status] || 0) + 1;
    });
    return counts;
  }, [myApplications]);

  const recommendedOpportunities = useMemo(() => {
    const interestSet = new Set(profile.researchInterests);
    const skillSet = new Set(profile.skills.map((s) => s.toLowerCase()));
    const hasNoExperience = !profile.previousExperience.trim();

    return opportunities
      .filter((o) => o.status === 'Open')
      .map((opp) => {
        let score = 0;
        if (interestSet.has(opp.domain)) score += 3;
        opp.requiredSkills.forEach((sk) => {
          if (skillSet.has(sk.toLowerCase())) score += 2;
        });
        if (hasNoExperience && opp.experienceLevel === ExperienceLevel.BEGINNER) {
          score += 3;
        }
        return { opp, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((entry) => entry.opp);
  }, [opportunities, profile]);

  const recentOpportunities = useMemo(
    () => opportunities.filter((o) => o.status === 'Open').slice(0, 2),
    [opportunities]
  );

  const completedSet = useMemo(() => new Set(completedSurveyIds), [completedSurveyIds]);
  const activeSurveys = surveys.slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Welcome + Profile Summary Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-indigo-700">Student Research Dashboard</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Welcome back, {profile.fullName}
          </h1>
          <p className="text-sm text-slate-600">
            {profile.degreeProgram} · {profile.currentSemester} · {profile.university}
          </p>
          {!profile.previousExperience.trim() && (
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 pt-1">
              <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
              First-time researcher profile active — showing beginner-friendly matches first
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Button variant="outline" size="sm" onClick={() => onNavigate('profile')}>
            <UserCog className="w-4 h-4" aria-hidden="true" />
            Edit Student Profile
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => onNavigate('explore', { beginnerOnly: true })}
          >
            Find Beginner Roles
          </Button>
        </div>
      </div>

      {/* Application Status Overview */}
      <section aria-labelledby="app-overview-heading" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 id="app-overview-heading" className="text-lg font-semibold text-slate-900">
            Application Status Overview
          </h2>
          <Button variant="ghost" size="sm" onClick={() => onNavigate('applications')}>
            View all ({myApplications.length})
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {([
            ApplicationStatus.PENDING,
            ApplicationStatus.UNDER_REVIEW,
            ApplicationStatus.ACCEPTED,
            ApplicationStatus.REJECTED,
          ] as ApplicationStatus[]).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => onNavigate('applications')}
              className="text-left bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-5 transition-colors cursor-pointer"
            >
              <StatusIndicator status={status} />
              <p className="mt-3 text-3xl font-bold text-slate-900 tabular-nums">
                {statusCounts[status]}
              </p>
              <p className="text-xs text-slate-500 mt-1">Applications</p>
            </button>
          ))}
        </div>
      </section>

      {/* Main Content Grid: Recommended Opportunities + Profile Interests & Surveys */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 8 cols: Recommended & Recent Opportunities */}
        <div className="lg:col-span-8 space-y-8">
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Recommended Research Opportunities
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Matched to your interests ({profile.researchInterests.slice(0, 3).join(', ')})
                </p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => onNavigate('explore')}>
                Browse all
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>

            <div className="space-y-4">
              {recommendedOpportunities.map((opp) => (
                <OpportunityCard
                  key={opp.id}
                  opportunity={opp}
                  applicantCount={applicationCountByOpp[opp.id] || 0}
                  hasApplied={appliedOpportunityIds.has(opp.id)}
                  onViewDetails={onSelectOpportunity}
                />
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Recently Published Opportunities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recentOpportunities.map((opp) => (
                <OpportunityCard
                  key={opp.id}
                  opportunity={opp}
                  applicantCount={applicationCountByOpp[opp.id] || 0}
                  hasApplied={appliedOpportunityIds.has(opp.id)}
                  onViewDetails={onSelectOpportunity}
                />
              ))}
            </div>
          </section>
        </div>

        {/* Right 4 cols: Interests/Skills Summary + Surveys Accepting Participants */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Research Interests & Skills */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900">
                Research Interests & Skills
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('profile')}
                className="text-xs font-medium text-indigo-700 hover:text-indigo-900 cursor-pointer"
              >
                Update
              </button>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500 mb-1.5">Interests</p>
              <p className="text-sm text-slate-800 leading-relaxed">
                {profile.researchInterests.length > 0
                  ? profile.researchInterests.join(' · ')
                  : 'No research interests added yet.'}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100">
              <p className="text-xs font-medium text-slate-500 mb-1.5">Technical & Academic Skills</p>
              <p className="text-sm text-slate-800 leading-relaxed">
                {profile.skills.length > 0
                  ? profile.skills.join(' · ')
                  : 'Add your coursework or software skills in Profile.'}
              </p>
            </div>
          </div>

          {/* Surveys Currently Accepting Participants */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900">
                Surveys Seeking Participants
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('surveys')}
                className="text-xs font-medium text-indigo-700 hover:text-indigo-900 cursor-pointer"
              >
                Survey Hub
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {activeSurveys.map((survey) => {
                const done = completedSet.has(survey.id);
                return (
                  <div key={survey.id} className="py-3.5 first:pt-0 last:pb-0 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-medium text-indigo-700 truncate">
                        {survey.category}
                      </span>
                      <span className="inline-flex items-center gap-1 shrink-0 tabular-nums">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        {survey.estimatedMinutes} min
                      </span>
                    </div>
                    <p className="text-sm font-medium text-slate-900 leading-snug">
                      {survey.title}
                    </p>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <a
                        href={survey.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-900 hover:text-indigo-700"
                      >
                        Take survey
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onToggleSurveyComplete(survey.id)}
                        className={`inline-flex items-center gap-1 text-xs font-medium cursor-pointer ${
                          done ? 'text-emerald-700' : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        {done ? 'Completed' : 'Mark done'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
