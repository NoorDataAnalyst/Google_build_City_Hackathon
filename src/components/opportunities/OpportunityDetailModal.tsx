import React, { useEffect, useState } from 'react';
import {
  BookOpenCheck,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Users,
} from 'lucide-react';
import {
  Application,
  ExperienceLevel,
  Opportunity,
  StudentProfile,
  UserRole,
} from '../../types/research';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { StatusIndicator } from '../ui/StatusIndicator';

interface OpportunityDetailModalProps {
  opportunity: Opportunity | null;
  open: boolean;
  onClose: () => void;
  role: UserRole;
  studentProfile: StudentProfile;
  existingApplication?: Application;
  onSubmitApplication: (data: {
    opportunity: Opportunity;
    studentName: string;
    university: string;
    academicBackground: string;
    relevantSkills: string[];
    whyInterested: string;
    contribution: string;
    relevantExperience: string;
  }) => void;
  onGoToApplications: () => void;
}

export const OpportunityDetailModal: React.FC<OpportunityDetailModalProps> = ({
  opportunity,
  open,
  onClose,
  role,
  studentProfile,
  existingApplication,
  onSubmitApplication,
  onGoToApplications,
}) => {
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [submittedNow, setSubmittedNow] = useState(false);

  const [studentName, setStudentName] = useState(studentProfile.fullName);
  const [university, setUniversity] = useState(studentProfile.university);
  const [academicBackground, setAcademicBackground] = useState(
    `${studentProfile.degreeProgram} — ${studentProfile.currentSemester}`
  );
  const [skillsInput, setSkillsInput] = useState(studentProfile.skills.join(', '));
  const [whyInterested, setWhyInterested] = useState('');
  const [contribution, setContribution] = useState('');
  const [relevantExperience, setRelevantExperience] = useState(
    studentProfile.previousExperience
  );
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (open) {
      setShowApplyForm(false);
      setSubmittedNow(false);
      setFormError('');
      setStudentName(studentProfile.fullName);
      setUniversity(studentProfile.university);
      setAcademicBackground(
        `${studentProfile.degreeProgram} — ${studentProfile.currentSemester}`
      );
      setSkillsInput(studentProfile.skills.join(', '));
      setWhyInterested('');
      setContribution('');
      setRelevantExperience(studentProfile.previousExperience);
    }
  }, [open, opportunity?.id, studentProfile]);

  if (!opportunity) return null;

  const isBeginner = opportunity.experienceLevel === ExperienceLevel.BEGINNER;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !studentName.trim() ||
      !university.trim() ||
      !academicBackground.trim() ||
      !whyInterested.trim() ||
      !contribution.trim()
    ) {
      setFormError('Please complete all required fields before submitting your application.');
      return;
    }

    const parsedSkills = skillsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onSubmitApplication({
      opportunity,
      studentName: studentName.trim(),
      university: university.trim(),
      academicBackground: academicBackground.trim(),
      relevantSkills: parsedSkills.length > 0 ? parsedSkills : ['General Research Interest'],
      whyInterested: whyInterested.trim(),
      contribution: contribution.trim(),
      relevantExperience: relevantExperience.trim(),
    });

    setSubmittedNow(true);
    setShowApplyForm(false);
    setFormError('');
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={opportunity.title}
      subtitle={`${opportunity.domain} · ${opportunity.researcherName} (${opportunity.researcherAffiliation})`}
      maxWidth="2xl"
    >
      {submittedNow ? (
        <div className="py-6 space-y-5">
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 flex items-start gap-4">
            <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <h3 className="text-base font-semibold text-slate-900">
                Application Submitted Successfully
              </h3>
              <p className="text-sm text-slate-700">
                Your application for <strong>{opportunity.title}</strong> has been saved and shared
                with {opportunity.researcherName}. Its current status is <strong>Pending</strong>.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-3">
            <Button variant="outline" onClick={onClose}>
              Keep Browsing
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                onClose();
                onGoToApplications();
              }}
            >
              View My Applications
            </Button>
          </div>
        </div>
      ) : !showApplyForm ? (
        <div className="space-y-6">
          {/* Key summary strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-slate-200 text-sm">
            <div>
              <span className="block text-xs text-slate-500">Work Mode</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-900 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {opportunity.workMode}
              </span>
            </div>
            <div>
              <span className="block text-xs text-slate-500">Duration</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-900 mt-0.5 tabular-nums">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {opportunity.duration}
              </span>
            </div>
            <div>
              <span className="block text-xs text-slate-500">Positions</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-900 mt-0.5 tabular-nums">
                <Users className="w-3.5 h-3.5 text-slate-400" />
                {opportunity.assistantsNeeded} assistants
              </span>
            </div>
            <div>
              <span className="block text-xs text-slate-500">Deadline</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-900 mt-0.5 tabular-nums">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                {opportunity.deadline}
              </span>
            </div>
          </div>

          {isBeginner && (
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 flex items-start gap-3">
              <BookOpenCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-emerald-900">
                  Start Your Research Journey · {opportunity.experienceLevel}
                </p>
                <p className="text-emerald-800 mt-0.5">
                  {opportunity.beginnerLabels.join(' · ')}
                </p>
              </div>
            </div>
          )}

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-2">Project Overview</h3>
            <p className="text-sm text-slate-700 leading-relaxed">{opportunity.description}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-2">Research Objectives</h3>
            <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
              {opportunity.objectives.map((obj, idx) => (
                <li key={idx}>{obj}</li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-1.5">
                Eligibility Requirements
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {opportunity.eligibilityRequirements}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-1.5">
                Required Skills & Compensation
              </h3>
              <p className="text-sm text-slate-600 mb-2">
                {opportunity.requiredSkills.join(', ')}
              </p>
              <p className="text-sm font-medium text-slate-800">
                {opportunity.compensation}
                {opportunity.stipendDetails ? ` — ${opportunity.stipendDetails}` : ''}
              </p>
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-slate-500">
              Lead Researcher: <strong className="text-slate-800">{opportunity.researcherName}</strong> ·{' '}
              {opportunity.researcherTitle}
            </div>

            {existingApplication ? (
              <div className="flex items-center gap-4">
                <StatusIndicator status={existingApplication.status} />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    onClose();
                    onGoToApplications();
                  }}
                >
                  Track Application
                </Button>
              </div>
            ) : opportunity.status === 'Closed' ? (
              <StatusIndicator status="Closed" />
            ) : role === UserRole.RESEARCHER ? (
              <p className="text-xs text-slate-500">
                Switch to Student mode in the top workspace bar to test applying.
              </p>
            ) : (
              <Button variant="secondary" onClick={() => setShowApplyForm(true)}>
                Apply for This Project
              </Button>
            )}
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs text-slate-600">
            Applying as <strong className="text-slate-900">{studentName || 'Student'}</strong>. No
            prior publications are required for beginner-friendly roles—focus on your curiosity
            and willingness to learn.
          </div>

          {formError && (
            <div
              role="alert"
              className="bg-red-50 border border-red-200 text-red-800 text-sm rounded-lg px-4 py-3"
            >
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Student Name *
              </label>
              <input
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                University *
              </label>
              <input
                type="text"
                required
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Academic Background *
              </label>
              <input
                type="text"
                required
                placeholder="e.g., BS Computer Science — 5th Semester"
                value={academicBackground}
                onChange={(e) => setAcademicBackground(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Relevant Skills (comma-separated)
              </label>
              <input
                type="text"
                placeholder="e.g., Python, Excel, Literature Review"
                value={skillsInput}
                onChange={(e) => setSkillsInput(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Why are you interested in this project? *
            </label>
            <textarea
              rows={3}
              required
              placeholder="Share what excites you about this research topic and what you hope to learn."
              value={whyInterested}
              onChange={(e) => setWhyInterested(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              What do you want to contribute? *
            </label>
            <textarea
              rows={3}
              required
              placeholder="Describe how you can support the team (e.g., literature organization, coding, survey cleanup)."
              value={contribution}
              onChange={(e) => setContribution(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Relevant Experience (Optional)
            </label>
            <input
              type="text"
              placeholder="Course projects, lab assignments, or leave blank if first-time researcher"
              value={relevantExperience}
              onChange={(e) => setRelevantExperience(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-3">
            <Button variant="outline" onClick={() => setShowApplyForm(false)}>
              Back to Project
            </Button>
            <Button type="submit" variant="secondary">
              Submit Application
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};
