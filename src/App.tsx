import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  AppState,
  Application,
  ApplicationStatus,
  Opportunity,
  PageView,
  ResearchDomain,
  ResearcherProfile,
  StudentProfile,
  Survey,
  UserRole,
} from './types/research';
import { loadAppState, resetAppState, saveAppState } from './services/storageService';
import { Navbar } from './components/layout/Navbar';
import { WorkspaceBar } from './components/layout/WorkspaceBar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ExploreResearchPage } from './pages/ExploreResearchPage';
import { SurveyHubPage } from './pages/SurveyHubPage';
import { StudentDashboardPage } from './pages/StudentDashboardPage';
import { MyApplicationsPage } from './pages/MyApplicationsPage';
import { ResearcherDashboardPage } from './pages/ResearcherDashboardPage';
import { ProfilePage } from './pages/ProfilePage';
import { OpportunityDetailModal } from './components/opportunities/OpportunityDetailModal';
import { PublishOpportunityModal } from './components/opportunities/PublishOpportunityModal';
import { PublishSurveyModal } from './components/surveys/PublishSurveyModal';

export default function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [exploreBeginnerOnly, setExploreBeginnerOnly] = useState(false);
  const [exploreDomain, setExploreDomain] = useState<ResearchDomain | 'All'>('All');
  const [exploreInstanceKey, setExploreInstanceKey] = useState(0);

  const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null);
  const [publishOppOpen, setPublishOppOpen] = useState(false);
  const [publishSurveyOpen, setPublishSurveyOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 4000);
  };

  const navigate = (
    page: PageView,
    options?: { beginnerOnly?: boolean; domain?: ResearchDomain | 'All' }
  ) => {
    if (page === 'post-opportunity') {
      setPublishOppOpen(true);
      return;
    }

    if (page === 'explore') {
      setExploreBeginnerOnly(Boolean(options?.beginnerOnly));
      setExploreDomain(options?.domain ?? 'All');
      setExploreInstanceKey((k) => k + 1);
    }

    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchRole = (newRole: UserRole, destinationPage?: PageView) => {
    setState((prev) => ({
      ...prev,
      role: newRole,
      hasSelectedRole: true,
    }));

    if (destinationPage) {
      navigate(destinationPage);
    } else if (
      newRole === UserRole.STUDENT &&
      (currentPage === 'manage-projects' || currentPage === 'applications-received')
    ) {
      navigate('dashboard');
    } else if (newRole === UserRole.RESEARCHER && currentPage === 'applications') {
      navigate('applications-received');
    }

    showToast(
      `Switched to ${newRole === UserRole.STUDENT ? 'Student' : 'Researcher'} workspace.`
    );
  };

  const handleOpenPostOpportunity = () => {
    if (state.role !== UserRole.RESEARCHER) {
      setState((prev) => ({ ...prev, role: UserRole.RESEARCHER, hasSelectedRole: true }));
    }
    setPublishOppOpen(true);
  };

  const applicationCountByOpp = useMemo(() => {
    const counts: Record<string, number> = {};
    state.applications.forEach((app) => {
      counts[app.opportunityId] = (counts[app.opportunityId] || 0) + 1;
    });
    return counts;
  }, [state.applications]);

  const appliedOpportunityIds = useMemo(() => {
    const myName = state.studentProfile.fullName.toLowerCase();
    return new Set(
      state.applications
        .filter((a) => a.studentName.toLowerCase() === myName)
        .map((a) => a.opportunityId)
    );
  }, [state.applications, state.studentProfile.fullName]);

  const handleSubmitApplication = (data: {
    opportunity: Opportunity;
    studentName: string;
    university: string;
    academicBackground: string;
    relevantSkills: string[];
    whyInterested: string;
    contribution: string;
    relevantExperience: string;
  }) => {
    const newApp: Application = {
      id: `app-${Date.now()}`,
      opportunityId: data.opportunity.id,
      opportunityTitle: data.opportunity.title,
      researcherName: data.opportunity.researcherName,
      researcherAffiliation: data.opportunity.researcherAffiliation,
      domain: data.opportunity.domain,
      studentName: data.studentName,
      university: data.university,
      academicBackground: data.academicBackground,
      relevantSkills: data.relevantSkills,
      whyInterested: data.whyInterested,
      contribution: data.contribution,
      relevantExperience: data.relevantExperience || undefined,
      submittedAt: new Date().toISOString().slice(0, 10),
      status: ApplicationStatus.PENDING,
    };

    setState((prev) => ({
      ...prev,
      applications: [newApp, ...prev.applications],
    }));
    showToast(`Application submitted for "${data.opportunity.title}".`);
  };

  const handleWithdrawApplication = (applicationId: string) => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.filter((a) => a.id !== applicationId),
    }));
    showToast('Pending application withdrawn.');
  };

  const handlePublishOpportunity = (opportunity: Opportunity) => {
    setState((prev) => ({
      ...prev,
      opportunities: [opportunity, ...prev.opportunities],
    }));
    navigate('manage-projects');
    showToast(`Published "${opportunity.title}".`);
  };

  const handleToggleOpportunityStatus = (opportunityId: string) => {
    setState((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((opp) =>
        opp.id === opportunityId
          ? { ...opp, status: opp.status === 'Open' ? 'Closed' : 'Open' }
          : opp
      ),
    }));
    showToast('Updated project availability status.');
  };

  const handleUpdateApplicationStatus = (
    applicationId: string,
    status: ApplicationStatus
  ) => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((app) =>
        app.id === applicationId ? { ...app, status } : app
      ),
    }));
    showToast(`Application marked as ${status}.`);
  };

  const handlePublishSurvey = (survey: Survey) => {
    setState((prev) => ({
      ...prev,
      surveys: [survey, ...prev.surveys],
    }));
    showToast(`Survey "${survey.title}" published to Survey Hub.`);
  };

  const handleToggleSurveyComplete = (surveyId: string) => {
    setState((prev) => {
      const exists = prev.completedSurveyIds.includes(surveyId);
      return {
        ...prev,
        completedSurveyIds: exists
          ? prev.completedSurveyIds.filter((id) => id !== surveyId)
          : [...prev.completedSurveyIds, surveyId],
      };
    });
  };

  const handleSaveStudentProfile = (profile: StudentProfile) => {
    setState((prev) => ({ ...prev, studentProfile: profile }));
  };

  const handleSaveResearcherProfile = (profile: ResearcherProfile) => {
    setState((prev) => ({ ...prev, researcherProfile: profile }));
  };

  const handleResetDemo = () => {
    const fresh = resetAppState();
    setState(fresh);
    navigate('home');
    showToast('Demo data restored to initial sample state.');
  };

  const activeUserName =
    state.role === UserRole.STUDENT
      ? state.studentProfile.fullName
      : state.researcherProfile.fullName;

  const existingAppForSelected = selectedOpportunity
    ? state.applications.find(
        (a) =>
          a.opportunityId === selectedOpportunity.id &&
          a.studentName.toLowerCase() === state.studentProfile.fullName.toLowerCase()
      )
    : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        currentPage={currentPage}
        role={state.role}
        onNavigate={navigate}
        onOpenPostOpportunity={handleOpenPostOpportunity}
      />

      <WorkspaceBar
        role={state.role}
        userName={activeUserName}
        onSwitchRole={(r) => handleSwitchRole(r)}
        onNavigate={navigate}
        onOpenPostOpportunity={handleOpenPostOpportunity}
        onResetDemo={handleResetDemo}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            role={state.role}
            opportunities={state.opportunities}
            surveyCount={state.surveys.length}
            applicationCountByOpp={applicationCountByOpp}
            appliedOpportunityIds={appliedOpportunityIds}
            onSelectRole={(r, dest) => handleSwitchRole(r, dest)}
            onNavigate={navigate}
            onSelectOpportunity={setSelectedOpportunity}
            onOpenPostOpportunity={handleOpenPostOpportunity}
          />
        )}

        {currentPage === 'explore' && (
          <ExploreResearchPage
            key={exploreInstanceKey}
            opportunities={state.opportunities}
            applicationCountByOpp={applicationCountByOpp}
            appliedOpportunityIds={appliedOpportunityIds}
            initialBeginnerOnly={exploreBeginnerOnly}
            initialDomain={exploreDomain}
            onSelectOpportunity={setSelectedOpportunity}
          />
        )}

        {currentPage === 'surveys' && (
          <SurveyHubPage
            surveys={state.surveys}
            completedSurveyIds={state.completedSurveyIds}
            onToggleComplete={handleToggleSurveyComplete}
            onOpenPublishSurvey={() => setPublishSurveyOpen(true)}
          />
        )}

        {currentPage === 'applications' && (
          <MyApplicationsPage
            studentName={state.studentProfile.fullName}
            applications={state.applications}
            onWithdraw={handleWithdrawApplication}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'dashboard' &&
          (state.role === UserRole.STUDENT ? (
            <StudentDashboardPage
              profile={state.studentProfile}
              opportunities={state.opportunities}
              applications={state.applications}
              surveys={state.surveys}
              completedSurveyIds={state.completedSurveyIds}
              applicationCountByOpp={applicationCountByOpp}
              appliedOpportunityIds={appliedOpportunityIds}
              onNavigate={navigate}
              onSelectOpportunity={setSelectedOpportunity}
              onToggleSurveyComplete={handleToggleSurveyComplete}
            />
          ) : (
            <ResearcherDashboardPage
              activeSection="dashboard"
              profile={state.researcherProfile}
              opportunities={state.opportunities}
              applications={state.applications}
              onNavigate={navigate}
              onOpenPostOpportunity={handleOpenPostOpportunity}
              onToggleOpportunityStatus={handleToggleOpportunityStatus}
              onUpdateApplicationStatus={handleUpdateApplicationStatus}
            />
          ))}

        {(currentPage === 'manage-projects' || currentPage === 'applications-received') && (
          <ResearcherDashboardPage
            activeSection={currentPage}
            profile={state.researcherProfile}
            opportunities={state.opportunities}
            applications={state.applications}
            onNavigate={navigate}
            onOpenPostOpportunity={handleOpenPostOpportunity}
            onToggleOpportunityStatus={handleToggleOpportunityStatus}
            onUpdateApplicationStatus={handleUpdateApplicationStatus}
          />
        )}

        {currentPage === 'profile' && (
          <ProfilePage
            role={state.role}
            studentProfile={state.studentProfile}
            researcherProfile={state.researcherProfile}
            onSaveStudentProfile={handleSaveStudentProfile}
            onSaveResearcherProfile={handleSaveResearcherProfile}
          />
        )}
      </main>

      <Footer role={state.role} onNavigate={navigate} />

      {/* Modals */}
      <OpportunityDetailModal
        opportunity={selectedOpportunity}
        open={Boolean(selectedOpportunity)}
        onClose={() => setSelectedOpportunity(null)}
        role={state.role}
        studentProfile={state.studentProfile}
        existingApplication={existingAppForSelected}
        onSubmitApplication={handleSubmitApplication}
        onGoToApplications={() => navigate('applications')}
      />

      <PublishOpportunityModal
        open={publishOppOpen}
        onClose={() => setPublishOppOpen(false)}
        researcherProfile={state.researcherProfile}
        onPublish={handlePublishOpportunity}
      />

      <PublishSurveyModal
        open={publishSurveyOpen}
        onClose={() => setPublishSurveyOpen(false)}
        defaultResearcherName={activeUserName}
        defaultAffiliation={
          state.role === UserRole.STUDENT
            ? state.studentProfile.university
            : state.researcherProfile.affiliation
        }
        onPublish={handlePublishSurvey}
      />

      {/* Non-blocking Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white text-sm px-4 py-3 rounded-xl shadow-lg border border-slate-700 flex items-center gap-2.5 max-w-sm"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
