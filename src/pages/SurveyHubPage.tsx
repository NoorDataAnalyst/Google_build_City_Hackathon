import React, { useMemo, useState } from 'react';
import { ExternalLink, Plus, Search, ShieldCheck } from 'lucide-react';
import { RESEARCH_DOMAINS, ResearchDomain, Survey } from '../types/research';
import { SurveyCard } from '../components/surveys/SurveyCard';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';

interface SurveyHubPageProps {
  surveys: Survey[];
  completedSurveyIds: string[];
  onToggleComplete: (surveyId: string) => void;
  onOpenPublishSurvey: () => void;
}

export const SurveyHubPage: React.FC<SurveyHubPageProps> = ({
  surveys,
  completedSurveyIds,
  onToggleComplete,
  onOpenPublishSurvey,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ResearchDomain | 'All'>('All');
  const [hideCompleted, setHideCompleted] = useState(false);
  const [selectedSurvey, setSelectedSurvey] = useState<Survey | null>(null);

  const completedSet = useMemo(() => new Set(completedSurveyIds), [completedSurveyIds]);

  const filteredSurveys = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return surveys.filter((s) => {
      if (categoryFilter !== 'All' && s.category !== categoryFilter) return false;
      if (hideCompleted && completedSet.has(s.id)) return false;
      if (q) {
        const hay = `${s.title} ${s.purpose} ${s.category} ${s.affiliation} ${s.targetRespondents}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [surveys, searchQuery, categoryFilter, hideCompleted, completedSet]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Research Survey Hub
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 max-w-2xl">
            Participate in academic questionnaires led by student researchers and faculty, or
            publish your own study to reach university respondents.
          </p>
        </div>

        <Button variant="primary" onClick={onOpenPublishSurvey}>
          <Plus className="w-4 h-4" aria-hidden="true" />
          Publish a Survey
        </Button>
      </div>

      {/* Informed Consent Ethics Banner */}
      <div className="bg-indigo-50/70 border border-indigo-200 rounded-xl p-5 flex items-start gap-3.5">
        <ShieldCheck className="w-5 h-5 text-indigo-700 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-sm text-slate-700 leading-relaxed">
          <p className="font-semibold text-slate-900">
            Academic Participation & Informed Consent Guidelines
          </p>
          <p className="mt-1 text-xs sm:text-sm text-slate-600">
            Every survey listed in the ResearchConnect Survey Hub must disclose its academic
            purpose, estimated duration, and data privacy practices before collecting responses.
            Participation is strictly voluntary.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="flex flex-1 flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search surveys by topic, university, or respondent criteria..."
              aria-label="Search surveys"
              className="w-full pl-10 pr-4 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <select
            aria-label="Filter surveys by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as ResearchDomain | 'All')}
            className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="All">All Categories</option>
            {RESEARCH_DOMAINS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-4">
          <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer whitespace-nowrap">
            <input
              type="checkbox"
              checked={hideCompleted}
              onChange={(e) => setHideCompleted(e.target.checked)}
              className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
            Hide completed
          </label>
          <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap">
            {completedSurveyIds.length} of {surveys.length} completed
          </span>
        </div>
      </div>

      {/* Survey Grid */}
      {filteredSurveys.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
          <h2 className="text-lg font-semibold text-slate-900">No matching surveys found</h2>
          <p className="text-sm text-slate-600">
            Try resetting your category filter or showing completed surveys.
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setSearchQuery('');
              setCategoryFilter('All');
              setHideCompleted(false);
            }}
          >
            Reset Survey Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredSurveys.map((survey) => (
            <SurveyCard
              key={survey.id}
              survey={survey}
              isCompleted={completedSet.has(survey.id)}
              onToggleComplete={onToggleComplete}
              onViewDetails={(s) => setSelectedSurvey(s)}
            />
          ))}
        </div>
      )}

      {/* Survey Eligibility & Details Modal */}
      <Modal
        open={Boolean(selectedSurvey)}
        onClose={() => setSelectedSurvey(null)}
        title={selectedSurvey?.title || ''}
        subtitle={
          selectedSurvey
            ? `${selectedSurvey.category} · ${selectedSurvey.affiliation}`
            : undefined
        }
        maxWidth="lg"
      >
        {selectedSurvey && (
          <div className="space-y-5">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-1.5">Research Purpose</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{selectedSurvey.purpose}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-slate-200 text-sm">
              <div>
                <span className="block text-xs text-slate-500">Target Respondents</span>
                <p className="font-medium text-slate-900 mt-0.5">
                  {selectedSurvey.targetRespondents}
                </p>
              </div>
              <div>
                <span className="block text-xs text-slate-500">Estimated Completion Time</span>
                <p className="font-medium text-slate-900 mt-0.5 tabular-nums">
                  {selectedSurvey.estimatedMinutes} minutes
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-1.5">
                Participant Eligibility Criteria
              </h3>
              <p className="text-sm text-slate-700">{selectedSurvey.eligibilityCriteria}</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs text-slate-600">
              Published by <strong className="text-slate-900">{selectedSurvey.researcherName}</strong>{' '}
              ({selectedSurvey.affiliation}). Opening the external form will take you to the
              researcher's hosted questionnaire. Return here afterward to mark it completed.
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <Button
                variant={completedSet.has(selectedSurvey.id) ? 'emerald' : 'outline'}
                onClick={() => onToggleComplete(selectedSurvey.id)}
              >
                {completedSet.has(selectedSurvey.id) ? 'Marked Completed' : 'Mark as Completed'}
              </Button>
              <a
                href={selectedSurvey.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                Open External Survey
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
