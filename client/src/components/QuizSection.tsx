import { useState, memo } from "react";
import { quizQuestions } from "@/data/quizQuestions";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, ClipboardCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLearner } from "@/contexts/LearnerContext";

interface QuizSectionProps {
  onFinish: (answers: number[]) => void;
}

export default memo(function QuizSection({ onFinish }: QuizSectionProps) {
  const { currentQuestion, quizAnswers: answers, answerQuestion, nextQuestion, previousQuestion } = useLearner();
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(
    answers[currentQuestion] ?? null
  );
  const question = quizQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
  const isLastQuestion = currentQuestion === quizQuestions.length - 1;
  const { toast } = useToast();

  const handleNext = () => {
    if (selectedAnswer === null) {
      toast({
        title: "Please select an answer",
        description: "Choose one of the options before continuing.",
        variant: "destructive",
      });
      return;
    }
    
    answerQuestion(currentQuestion, selectedAnswer);
    
    if (isLastQuestion) {
      const finalAnswers = [...answers];
      finalAnswers[currentQuestion] = selectedAnswer;
      onFinish(finalAnswers);
    } else {
      nextQuestion();
      const nextAnswer = answers[currentQuestion + 1];
      setSelectedAnswer(nextAnswer ?? null);
    }
  };

  const handlePrevious = () => {
    previousQuestion();
    const prevAnswer = answers[currentQuestion - 1];
    setSelectedAnswer(prevAnswer ?? null);
  };

  const answeredCount = answers.filter(a => a !== undefined && a !== null).length + (selectedAnswer !== null && answers[currentQuestion] === undefined ? 1 : 0);

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100/80 overflow-hidden relative">
      <div className="absolute top-0 left-0 right-0 h-1" style={{ background: 'var(--accent-gradient)' }} />
      <div className="px-5 sm:px-6 pt-5 sm:pt-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <ClipboardCheck size={18} className="text-teal-600" />
            <h2 className="text-lg sm:text-xl text-gray-900">Final Assessment</h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400">
              {answeredCount}/{quizQuestions.length} answered
            </span>
            <span className="text-sm font-medium text-gray-600 bg-gray-50 px-2.5 py-0.5 rounded-full font-sans tabular-nums">
              {currentQuestion + 1}/{quizQuestions.length}
            </span>
          </div>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} aria-label="Quiz progress">
          <div 
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{ 
              width: `${progress}%`,
              background: 'var(--progress-gradient)'
            }}
          />
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-5 sm:pb-6">
        <div className="mb-6">
          <div className="inline-block text-xs font-medium text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full mb-3">
            {question.principle}
          </div>
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 leading-relaxed font-sans">
            {question.question}
          </h3>
        </div>

        <div className="space-y-2.5" role="radiogroup" aria-label="Answer options">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            return (
              <button
                key={index}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelectedAnswer(index)}
                className={`w-full text-left p-3.5 sm:p-4 rounded-xl border-2 transition-all duration-150 btn-press min-h-[44px] ${
                  isSelected
                    ? 'border-teal-500 bg-teal-50/50 shadow-sm shadow-teal-500/10'
                    : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50/50'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                    isSelected
                      ? 'border-teal-500 bg-teal-500'
                      : 'border-gray-300'
                  }`}>
                    {isSelected && (
                      <div className="w-2 h-2 rounded-full bg-white" />
                    )}
                  </div>
                  <span className={`text-sm leading-relaxed ${
                    isSelected ? 'text-gray-900 font-medium' : 'text-gray-600'
                  }`}>
                    {option}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex justify-between mt-6 pt-4 border-t border-gray-50">
          <Button 
            variant="ghost"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="text-gray-500 hover:text-gray-700 min-h-[44px]"
          >
            <ArrowLeft className="mr-1.5" size={16} />
            Back
          </Button>
          <Button 
            onClick={handleNext} 
            className="bg-teal-600 hover:bg-teal-700 shadow-sm shadow-teal-600/20 px-6 rounded-lg btn-press min-h-[44px]"
          >
            {isLastQuestion ? 'Submit Assessment' : 'Next'}
            <ArrowRight className="ml-1.5" size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
});
