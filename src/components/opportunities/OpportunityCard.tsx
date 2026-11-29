import React from 'react';
import { ArrowRight, BookOpenCheck, Calendar, Users } from 'lucide-react';
import { ExperienceLevel, Opportunity } from '../../types/research';
import { Button } from '../ui/Button';

interface OpportunityCardProps {
  opportunity: Opportunity;
  applicantCount: number;
  hasApplied?: boolean;
  onViewDetails: (opportunity: Opportunity) => void;
}

export const OpportunityCard: React.FC<OpportunityCardProps> = ({
  opportunity,
  applicantCount,
  hasApplied = false,
  onViewDetails,
}) => {
  const isBeginner = opportunity.experienceLevel === ExperienceLevel.BEGINNER;

  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between transition-colors duration-150 hover:border-slate-300">
      <div>
        {/* Unboxed metadata row with typographic separators */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-3">
          <span className="font-medium text-indigo-700">{opportunity.domain}</span>
          <span aria-hidden="true">·</span>
          <span>{opportunity.workMode}</span>
          <span aria-hidden="true">·</span>
          <span>{opportunity.compensation}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{opportunity.duration}</span>
        </div>

        {/* Title leads cleanly */}
        <h3 className="text-lg font-semibold text-slate-900 leading-snug mb-2">
          <button
            type="button"
            onClick={() => onViewDetails(opportunity)}
            className="text-left hover:text-indigo-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
          >
            {opportunity.title}
          </button>
        </h3>

        {/* Beginner-friendly callout line using clean icon + text (not pills) */}
        {isBeginner && (
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 mb-3">
            <BookOpenCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {opportunity.beginnerLabels.length > 0
                ? opportunity.beginnerLabels.slice(0, 3).join(' · ')
                : 'Beginner Friendly · Mentorship Available'}
            </span>
          </p>
        )}

        <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-4">
          {opportunity.description}
        </p>

        {/* Required skills as clean unboxed inline list */}
        <div className="text-xs text-slate-500 mb-5">
          <span className="font-medium text-slate-700">Skills: </span>
          <span>{opportunity.requiredSkills.join(', ')}</span>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-900 truncate">
            {opportunity.researcherName}
          </p>
          <p className="text-xs text-slate-500 truncate">
            {opportunity.researcherAffiliation}
          </p>
          <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-500 tabular-nums">
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              Due {opportunity.deadline}
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="w-3.5 h-3.5" aria-hidden="true" />
              {applicantCount} {applicantCount === 1 ? 'applicant' : 'applicants'}
            </span>
          </div>
        </div>

        <Button
          variant={hasApplied ? 'outline' : 'primary'}
          size="sm"
          onClick={() => onViewDetails(opportunity)}
        >
          {hasApplied ? 'View Application' : 'View & Apply'}
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Button>
      </div>
    </article>
  );
};
