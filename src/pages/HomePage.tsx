import React from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ClipboardList,
  Compass,
  GraduationCap,
  Microscope,
} from 'lucide-react';
import {
  ExperienceLevel,
  Opportunity,
  PageView,
  RESEARCH_DOMAINS,
  ResearchDomain,
  UserRole,
} from '../types/research';
import { Button } from '../components/ui/Button';
import { ImageWithFallback } from '../components/ui/ImageWithFallback';
import { OpportunityCard } from '../components/opportunities/OpportunityCard';

interface HomePageProps {
  role: UserRole;
  opportunities: Opportunity[];
  surveyCount: number;
  applicationCountByOpp: Record<string, number>;
  appliedOpportunityIds: Set<string>;
  onSelectRole: (role: UserRole, navigateTo?: PageView) => void;
  onNavigate: (
    page: PageView,
    options?: { beginnerOnly?: boolean; domain?: ResearchDomain | 'All' }
  ) => void;
  onSelectOpportunity: (opp: Opportunity) => void;
  onOpenPostOpportunity: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  role,
  opportunities,
  surveyCount,
  applicationCountByOpp,
  appliedOpportunityIds,
  onSelectRole,
  onNavigate,
  onSelectOpportunity,
  onOpenPostOpportunity,
}) => {
  const openOpportunities = opportunities.filter((o) => o.status === 'Open');
  const beginnerOpportunities = openOpportunities
    .filter((o) => o.experienceLevel === ExperienceLevel.BEGINNER)
    .slice(0, 3);
  const recentOpportunities = openOpportunities.slice(0, 4);

  return (
    <div className="space-y-20 pb-12">
      {/* 1. Split Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-medium text-indigo-700">
                  University Research Collaboration · Undergraduate & Postgraduate
                </p>
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1] text-balance">
                  Your Research Journey Starts Here.
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Discover research opportunities, connect with academic researchers, and gain
                  hands-on experience — even if you're just getting started.
                </p>
              </div>

              {/* Primary + Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => onNavigate('explore')}
                >
                  Explore Opportunities
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={onOpenPostOpportunity}
                >
                  Post a Research Opportunity
                </Button>
              </div>

              {/* Clear Role Selection Onboarding Strip */}
              <div className="pt-4 border-t border-slate-200">
                <p className="text-xs font-medium text-slate-500 mb-2.5">
                  Choose your workspace role to begin:
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectRole(UserRole.STUDENT, 'dashboard')}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                      role === UserRole.STUDENT
                        ? 'bg-indigo-50 border-indigo-300 text-indigo-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <GraduationCap className="w-4 h-4 text-indigo-700" aria-hidden="true" />
                    I'm a Student
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectRole(UserRole.RESEARCHER, 'dashboard')}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                      role === UserRole.RESEARCHER
                        ? 'bg-indigo-50 border-indigo-300 text-indigo-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Microscope className="w-4 h-4 text-indigo-700" aria-hidden="true" />
                    I'm a Researcher
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-72 sm:h-96 lg:h-full min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <ImageWithFallback
                  src="/src/assets/images/hero_university_research_1795940574035.jpg"
                  alt="University students collaborating with an academic researcher at a campus seminar table"
                  fallbackTitle="Collaborative University Research"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Full-width Demo Platform Activity Strip below Hero split */}
          <div className="mt-12 pt-8 border-t border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-medium text-slate-500">
                Platform Activity Summary (Demo Data)
              </span>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                  {openOpportunities.length}
                </p>
                <p className="text-sm text-slate-600 mt-0.5">Open Research Projects</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-emerald-700 tabular-nums">
                  {
                    openOpportunities.filter(
                      (o) => o.experienceLevel === ExperienceLevel.BEGINNER
                    ).length
                  }
                </p>
                <p className="text-sm text-slate-600 mt-0.5">
                  Beginner-Friendly Roles
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                  {surveyCount}
                </p>
                <p className="text-sm text-slate-600 mt-0.5">Active Academic Surveys</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                  10
                </p>
                <p className="text-sm text-slate-600 mt-0.5">Research Disciplines</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. How ResearchConnect Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            How ResearchConnect Works
          </h2>
          <p className="mt-2 text-base text-slate-600">
            A structured workflow built so first-time undergraduates and busy faculty mentors can
            find each other without cold emails.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-200 pt-8">
          <div className="space-y-2.5">
            <span className="font-mono text-xs font-medium text-indigo-700 tabular-nums">
              01. Discover
            </span>
            <h3 className="text-lg font-semibold text-slate-900">
              Filter by experience, domain, and mentorship
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Browse projects explicitly marked for students with zero prior research experience,
              or search specialized analytics, NLP, and economics studies.
            </p>
          </div>

          <div className="space-y-2.5">
            <span className="font-mono text-xs font-medium text-indigo-700 tabular-nums">
              02. Apply & Track
            </span>
            <h3 className="text-lg font-semibold text-slate-900">
              Submit one structured statement of interest
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Explain your motivation and skills in minutes, then track every review stage from
              Pending to Under Review and Accepted on your student dashboard.
            </p>
          </div>

          <div className="space-y-2.5">
            <span className="font-mono text-xs font-medium text-indigo-700 tabular-nums">
              03. Collaborate & Survey
            </span>
            <h3 className="text-lg font-semibold text-slate-900">
              Recruit research assistants and study participants
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Professors and thesis students publish projects, review applicants in one queue, and
              list ethically reviewed surveys in the Survey Hub.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Start Your Research Journey (Differentiating Beginner-Friendly Section) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-8 border-b border-slate-200">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700">
                <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
                <span>Start Your Research Journey</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                No publications yet? Start with mentored undergraduate roles.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Most students miss out on research because they do not know where to begin. These
                opportunities welcome curious undergraduates with zero prior publications and
                provide direct supervision in literature review, data cleaning, and academic writing.
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-700 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  Beginner Friendly
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  No Previous Experience Required
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  Mentorship Available
                </span>
              </div>
              <div className="pt-2">
                <Button
                  variant="emerald"
                  onClick={() => onNavigate('explore', { beginnerOnly: true })}
                >
                  Browse Beginner-Friendly Projects
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                <ImageWithFallback
                  src="/src/assets/images/research_nlp_lab_1795940573974.jpg"
                  alt="Undergraduate student analyzing research scatter plots in a campus library"
                  fallbackTitle="Beginner Research Workspace"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
            {beginnerOpportunities.map((opp) => (
              <OpportunityCard
                key={opp.id}
                opportunity={opp}
                applicantCount={applicationCountByOpp[opp.id] || 0}
                hasApplied={appliedOpportunityIds.has(opp.id)}
                onViewDetails={onSelectOpportunity}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Explore Research Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Explore Research Categories
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600">
              Select an academic discipline to filter matching projects immediately.
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => onNavigate('explore')}>
            View all disciplines
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {RESEARCH_DOMAINS.map((domain) => {
            const count = openOpportunities.filter((o) => o.domain === domain).length;
            return (
              <button
                key={domain}
                type="button"
                onClick={() => onNavigate('explore', { domain })}
                className="text-left bg-white border border-slate-200 hover:border-indigo-400 rounded-xl p-4 transition-colors cursor-pointer group"
              >
                <div className="flex items-start justify-between gap-2">
                  <Compass
                    className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {count} {count === 1 ? 'role' : 'roles'}
                  </span>
                </div>
                <p className="mt-3 text-sm font-semibold text-slate-900 group-hover:text-indigo-700 leading-snug">
                  {domain}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 5. Recently Published Research Projects */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Recently Published Research Projects
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600">
              Active assistantships and internships accepting student applications.
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={() => onNavigate('explore')}>
            Explore All Projects
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

      {/* 6. Join the Research Community / Survey Hub Highlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-300">
              <ClipboardList className="w-4 h-4" aria-hidden="true" />
              <span>Academic Survey Hub & Community</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">
              Support student-led studies or recruit participants ethically.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Need university respondents for your thesis questionnaire, or want to participate in
              short 5-minute academic studies? Browse verified student and faculty surveys in one
              dedicated hub.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button variant="secondary" onClick={() => onNavigate('surveys')}>
                Browse Research Surveys
              </Button>
              <Button
                variant="outline"
                className="bg-transparent text-white border-slate-600 hover:bg-slate-800 hover:text-white"
                onClick={onOpenPostOpportunity}
              >
                Post a Research Opportunity
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 min-h-[260px]">
            <ImageWithFallback
              src="/src/assets/images/research_consumer_study_1795940574734.jpg"
              alt="University students reviewing survey data and printed research questionnaires together"
              fallbackTitle="Research Survey Community"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
