import React, { useMemo, useState } from 'react';
import { BookOpenCheck, RotateCcw, Search } from 'lucide-react';
import {
  CompensationType,
  ExperienceLevel,
  Opportunity,
  RESEARCH_DOMAINS,
  ResearchDomain,
  WorkMode,
} from '../types/research';
import { OpportunityCard } from '../components/opportunities/OpportunityCard';
import { Button } from '../components/ui/Button';

interface ExploreResearchPageProps {
  opportunities: Opportunity[];
  applicationCountByOpp: Record<string, number>;
  appliedOpportunityIds: Set<string>;
  initialBeginnerOnly?: boolean;
  initialDomain?: ResearchDomain | 'All';
  onSelectOpportunity: (opp: Opportunity) => void;
}

export const ExploreResearchPage: React.FC<ExploreResearchPageProps> = ({
  opportunities,
  applicationCountByOpp,
  appliedOpportunityIds,
  initialBeginnerOnly = false,
  initialDomain = 'All',
  onSelectOpportunity,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState<ResearchDomain | 'All'>(initialDomain);
  const [experienceFilter, setExperienceFilter] = useState<ExperienceLevel | 'All'>(
    initialBeginnerOnly ? ExperienceLevel.BEGINNER : 'All'
  );
  const [workModeFilter, setWorkModeFilter] = useState<WorkMode | 'All'>('All');
  const [compensationFilter, setCompensationFilter] = useState<CompensationType | 'All'>('All');
  const [skillFilter, setSkillFilter] = useState('');
  const [showClosed, setShowClosed] = useState(false);

  const allSkills = useMemo(() => {
    const set = new Set<string>();
    opportunities.forEach((opp) => opp.requiredSkills.forEach((s) => set.add(s)));
    return Array.from(set).sort();
  }, [opportunities]);

  const filteredOpportunities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const sk = skillFilter.trim().toLowerCase();

    return opportunities.filter((opp) => {
      if (!showClosed && opp.status === 'Closed') return false;
      if (domainFilter !== 'All' && opp.domain !== domainFilter) return false;
      if (experienceFilter !== 'All' && opp.experienceLevel !== experienceFilter) return false;
      if (workModeFilter !== 'All' && opp.workMode !== workModeFilter) return false;
      if (compensationFilter !== 'All' && opp.compensation !== compensationFilter) return false;
      if (
        sk &&
        !opp.requiredSkills.some((s) => s.toLowerCase().includes(sk))
      ) {
        return false;
      }
      if (q) {
        const haystack = [
          opp.title,
          opp.description,
          opp.domain,
          opp.researcherName,
          opp.researcherAffiliation,
          ...opp.requiredSkills,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [
    opportunities,
    searchQuery,
    domainFilter,
    experienceFilter,
    workModeFilter,
    compensationFilter,
    skillFilter,
    showClosed,
  ]);

  const resetFilters = () => {
    setSearchQuery('');
    setDomainFilter('All');
    setExperienceFilter('All');
    setWorkModeFilter('All');
    setCompensationFilter('All');
    setSkillFilter('');
    setShowClosed(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Explore Research Opportunities
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 max-w-2xl">
            Search open assistantships, faculty-led projects, and undergraduate research internships.
          </p>
        </div>

        {/* Start Your Research Journey quick filter toggle */}
        <button
          type="button"
          onClick={() =>
            setExperienceFilter((prev) =>
              prev === ExperienceLevel.BEGINNER ? 'All' : ExperienceLevel.BEGINNER
            )
          }
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            experienceFilter === ExperienceLevel.BEGINNER
              ? 'bg-emerald-700 text-white border-emerald-700'
              : 'bg-white text-emerald-800 border-emerald-300 hover:bg-emerald-50'
          }`}
        >
          <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
          Start Your Research Journey (Beginner Friendly)
        </button>
      </div>

      {/* Search & Filter Panel */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by project title, keyword, university, or researcher..."
              aria-label="Search research opportunities"
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <select
              aria-label="Filter by research domain"
              value={domainFilter}
              onChange={(e) => setDomainFilter(e.target.value as ResearchDomain | 'All')}
              className="px-3 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="All">All Domains</option>
              {RESEARCH_DOMAINS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by experience level"
              value={experienceFilter}
              onChange={(e) => setExperienceFilter(e.target.value as ExperienceLevel | 'All')}
              className="px-3 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="All">Any Experience</option>
              <option value={ExperienceLevel.BEGINNER}>Beginner Friendly</option>
              <option value={ExperienceLevel.INTERMEDIATE}>Intermediate</option>
            </select>

            <select
              aria-label="Filter by work mode"
              value={workModeFilter}
              onChange={(e) => setWorkModeFilter(e.target.value as WorkMode | 'All')}
              className="px-3 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="All">Any Mode</option>
              <option value={WorkMode.REMOTE}>Remote</option>
              <option value={WorkMode.ONSITE}>On-site</option>
              <option value={WorkMode.HYBRID}>Hybrid</option>
            </select>

            <select
              aria-label="Filter by compensation"
              value={compensationFilter}
              onChange={(e) => setCompensationFilter(e.target.value as CompensationType | 'All')}
              className="px-3 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="All">Paid or Voluntary</option>
              <option value={CompensationType.VOLUNTARY}>Voluntary</option>
              <option value={CompensationType.PAID}>Paid</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-3">
            <label className="text-xs font-medium text-slate-600" htmlFor="skill-select">
              Required Skill:
            </label>
            <select
              id="skill-select"
              value={skillFilter}
              onChange={(e) => setSkillFilter(e.target.value)}
              className="px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">All Skills</option>
              {allSkills.map((skill) => (
                <option key={skill} value={skill}>
                  {skill}
                </option>
              ))}
            </select>

            <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer ml-2">
              <input
                type="checkbox"
                checked={showClosed}
                onChange={(e) => setShowClosed(e.target.checked)}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              Include closed opportunities
            </label>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-500 tabular-nums">
              Showing <strong className="text-slate-900">{filteredOpportunities.length}</strong>{' '}
              {filteredOpportunities.length === 1 ? 'opportunity' : 'opportunities'}
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700 hover:text-indigo-900 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset filters
            </button>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filteredOpportunities.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
          <h2 className="text-lg font-semibold text-slate-900">
            No research opportunities match your current filters
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Try clearing your skill or domain filters, or toggle Beginner-Friendly mode off to view
            intermediate research roles.
          </p>
          <div className="pt-2">
            <Button variant="outline" onClick={resetFilters}>
              Clear All Filters
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredOpportunities.map((opp) => (
            <OpportunityCard
              key={opp.id}
              opportunity={opp}
              applicantCount={applicationCountByOpp[opp.id] || 0}
              hasApplied={appliedOpportunityIds.has(opp.id)}
              onViewDetails={onSelectOpportunity}
            />
          ))}
        </div>
      )}
    </div>
  );
};
