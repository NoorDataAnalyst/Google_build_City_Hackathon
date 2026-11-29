import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { RESEARCH_DOMAINS, ResearchDomain, Survey } from '../../types/research';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

interface PublishSurveyModalProps {
  open: boolean;
  onClose: () => void;
  defaultResearcherName: string;
  defaultAffiliation: string;
  onPublish: (survey: Survey) => void;
}

export const PublishSurveyModal: React.FC<PublishSurveyModalProps> = ({
  open,
  onClose,
  defaultResearcherName,
  defaultAffiliation,
  onPublish,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ResearchDomain>('Consumer Behaviour');
  const [purpose, setPurpose] = useState('');
  const [targetRespondents, setTargetRespondents] = useState('');
  const [eligibilityCriteria, setEligibilityCriteria] = useState('');
  const [estimatedMinutes, setEstimatedMinutes] = useState(5);
  const [researcherName, setResearcherName] = useState(defaultResearcherName);
  const [affiliation, setAffiliation] = useState(defaultAffiliation);
  const [externalUrl, setExternalUrl] = useState('');
  const [ethicsConfirmed, setEthicsConfirmed] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !title.trim() ||
      !purpose.trim() ||
      !targetRespondents.trim() ||
      !eligibilityCriteria.trim() ||
      !externalUrl.trim()
    ) {
      setError('Please complete all survey fields including your external questionnaire link.');
      return;
    }

    if (!/^https?:\/\//i.test(externalUrl.trim())) {
      setError('Please enter a valid survey URL starting with https:// or http://.');
      return;
    }

    if (!ethicsConfirmed) {
      setError('Please confirm the Informed Consent & Academic Ethics reminder before publishing.');
      return;
    }

    onPublish({
      id: `surv-${Date.now()}`,
      title: title.trim(),
      category,
      purpose: purpose.trim(),
      targetRespondents: targetRespondents.trim(),
      eligibilityCriteria: eligibilityCriteria.trim(),
      estimatedMinutes: Math.max(1, Number(estimatedMinutes) || 5),
      researcherName: researcherName.trim() || defaultResearcherName,
      affiliation: affiliation.trim() || defaultAffiliation,
      externalUrl: externalUrl.trim(),
      publishedAt: new Date().toISOString().slice(0, 10),
      ethicsConfirmed: true,
    });

    setTitle('');
    setPurpose('');
    setTargetRespondents('');
    setEligibilityCriteria('');
    setExternalUrl('');
    setEthicsConfirmed(false);
    setError('');
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Publish Academic Survey"
      subtitle="Recruit verified university participants for your questionnaire or behavioral study."
      maxWidth="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Mandatory Informed Consent Reminder */}
        <div className="bg-indigo-50/70 border border-indigo-200 rounded-xl p-4 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-indigo-700 shrink-0 mt-0.5" />
          <div className="text-xs text-slate-700 leading-relaxed">
            <p className="font-semibold text-slate-900 mb-1">
              Informed Consent & Research Ethics Reminder
            </p>
            <p>
              Academic surveys must include an opening consent page explaining the study purpose,
              estimated duration, voluntary participation, right to withdraw at any time, and how
              anonymous responses will be stored.
            </p>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="bg-red-50 border border-red-200 text-red-800 text-sm rounded-lg px-4 py-3"
          >
            {error}
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5">
            Survey Title *
          </label>
          <input
            type="text"
            required
            placeholder="e.g., Campus Commuting Habits and Sustainability Attitudes"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Research Category *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ResearchDomain)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {RESEARCH_DOMAINS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Estimated Completion Time (minutes) *
            </label>
            <input
              type="number"
              min={1}
              max={60}
              required
              value={estimatedMinutes}
              onChange={(e) => setEstimatedMinutes(Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5">
            Research Purpose *
          </label>
          <textarea
            rows={2}
            required
            placeholder="Briefly explain what your study investigates and how responses contribute to academic findings."
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Target Respondents *
            </label>
            <input
              type="text"
              required
              placeholder="e.g., Undergraduate students aged 18–24"
              value={targetRespondents}
              onChange={(e) => setTargetRespondents(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Eligibility Criteria *
            </label>
            <input
              type="text"
              required
              placeholder="e.g., Currently enrolled in a university degree"
              value={eligibilityCriteria}
              onChange={(e) => setEligibilityCriteria(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Researcher Name
            </label>
            <input
              type="text"
              value={researcherName}
              onChange={(e) => setResearcherName(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Affiliation *
            </label>
            <input
              type="text"
              required
              value={affiliation}
              onChange={(e) => setAffiliation(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5">
            External Survey Link (Google Forms, Qualtrics, Typeform) *
          </label>
          <input
            type="url"
            required
            placeholder="https://docs.google.com/forms/..."
            value={externalUrl}
            onChange={(e) => setExternalUrl(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={ethicsConfirmed}
            onChange={(e) => setEthicsConfirmed(e.target.checked)}
            className="mt-0.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
          <span>
            I confirm that my survey begins with an informed-consent notice, collects data
            responsibly for academic research, and allows participants to withdraw freely.
          </span>
        </label>

        <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-3">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Publish Survey
          </Button>
        </div>
      </form>
    </Modal>
  );
};
