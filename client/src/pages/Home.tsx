import { useState, useEffect } from "react";
import WelcomeSection from "@/components/WelcomeSection";
import ProgressSection from "@/components/ProgressSection";
import ModulesGrid from "@/components/ModulesGrid";
import ModuleContent from "@/components/ModuleContent";
import QuizSection from "@/components/QuizSection";
import QuizResults from "@/components/QuizResults";
import CertificateModal from "@/components/CertificateModal";
import OnboardingTutorial from "@/components/OnboardingTutorial";
import { useProgress } from "@/hooks/useProgress";
import { Settings, HelpCircle, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import livawareLogo from "@/assets/livaware-logo.png";
import livaware_marque from "@/assets/livaware-marque.svg";

export default function Home() {
  const [currentView, setCurrentView] = useState<'welcome' | 'modules' | 'module-content' | 'quiz' | 'results'>('welcome');
  const [currentModuleId, setCurrentModuleId] = useState<number | null>(null);
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem('livaware-onboarding-completed');
    const hasLearnerName = localStorage.getItem('livaware-training-progress');
    
    if (!hasSeenOnboarding && !hasLearnerName) {
      setShowOnboarding(true);
    }
  }, []);
  
  const {
    learnerName,
    learnerRole,
    setLearnerName,
    completedModules,
    quizAnswers,
    currentQuestion,
    score,
    mandatoryAudioCompleted,
    completeModule,
    startQuiz,
    answerQuestion,
    nextQuestion,
    previousQuestion,
    finishQuiz,
    completeMandatoryAudio,
    overallProgress
  } = useProgress();

  const handleStartLearning = (name: string, role: 'clinician' | 'carer') => {
    setLearnerName(name, role);
    setCurrentView('modules');
  };

  const handleOnboardingComplete = () => {
    localStorage.setItem('livaware-onboarding-completed', 'true');
    setShowOnboarding(false);
  };

  const handleOnboardingSkip = () => {
    localStorage.setItem('livaware-onboarding-completed', 'true');
    setShowOnboarding(false);
  };

  const handleShowTutorial = () => {
    setShowOnboarding(true);
  };

  const handleOpenModule = (moduleId: number) => {
    setCurrentModuleId(moduleId);
    setCurrentView('module-content');
  };

  const handleCompleteModule = (moduleId: number) => {
    completeModule(moduleId);
    setTimeout(() => {
      setCurrentView('modules');
    }, 800);
  };

  const handleStartQuiz = () => {
    startQuiz();
    setCurrentView('quiz');
  };

  const handleFinishQuiz = (answers: number[]) => {
    const finalScore = finishQuiz(answers);
    setCurrentView('results');
  };

  const handleBackToModules = () => {
    setCurrentView('modules');
    setCurrentModuleId(null);
  };

  return (
    <div className="min-h-screen grain" style={{ background: 'linear-gradient(160deg, hsl(40, 20%, 97%) 0%, hsl(174, 18%, 96%) 40%, hsl(40, 18%, 96%) 70%, hsl(174, 15%, 97%) 100%)' }}>
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100/80 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="hidden sm:block">
                <img src={livawareLogo} alt="Livaware" className="h-6 sm:h-7" />
              </div>
              <div className="sm:hidden w-7 h-7">
                <img src={livaware_marque} alt="Livaware" className="w-full h-full" />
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
                    <div className="w-12 sm:w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-teal-500 rounded-full transition-all duration-700"
                        style={{ width: `${overallProgress}%` }}
                      />
                    </div>
                    <span className="text-[10px] sm:text-xs text-gray-400">{overallProgress}%</span>
                  </div>
                </div>
              )}
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleShowTutorial}
                className="text-gray-400 hover:text-gray-600 px-2"
              >
                <HelpCircle className="w-4 h-4" />
              </Button>
              <Link href="/admin">
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-600 px-2">
                  <BarChart3 className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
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
              onGenerateCertificate={() => setShowCertificateModal(true)}
              answers={quizAnswers}
              onRetakeAssessment={handleStartQuiz}
            />
          </div>
        )}

        <CertificateModal
          isOpen={showCertificateModal}
          onClose={() => setShowCertificateModal(false)}
          learnerName={learnerName}
          score={score}
        />

        <OnboardingTutorial
          isVisible={showOnboarding}
          onComplete={handleOnboardingComplete}
          onSkip={handleOnboardingSkip}
        />
      </div>
    </div>
  );
}
