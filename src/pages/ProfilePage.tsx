import React, { useState } from 'react';
import { CheckCircle2, Plus, X } from 'lucide-react';
import {
  RESEARCH_DOMAINS,
  ResearchDomain,
  ResearcherProfile,
  StudentProfile,
  UserRole,
} from '../types/research';
import { Button } from '../components/ui/Button';

interface ProfilePageProps {
  role: UserRole;
  studentProfile: StudentProfile;
  researcherProfile: ResearcherProfile;
  onSaveStudentProfile: (profile: StudentProfile) => void;
  onSaveResearcherProfile: (profile: ResearcherProfile) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  role,
  studentProfile,
  researcherProfile,
  onSaveStudentProfile,
  onSaveResearcherProfile,
}) => {
  const [studentForm, setStudentForm] = useState<StudentProfile>(studentProfile);
  const [researcherForm, setResearcherForm] = useState<ResearcherProfile>(researcherProfile);
  const [newSkill, setNewSkill] = useState('');
  const [savedNotice, setSavedNotice] = useState('');

  const toggleStudentInterest = (domain: ResearchDomain) => {
    setStudentForm((prev) => ({
      ...prev,
      researchInterests: prev.researchInterests.includes(domain)
        ? prev.researchInterests.filter((d) => d !== domain)
        : [...prev.researchInterests, domain],
    }));
  };

  const toggleResearcherFocus = (domain: ResearchDomain) => {
    setResearcherForm((prev) => ({
      ...prev,
      researchFocus: prev.researchFocus.includes(domain)
        ? prev.researchFocus.filter((d) => d !== domain)
        : [...prev.researchFocus, domain],
    }));
  };

  const handleAddSkill = () => {
    const trimmed = newSkill.trim();
    if (!trimmed) return;
    if (!studentForm.skills.includes(trimmed)) {
      setStudentForm((prev) => ({ ...prev, skills: [...prev.skills, trimmed] }));
    }
    setNewSkill('');
  };

  const handleRemoveSkill = (skill: string) => {
    setStudentForm((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skill),
    }));
  };

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveStudentProfile(studentForm);
    setSavedNotice('Student profile saved and synced to your dashboard.');
    setTimeout(() => setSavedNotice(''), 4000);
  };

  const handleResearcherSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveResearcherProfile(researcherForm);
    setSavedNotice('Researcher profile saved.');
    setTimeout(() => setSavedNotice(''), 4000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-indigo-700">
          {role === UserRole.STUDENT ? 'Student Academic Profile' : 'Researcher Academic Profile'}
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
          {role === UserRole.STUDENT
            ? 'Manage Your Student Research Profile'
            : 'Manage Your Researcher Profile'}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          {role === UserRole.STUDENT
            ? 'Keep your degree details, research interests, and skills updated to receive better project matches and pre-fill applications.'
            : 'Your name, designation, and affiliation appear on every research opportunity and survey you publish.'}
        </p>
      </div>

      {savedNotice && (
        <div
          role="status"
          className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl px-4 py-3 text-sm flex items-center gap-2.5"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
          <span>{savedNotice}</span>
        </div>
      )}

      {role === UserRole.STUDENT ? (
        <form
          onSubmit={handleStudentSubmit}
          className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={studentForm.fullName}
                onChange={(e) => setStudentForm({ ...studentForm, fullName: e.target.value })}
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
                value={studentForm.university}
                onChange={(e) => setStudentForm({ ...studentForm, university: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Degree Program *
              </label>
              <input
                type="text"
                required
                value={studentForm.degreeProgram}
                onChange={(e) =>
                  setStudentForm({ ...studentForm, degreeProgram: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Current Semester *
              </label>
              <input
                type="text"
                required
                value={studentForm.currentSemester}
                onChange={(e) =>
                  setStudentForm({ ...studentForm, currentSemester: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-slate-700 mb-2">
              Research Interests (click to toggle)
            </span>
            <div className="flex flex-wrap gap-2">
              {RESEARCH_DOMAINS.map((domain) => {
                const active = studentForm.researchInterests.includes(domain);
                return (
                  <button
                    key={domain}
                    type="button"
                    onClick={() => toggleStudentInterest(domain)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                      active
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {domain}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Technical & Academic Skills
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                placeholder="Add a skill (e.g., R, SPSS, Python, Literature Review)"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSkill();
                  }
                }}
                className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <Button variant="outline" size="md" onClick={handleAddSkill}>
                <Plus className="w-4 h-4" aria-hidden="true" />
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {studentForm.skills.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => handleRemoveSkill(skill)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors cursor-pointer"
                  title="Click to remove skill"
                >
                  <span>{skill}</span>
                  <X className="w-3 h-3 text-slate-500" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Previous Research Experience (Optional — leave blank if you are a beginner)
            </label>
            <input
              type="text"
              placeholder="e.g., None yet — eager to learn empirical research methods"
              value={studentForm.previousExperience}
              onChange={(e) =>
                setStudentForm({ ...studentForm, previousExperience: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Short Introduction
            </label>
            <textarea
              rows={3}
              value={studentForm.bio}
              onChange={(e) => setStudentForm({ ...studentForm, bio: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              CV or Portfolio Link (Optional)
            </label>
            <input
              type="url"
              placeholder="https://..."
              value={studentForm.portfolioUrl}
              onChange={(e) => setStudentForm({ ...studentForm, portfolioUrl: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="pt-3 border-t border-slate-200 flex justify-end">
            <Button type="submit" variant="primary">
              Save Student Profile
            </Button>
          </div>
        </form>
      ) : (
        <form
          onSubmit={handleResearcherSubmit}
          className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={researcherForm.fullName}
                onChange={(e) =>
                  setResearcherForm({ ...researcherForm, fullName: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Academic Title / Role *
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Assistant Professor, PhD Candidate"
                value={researcherForm.title}
                onChange={(e) => setResearcherForm({ ...researcherForm, title: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Department *
              </label>
              <input
                type="text"
                required
                value={researcherForm.department}
                onChange={(e) =>
                  setResearcherForm({ ...researcherForm, department: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                University / Institution *
              </label>
              <input
                type="text"
                required
                value={researcherForm.affiliation}
                onChange={(e) =>
                  setResearcherForm({ ...researcherForm, affiliation: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-slate-700 mb-2">
              Research Focus Areas
            </span>
            <div className="flex flex-wrap gap-2">
              {RESEARCH_DOMAINS.map((domain) => {
                const active = researcherForm.researchFocus.includes(domain);
                return (
                  <button
                    key={domain}
                    type="button"
                    onClick={() => toggleResearcherFocus(domain)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                      active
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {domain}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Lab or Faculty Page Link (Optional)
            </label>
            <input
              type="url"
              value={researcherForm.labWebsite}
              onChange={(e) =>
                setResearcherForm({ ...researcherForm, labWebsite: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Research Bio & Mentorship Approach
            </label>
            <textarea
              rows={3}
              value={researcherForm.bio}
              onChange={(e) => setResearcherForm({ ...researcherForm, bio: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="pt-3 border-t border-slate-200 flex justify-end">
            <Button type="submit" variant="primary">
              Save Researcher Profile
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};
