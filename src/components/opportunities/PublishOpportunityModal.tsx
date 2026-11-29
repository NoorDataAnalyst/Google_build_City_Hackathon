import React, { useState } from 'react';
import {
  CompensationType,
  ExperienceLevel,
  Opportunity,
  RESEARCH_DOMAINS,
  ResearchDomain,
  ResearcherProfile,
  WorkMode,
} from '../../types/research';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

interface PublishOpportunityModalProps {
  open: boolean;
  onClose: () => void;
  researcherProfile: ResearcherProfile;
  onPublish: (opportunity: Opportunity) => void;
}

const BEGINNER_LABEL_OPTIONS = [
  'Beginner Friendly',
  'No Previous Experience Required',
  'Mentorship Available',
  'Student Collaboration',
];

export const PublishOpportunityModal: React.FC<PublishOpportunityModalProps> = ({
  open,
  onClose,
  researcherProfile,
  onPublish,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [domain, setDomain] = useState<ResearchDomain>('Marketing Analytics');
  const [objectivesText, setObjectivesText] = useState('');
  const [skillsText, setSkillsText] = useState('');
  const [eligibility, setEligibility] = useState(
    'Open to motivated undergraduate and postgraduate students. Weekly mentorship check-ins provided.'
  );
  const [assistantsNeeded, setAssistantsNeeded] = useState(2);
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>(
    ExperienceLevel.BEGINNER
  );
  const [beginnerLabels, setBeginnerLabels] = useState<string[]>([
    'Beginner Friendly',
    'Mentorship Available',
  ]);
  const [workMode, setWorkMode] = useState<WorkMode>(WorkMode.HYBRID);
  const [compensation, setCompensation] = useState<CompensationType>(
    CompensationType.VOLUNTARY
  );
  const [stipendDetails, setStipendDetails] = useState('');
  const [duration, setDuration] = useState('10 weeks');
  const [deadline, setDeadline] = useState('2026-12-30');
  const [researcherName, setResearcherName] = useState(researcherProfile.fullName);
  const [affiliation, setAffiliation] = useState(researcherProfile.affiliation);
  const [error, setError] = useState('');

  const toggleBeginnerLabel = (label: string) => {
    setBeginnerLabels((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !objectivesText.trim() || !skillsText.trim()) {
      setError('Please fill in the project title, description, objectives, and required skills.');
      return;
    }

    const objectives = objectivesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    const requiredSkills = skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const newOpp: Opportunity = {
      id: `opp-${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      domain,
      objectives: objectives.length > 0 ? objectives : ['Support literature synthesis and analysis.'],
      requiredSkills: requiredSkills.length > 0 ? requiredSkills : ['Academic Writing'],
      eligibilityRequirements: eligibility.trim(),
      assistantsNeeded: Math.max(1, Number(assistantsNeeded) || 1),
      experienceLevel,
      beginnerLabels:
        experienceLevel === ExperienceLevel.BEGINNER ? beginnerLabels : ['Student Collaboration'],
      workMode,
      compensation,
      stipendDetails:
        compensation === CompensationType.PAID ? stipendDetails.trim() || undefined : undefined,
      duration: duration.trim() || '8 weeks',
      deadline: deadline || '2026-12-30',
      publishedAt: new Date().toISOString().slice(0, 10),
      researcherId: researcherProfile.id,
      researcherName: researcherName.trim() || researcherProfile.fullName,
      researcherTitle: researcherProfile.title,
      researcherAffiliation: affiliation.trim() || researcherProfile.affiliation,
      status: 'Open',
    };

    onPublish(newOpp);
    setTitle('');
    setDescription('');
    setObjectivesText('');
    setSkillsText('');
    setError('');
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Publish Research Opportunity"
      subtitle="Invite undergraduate or postgraduate students to collaborate on your research study."
      maxWidth="2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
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
            Project Title *
          </label>
          <input
            type="text"
            required
            placeholder="e.g., Predictive Analytics for Campus Energy Efficiency"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Research Domain *
            </label>
            <select
              value={domain}
              onChange={(e) => setDomain(e.target.value as ResearchDomain)}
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
              Experience Level *
            </label>
            <select
              value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value as ExperienceLevel)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value={ExperienceLevel.BEGINNER}>Beginner Friendly</option>
              <option value={ExperienceLevel.INTERMEDIATE}>Intermediate</option>
            </select>
          </div>
        </div>

        {experienceLevel === ExperienceLevel.BEGINNER && (
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-lg p-3.5">
            <span className="block text-xs font-semibold text-emerald-900 mb-2">
              Start Your Research Journey Labels
            </span>
            <div className="flex flex-wrap gap-2">
              {BEGINNER_LABEL_OPTIONS.map((label) => {
                const selected = beginnerLabels.includes(label);
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => toggleBeginnerLabel(label)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5">
            Research Description *
          </label>
          <textarea
            rows={3}
            required
            placeholder="Summarize the research problem, dataset or methodology, and expected student involvement."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5">
            Project Objectives (one per line) *
          </label>
          <textarea
            rows={3}
            required
            placeholder="Conduct systematic literature screening&#10;Clean survey records in Excel or Python&#10;Draft preliminary summary tables"
            value={objectivesText}
            onChange={(e) => setObjectivesText(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Required Skills (comma-separated) *
            </label>
            <input
              type="text"
              required
              placeholder="Python, Literature Review, Excel"
              value={skillsText}
              onChange={(e) => setSkillsText(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Research Assistants Needed *
            </label>
            <input
              type="number"
              min={1}
              max={20}
              value={assistantsNeeded}
              onChange={(e) => setAssistantsNeeded(Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Work Mode</label>
            <select
              value={workMode}
              onChange={(e) => setWorkMode(e.target.value as WorkMode)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value={WorkMode.REMOTE}>Remote</option>
              <option value={WorkMode.ONSITE}>On-site</option>
              <option value={WorkMode.HYBRID}>Hybrid</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Compensation</label>
            <select
              value={compensation}
              onChange={(e) => setCompensation(e.target.value as CompensationType)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value={CompensationType.VOLUNTARY}>Voluntary</option>
              <option value={CompensationType.PAID}>Paid</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Duration</label>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Deadline</label>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {compensation === CompensationType.PAID && (
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Stipend Details
            </label>
            <input
              type="text"
              placeholder="e.g., PKR 15,000 / month grant stipend"
              value={stipendDetails}
              onChange={(e) => setStipendDetails(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5">
            Eligibility Requirements
          </label>
          <input
            type="text"
            value={eligibility}
            onChange={(e) => setEligibility(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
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
              University / Affiliation
            </label>
            <input
              type="text"
              value={affiliation}
              onChange={(e) => setAffiliation(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-3">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Publish Opportunity
          </Button>
        </div>
      </form>
    </Modal>
  );
};
