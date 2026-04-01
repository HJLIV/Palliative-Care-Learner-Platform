import { memo, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Trophy, Download, AlertCircle, CheckCircle2, RotateCcw, Sparkles } from "lucide-react";
import { quizQuestions } from "@/data/quizQuestions";
import { useLearner } from "@/contexts/LearnerContext";

interface QuizResultsProps {
  onGenerateCertificate: () => void;
  onRetakeAssessment: () => void;
}

export default memo(function QuizResults({ onGenerateCertificate, onRetakeAssessment }: QuizResultsProps) {
  const { score, learnerName, quizAnswers: answers } = useLearner();
  const passed = score >= 80;
  
  const wrongAnswers = useMemo(() => quizQuestions
    .map((question, index) => ({
      question,
      userAnswer: answers[index],
      correctAnswer: question.correct,
      isCorrect: answers[index] === question.correct,
      index
    }))
    .filter(item => !item.isCorrect), [answers]);

  return (
    <div className="space-y-5">
      <div className={`rounded-2xl shadow-sm border overflow-hidden relative ${
        passed ? 'bg-gradient-to-br from-teal-50/80 via-white to-emerald-50/80 backdrop-blur-sm border-teal-100/80' : 'bg-white/90 backdrop-blur-sm border-gray-100/80'
      }`}>
        {passed && <div className="absolute inset-0 dot-pattern opacity-20 pointer-events-none" />}
        <div className="p-6 sm:p-8 text-center relative">
          <div className={`inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-2xl mb-5 ${
            passed 
              ? 'bg-gradient-to-br from-amber-400 to-amber-500 shadow-lg shadow-amber-400/20 float' 
              : 'bg-gray-100'
          }`}>
            {passed ? <Sparkles className="text-white" size={28} /> : <Trophy className="text-gray-400" size={28} />}
          </div>
          
          <h2 className="text-2xl sm:text-3xl text-gray-900 mb-2">
            {passed ? 'Congratulations!' : 'Assessment Complete'}
          </h2>
          
          <div className="mb-4">
            <span className={`text-5xl sm:text-6xl font-bold font-sans ${
              passed ? 'text-teal-600' : 'text-amber-600'
            }`}>
              {score}
            </span>
            <span className={`text-2xl font-sans ${passed ? 'text-teal-400' : 'text-amber-400'}`}>%</span>
          </div>

          <p className={`text-sm sm:text-base max-w-md mx-auto mb-6 ${
            passed ? 'text-teal-700' : 'text-gray-500'
          }`}>
            {passed
              ? 'You have demonstrated competency in palliative care principles and earned your certification.'
              : 'You need 80% or higher to receive your certificate. Review the feedback below and try again.'}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {passed && (
              <Button 
                onClick={onGenerateCertificate} 
                className="bg-teal-600 hover:bg-teal-700 shadow-md shadow-teal-600/20 h-11 px-6 rounded-lg btn-press min-h-[44px]"
              >
                <Download className="mr-2" size={16} />
                Download Certificate
              </Button>
            )}
            {!passed && (
              <Button 
                onClick={onRetakeAssessment} 
                className="bg-amber-500 hover:bg-amber-600 shadow-md shadow-amber-500/20 h-11 px-6 rounded-lg btn-press min-h-[44px]"
              >
                <RotateCcw className="mr-2" size={16} />
                Retake Assessment
              </Button>
            )}
          </div>
        </div>
      </div>

      {wrongAnswers.length > 0 && (
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100/80 overflow-hidden">
          <div className="px-5 sm:px-6 py-4 border-b border-gray-50">
            <h3 className="text-lg text-gray-900 flex items-center gap-2 font-sans font-semibold">
              <AlertCircle size={18} className="text-amber-500" />
              Review Your Answers
              <span className="text-xs font-normal text-gray-400 ml-1">
                {wrongAnswers.length} incorrect of {quizQuestions.length}
              </span>
            </h3>
          </div>
          <div className="divide-y divide-gray-50">
            {wrongAnswers.map((item, idx) => (
              <div key={idx} className="p-5 sm:p-6">
                <div className="text-xs font-medium text-teal-600 mb-2">
                  Q{item.index + 1} &middot; {item.question.principle}
                </div>
                <h4 className="font-semibold text-gray-900 mb-3 text-sm font-sans">
                  {item.question.question}
                </h4>
                <div className="space-y-2">
                  {item.question.options.map((option, optionIdx) => {
                    const isCorrect = optionIdx === item.correctAnswer;
                    const isUserWrong = optionIdx === item.userAnswer && !isCorrect;
                    
                    if (!isCorrect && !isUserWrong) return null;
                    
                    return (
                      <div key={optionIdx} className={`p-3 rounded-lg text-sm flex items-start gap-2 ${
                        isCorrect 
                          ? 'bg-teal-50 border border-teal-100 text-teal-800' 
                          : 'bg-red-50 border border-red-100 text-red-700'
                      }`}>
                        {isCorrect 
                          ? <CheckCircle2 size={15} className="text-teal-500 mt-0.5 flex-shrink-0" />
                          : <AlertCircle size={15} className="text-red-400 mt-0.5 flex-shrink-0" />
                        }
                        <div>
                          <span>{option}</span>
                          <span className="block text-xs mt-0.5 opacity-70">
                            {isCorrect ? 'Correct answer' : 'Your answer'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {item.question.explanation && (
                  <div className="mt-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
                    <p className="text-xs text-gray-600 leading-relaxed">
                      <span className="font-semibold">Why: </span>{item.question.explanation}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
});
