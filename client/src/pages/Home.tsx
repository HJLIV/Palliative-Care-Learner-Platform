import { useState, useEffect, useCallback, lazy, Suspense } from "react";
import WelcomeSection from "@/components/WelcomeSection";
import ProgressSection from "@/components/ProgressSection";
import ModulesGrid from "@/components/ModulesGrid";
import ModuleContent from "@/components/ModuleContent";
import QuizSection from "@/components/QuizSection";
import QuizResults from "@/components/QuizResults";
import OnboardingTutorial from "@/components/OnboardingTutorial";
import { LearnerProvider, useLearner } from "@/contexts/LearnerContext";
import { HelpCircle, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import livawareLogo from "@/assets/livaware-logo.png";
import livaware_marque from "@/assets/livaware-marque.svg";

const CertificateModal = lazy(() => import("@/components/CertificateModal"));

function HomeContent() {
  const [currentView, setCurrentView] = useState<'welcome' | 'modules' | 'module-content' | 'quiz' | 'results'>('welcome');
  const [currentModuleId, setCurrentModuleId] = useState<number | null>(null);
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);

  const {
    learnerName,
    learnerRole,
    setLearnerName,
    completedModules,
    quizAnswers,
    currentQuestion,
    score,
    completeModule,
    startQuiz,
    answerQuestion,
    nextQuestion,
    previousQuestion,
    finishQuiz,
    overallProgress
  } = useLearner();

  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem('livaware-onboarding-completed');
    const hasLearnerName = localStorage.getItem('livaware-training-progress');
    
    if (!hasSeenOnboarding && !hasLearnerName) {
      setShowOnboarding(true);
    }
  }, []);

  const handleStartLearning = useCallback((name: string, role: 'clinician' | 'carer') => {
    setLearnerName(name, role);
    setCurrentView('modules');
  }, [setLearnerName]);

  const handleOnboardingComplete = useCallback(() => {
    localStorage.setItem('livaware-onboarding-completed', 'true');
    setShowOnboarding(false);
  }, []);

  const handleOnboardingSkip = useCallback(() => {
    localStorage.setItem('livaware-onboarding-completed', 'true');
    setShowOnboarding(false);
  }, []);

  const handleShowTutorial = useCallback(() => {
    setShowOnboarding(true);
  }, []);

  const handleOpenModule = useCallback((moduleId: number) => {
    setCurrentModuleId(moduleId);
    setCurrentView('module-content');
  }, []);

  const handleCompleteModule = useCallback((moduleId: number) => {
    completeModule(moduleId);
    setTimeout(() => {
      setCurrentView('modules');
    }, 800);
  }, [completeModule]);

  const handleStartQuiz = useCallback(() => {
    startQuiz();
    setCurrentView('quiz');
  }, [startQuiz]);

  const handleFinishQuiz = useCallback((answers: number[]) => {
    finishQuiz(answers);
    setCurrentView('results');
  }, [finishQuiz]);

  const handleBackToModules = useCallback(() => {
    setCurrentView('modules');
    setCurrentModuleId(null);
  }, []);

  const handleOpenCertificate = useCallback(() => {
    setShowCertificateModal(true);
  }, []);

  const handleCloseCertificate = useCallback(() => {
    setShowCertificateModal(false);
  }, []);

  return (
    <div className="min-h-screen grain" style={{ background: 'var(--page-gradient)' }}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100/80 sticky top-0 z-50" role="navigation" aria-label="Main navigation">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="hidden sm:block">
                <img src={livawareLogo} alt="Livaware - Home" className="h-6 sm:h-7" />
              </div>
              <div className="sm:hidden w-7 h-7">
                <img src={livaware_marque} alt="Livaware - Home" className="w-full h-full" />
              </div>
              {currentView !== 'welcome' && (
                <div className="h-5 w-px bg-gray-200 mx-1 hidden sm:block" />
              )}
              {currentView !== 'welcome' && (
                <span className="text-xs sm:text-sm text-gray-500 hidden sm:inline">World Class Care Training</span>
              )}
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              {learnerName && currentView !== 'welcome' && (
                <div className="text-right mr-1 sm:mr-2">
                  <p className="text-xs sm:text-sm font-medium text-gray-800 truncate max-w-[100px] sm:max-w-none">
                    {learnerName}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <div className="w-12 sm:w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden" role="progressbar" aria-valuenow={overallProgress} aria-valuemin={0} aria-valuemax={100} aria-label="Overall training progress">
                      <div 
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${overallProgress}%`, background: 'var(--progress-gradient)' }}
                      />
                    </div>
                    <span className="text-[10px] sm:text-xs text-gray-400 tabular-nums">{overallProgress}%</span>
                  </div>
                </div>
              )}
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleShowTutorial}
                className="text-gray-400 hover:text-gray-600 px-2 min-w-[44px] min-h-[44px]"
                aria-label="Show tutorial"
              >
                <HelpCircle className="w-4 h-4" />
              </Button>
              <Link href="/admin">
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-600 px-2 min-w-[44px] min-h-[44px]" aria-label="Admin dashboard">
                  <BarChart3 className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main id="main-content" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        <div aria-live="polite" aria-atomic="true" className="sr-only">
          {currentView === 'welcome' && 'Welcome screen'}
          {currentView === 'modules' && `Module overview. ${completedModules.length} of 8 modules completed.`}
          {currentView === 'module-content' && `Reading module ${currentModuleId}`}
          {currentView === 'quiz' && `Assessment question ${currentQuestion + 1} of 20`}
          {currentView === 'results' && `Assessment complete. Score: ${score}%`}
        </div>

        {currentView === 'welcome' && (
          <WelcomeSection onStartLearning={handleStartLearning} />
        )}

        {currentView === 'modules' && (
          <div className="fade-in">
            <ProgressSection 
              completedModules={completedModules}
              overallProgress={overallProgress}
              learnerRole={learnerRole}
            />
            <ModulesGrid 
              completedModules={completedModules}
              onOpenModule={handleOpenModule}
              onStartQuiz={handleStartQuiz}
            />
          </div>
        )}

        {currentView === 'module-content' && currentModuleId && (
          <div className="fade-in">
            <ModuleContent
              moduleId={currentModuleId}
              learnerRole={learnerRole}
              onBack={handleBackToModules}
              onComplete={handleCompleteModule}
            />
          </div>
        )}

        {currentView === 'quiz' && (
          <div className="fade-in max-w-3xl mx-auto">
            <QuizSection
              currentQuestion={currentQuestion}
              answers={quizAnswers}
              onAnswer={answerQuestion}
              onNext={nextQuestion}
              onPrevious={previousQuestion}
              onFinish={handleFinishQuiz}
            />
          </div>
        )}

        {currentView === 'results' && (
          <div className="fade-in max-w-3xl mx-auto">
            <QuizResults
              score={score}
              learnerName={learnerName}
              onGenerateCertificate={handleOpenCertificate}
              answers={quizAnswers}
              onRetakeAssessment={handleStartQuiz}
            />
          </div>
        )}

        {showCertificateModal && (
          <Suspense fallback={null}>
            <CertificateModal
              isOpen={showCertificateModal}
              onClose={handleCloseCertificate}
              learnerName={learnerName}
              score={score}
            />
          </Suspense>
        )}

        <OnboardingTutorial
          isVisible={showOnboarding}
          onComplete={handleOnboardingComplete}
          onSkip={handleOnboardingSkip}
        />
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <LearnerProvider>
      <HomeContent />
    </LearnerProvider>
  );
}
