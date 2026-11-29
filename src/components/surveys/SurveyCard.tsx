import React from 'react';
import { CheckCircle2, Clock, ExternalLink, ShieldCheck } from 'lucide-react';
import { Survey } from '../../types/research';
import { Button } from '../ui/Button';

interface SurveyCardProps {
  survey: Survey;
  isCompleted: boolean;
  onToggleComplete: (surveyId: string) => void;
  onViewDetails: (survey: Survey) => void;
}

export const SurveyCard: React.FC<SurveyCardProps> = ({
  survey,
  isCompleted,
  onToggleComplete,
  onViewDetails,
}) => {
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between transition-colors duration-150 hover:border-slate-300">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-3">
          <div className="flex items-center gap-2">
            <span className="font-medium text-indigo-700">{survey.category}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {survey.estimatedMinutes} min
            </span>
          </div>
          {isCompleted && (
            <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              Completed
            </span>
          )}
        </div>

        <h3 className="text-lg font-semibold text-slate-900 leading-snug mb-2">
          <button
            type="button"
            onClick={() => onViewDetails(survey)}
            className="text-left hover:text-indigo-700 transition-colors cursor-pointer"
          >
            {survey.title}
          </button>
        </h3>

        <p className="text-sm text-slate-600 leading-relaxed mb-4">{survey.purpose}</p>

        <div className="space-y-1.5 text-xs text-slate-600 mb-5">
          <p>
            <strong className="font-medium text-slate-800">Target Respondents:</strong>{' '}
            {survey.targetRespondents}
          </p>
          <p>
            <strong className="font-medium text-slate-800">Eligibility:</strong>{' '}
            {survey.eligibilityCriteria}
          </p>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100 space-y-3">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
          <span className="truncate">
            {survey.researcherName} · {survey.affiliation}
          </span>
          {survey.ethicsConfirmed && (
            <span
              className="inline-flex items-center gap-1 text-slate-600 shrink-0"
              title="Informed consent verified"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
              Consent Notice
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <a
            href={survey.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            Open Survey
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => onViewDetails(survey)}>
              Eligibility
            </Button>
            <Button
              variant={isCompleted ? 'emerald' : 'outline'}
              size="sm"
              onClick={() => onToggleComplete(survey.id)}
            >
              {isCompleted ? 'Completed' : 'Mark Completed'}
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
};
