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
import { Heart, Settings, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import livawareLogo from "@/assets/livaware-logo.png";
import livaware_marque from "@/assets/livaware-marque.svg";

export default function Home() {
  const [currentView, setCurrentView] = useState<'welcome' | 'modules' | 'module-content' | 'quiz' | 'results'>('welcome');
  const [currentModuleId, setCurrentModuleId] = useState<number | null>(null);
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);

  // Check if user is first-time visitor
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
    if (completedModules.length + 1 === 10) {
      setTimeout(() => {
        if (confirm('Congratulations! You\'ve completed all modules. Would you like to take the final assessment?')) {
          handleStartQuiz();
        } else {
          setCurrentView('modules');
        }
      }, 1000);
    } else {
      setTimeout(() => {
        setCurrentView('modules');
      }, 1500);
    }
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
    <div className="bg-gray-50 min-h-screen">
      {/* Navigation Header */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="hidden sm:block">
                <img src={livawareLogo} alt="Livaware" className="h-6 sm:h-8" />
              </div>
              <div className="sm:hidden w-8 h-8">
                <img src={livaware_marque} alt="Livaware" className="w-full h-full" />
              </div>
              <div className="sm:hidden">
                <h1 className="text-lg font-semibold text-gray-900">Training</h1>
                <p className="text-xs text-gray-500">World Class Care</p>
              </div>
            </div>
            <div className="flex items-center space-x-1 sm:space-x-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-gray-900">
                  {learnerName ? `Welcome, ${learnerName}` : 'Welcome, New Starter'}
                </p>
                <p className="text-xs text-gray-500">Training Progress: {overallProgress}%</p>
              </div>
              <div className="sm:hidden text-right">
                <p className="text-xs font-medium text-gray-900 truncate max-w-20">
                  {learnerName || 'New Starter'}
                </p>
                <p className="text-xs text-gray-500">{overallProgress}%</p>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleShowTutorial}
                className="flex items-center gap-1 px-2 sm:px-3"
              >
                <HelpCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Help</span>
              </Button>
              <Link href="/admin">
                <Button variant="outline" size="sm" className="flex items-center gap-1 px-2 sm:px-3">
                  <Settings className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">Admin</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        {currentView === 'welcome' && (
          <WelcomeSection 
            onStartLearning={handleStartLearning}
            onCompleteMandatoryAudio={completeMandatoryAudio}
            mandatoryAudioCompleted={mandatoryAudioCompleted}
          />
        )}

        {currentView === 'modules' && (
          <>
            <ProgressSection 
              completedModules={completedModules}
              overallProgress={overallProgress}
            />
            <ModulesGrid 
              completedModules={completedModules}
              onOpenModule={handleOpenModule}
              onStartQuiz={handleStartQuiz}
            />
          </>
        )}

        {currentView === 'module-content' && currentModuleId && (
          <ModuleContent
            moduleId={currentModuleId}
            learnerRole={learnerRole}
            onBack={handleBackToModules}
            onComplete={handleCompleteModule}
          />
        )}

        {currentView === 'quiz' && (
          <QuizSection
            currentQuestion={currentQuestion}
            answers={quizAnswers}
            onAnswer={answerQuestion}
            onNext={nextQuestion}
            onPrevious={previousQuestion}
            onFinish={handleFinishQuiz}
          />
        )}

        {currentView === 'results' && (
          <QuizResults
            score={score}
            learnerName={learnerName}
            onGenerateCertificate={() => setShowCertificateModal(true)}
            answers={quizAnswers}
            onRetakeAssessment={handleStartQuiz}
          />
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
