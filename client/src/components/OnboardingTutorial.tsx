import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ArrowLeft, X, CheckCircle, BookOpen, Trophy, FileText, Play } from "lucide-react";

interface OnboardingStep {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  targetElement?: string;
  position: "center" | "top" | "bottom" | "left" | "right";
  highlight?: boolean;
}

interface OnboardingTutorialProps {
  isVisible: boolean;
  onComplete: () => void;
  onSkip: () => void;
}

const tutorialSteps: OnboardingStep[] = [
  {
    id: 1,
    title: "Welcome to World Class Care Training",
    description: "This interactive tutorial will guide you through our comprehensive healthcare training platform. You'll learn about the 10 core principles that define excellence in patient care.",
    icon: <Play className="w-6 h-6" />,
    position: "center"
  },
  {
    id: 2,
    title: "Learning Modules",
    description: "Complete 10 interactive modules covering essential healthcare principles. Each module includes detailed content, examples, and practical applications to ensure deep understanding.",
    icon: <BookOpen className="w-6 h-6" />,
    position: "center",
    highlight: true
  },
  {
    id: 3,
    title: "Progress Tracking",
    description: "Monitor your learning journey with our progress tracking system. See which modules you've completed and track your overall advancement through the training program.",
    icon: <CheckCircle className="w-6 h-6" />,
    position: "center"
  },
  {
    id: 4,
    title: "Assessment Quiz",
    description: "After completing all modules, take our comprehensive 15-question assessment. You need 90% (13/15 correct) to pass and earn your certification.",
    icon: <Trophy className="w-6 h-6" />,
    position: "center",
    highlight: true
  },
  {
    id: 5,
    title: "Certification",
    description: "Upon successfully passing the assessment, generate and download your official World Class Care certificate. This validates your completion of the training program.",
    icon: <FileText className="w-6 h-6" />,
    position: "center"
  }
];

export default function OnboardingTutorial({ isVisible, onComplete, onSkip }: OnboardingTutorialProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  if (!isVisible) return null;

  const currentStepData = tutorialSteps[currentStep];
  const isLastStep = currentStep === tutorialSteps.length - 1;
  const isFirstStep = currentStep === 0;

  const handleNext = () => {
    if (isLastStep) {
      onComplete();
    } else {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentStep(prev => prev + 1);
        setIsAnimating(false);
      }, 150);
    }
  };

  const handlePrevious = () => {
    if (!isFirstStep) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentStep(prev => prev - 1);
        setIsAnimating(false);
      }, 150);
    }
  };

  const handleSkip = () => {
    onSkip();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="relative max-w-2xl w-full">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-white text-sm font-medium">Tutorial Progress</span>
            <span className="text-white text-sm">{currentStep + 1} of {tutorialSteps.length}</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${((currentStep + 1) / tutorialSteps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Tutorial Card */}
        <Card className={`transform transition-all duration-150 ${isAnimating ? 'scale-95 opacity-75' : 'scale-100 opacity-100'}`}>
          <CardHeader className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSkip}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
            >
              <X className="w-4 h-4" />
            </Button>
            
            <div className="flex items-center gap-3 mb-2">
              <div className={`p-3 rounded-full ${currentStepData.highlight ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`}>
                {currentStepData.icon}
              </div>
              <div>
                <CardTitle className="text-xl">{currentStepData.title}</CardTitle>
                <Badge variant="outline" className="mt-1">
                  Step {currentStep + 1}
                </Badge>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <CardDescription className="text-base leading-relaxed">
              {currentStepData.description}
            </CardDescription>

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center pt-4">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={isFirstStep}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous
              </Button>

              <div className="flex gap-2">
                {tutorialSteps.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-all duration-200 ${
                      index === currentStep ? 'bg-blue-500' : 
                      index < currentStep ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>

              <Button
                onClick={handleNext}
                className="flex items-center gap-2"
              >
                {isLastStep ? 'Get Started' : 'Next'}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>

            {/* Skip Option */}
            <div className="text-center pt-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSkip}
                className="text-gray-500 hover:text-gray-700"
              >
                Skip Tutorial
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}