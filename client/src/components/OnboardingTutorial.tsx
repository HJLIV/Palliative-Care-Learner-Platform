import { useState, memo } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft, X, CheckCircle, BookOpen, Trophy, FileText, Play } from "lucide-react";

interface OnboardingStep {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface OnboardingTutorialProps {
  isVisible: boolean;
  onComplete: () => void;
  onSkip: () => void;
}

const tutorialSteps: OnboardingStep[] = [
  {
    title: "Welcome to Your Training",
    description: "This platform will guide you through comprehensive palliative care education. You'll work through 8 essential modules covering end-of-life care, pain management, and communication skills.",
    icon: <Play className="w-5 h-5" />,
  },
  {
    title: "8 Learning Modules",
    description: "Each module covers a key area of palliative care, from fundamentals to bereavement support. Complete them in order to build your knowledge step by step.",
    icon: <BookOpen className="w-5 h-5" />,
  },
  {
    title: "Track Your Progress",
    description: "Your progress is saved automatically. You can leave and return at any time, picking up right where you left off.",
    icon: <CheckCircle className="w-5 h-5" />,
  },
  {
    title: "Final Assessment",
    description: "After completing all modules, take a 20-question assessment. You'll need 80% (16/20 correct) to pass and earn your certification.",
    icon: <Trophy className="w-5 h-5" />,
  },
  {
    title: "Earn Your Certificate",
    description: "Pass the assessment and download your official certificate of completion. This validates your palliative care training.",
    icon: <FileText className="w-5 h-5" />,
  }
];

export default memo(function OnboardingTutorial({ isVisible, onComplete, onSkip }: OnboardingTutorialProps) {
  const [currentStep, setCurrentStep] = useState(0);

  if (!isVisible) return null;

  const step = tutorialSteps[currentStep];
  const isLast = currentStep === tutorialSteps.length - 1;
  const isFirst = currentStep === 0;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Getting started tutorial">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-1.5" role="tablist" aria-label="Tutorial steps">
            {tutorialSteps.map((_, i) => (
              <div
                key={i}
                role="tab"
                aria-selected={i === currentStep}
                aria-label={`Step ${i + 1} of ${tutorialSteps.length}`}
                className={`h-1 rounded-full transition-all duration-300 ${
                  i === currentStep ? 'w-6 bg-white' : 
                  i < currentStep ? 'w-2 bg-white/60' : 'w-2 bg-white/25'
                }`}
              />
            ))}
          </div>
          <button
            onClick={onSkip}
            className="text-white/50 hover:text-white/80 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Close tutorial"
          >
            <X size={18} />
          </button>
        </div>

        <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden scale-in relative">
          <div className="absolute top-0 left-0 right-0 h-1" style={{ background: 'var(--accent-gradient)' }} />
          <div className="p-6 sm:p-8">
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4">
              {step.icon}
            </div>
            <h2 className="text-xl text-gray-900 mb-2">{step.title}</h2>
            <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
          </div>

          <div className="px-6 sm:px-8 pb-6 sm:pb-8 flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => !isFirst && setCurrentStep(s => s - 1)}
              disabled={isFirst}
              className="text-gray-400 hover:text-gray-600 min-h-[44px]"
              size="sm"
              aria-label="Previous step"
            >
              <ArrowLeft className="mr-1" size={14} />
              Back
            </Button>
            <Button
              onClick={() => isLast ? onComplete() : setCurrentStep(s => s + 1)}
              className="bg-teal-600 hover:bg-teal-700 rounded-lg px-5 btn-press min-h-[44px]"
              size="sm"
              aria-label={isLast ? 'Finish tutorial and get started' : `Go to step ${currentStep + 2}`}
            >
              {isLast ? 'Get Started' : 'Next'}
              <ArrowRight className="ml-1" size={14} />
            </Button>
          </div>
        </div>

        <div className="text-center mt-4">
          <button
            onClick={onSkip}
            className="text-white/50 hover:text-white/80 text-xs transition-colors min-h-[44px] px-4"
            aria-label="Skip tutorial entirely"
          >
            Skip tutorial
          </button>
        </div>
      </div>
    </div>
  );
});
