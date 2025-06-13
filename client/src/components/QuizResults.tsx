import { Button } from "@/components/ui/button";
import { Trophy, Download, AlertCircle, CheckCircle2 } from "lucide-react";
import { quizQuestions } from "@/data/quizQuestions";

interface QuizResultsProps {
  score: number;
  learnerName: string;
  onGenerateCertificate: () => void;
  answers: number[];
  onRetakeAssessment: () => void;
}

export default function QuizResults({ score, learnerName, onGenerateCertificate, answers, onRetakeAssessment }: QuizResultsProps) {
  const getResultMessage = (score: number) => {
    if (score >= 80) {
      return {
        message: 'Excellent work! You have demonstrated competency in palliative care principles.',
        color: 'text-green-600',
        passed: true
      };
    } else {
      return {
        message: 'You need to score 80% or higher to receive your certificate. Please review the modules and retake the assessment.',
        color: 'text-amber-600',
        passed: false
      };
    }
  };

  const result = getResultMessage(score);
  
  // Get wrong answers for review
  const wrongAnswers = quizQuestions
    .map((question, index) => ({
      question,
      userAnswer: answers[index],
      correctAnswer: question.correct,
      isCorrect: answers[index] === question.correct,
      index
    }))
    .filter(item => !item.isCorrect);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
        <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${
          result.passed ? 'bg-green-500' : 'bg-amber-500'
        }`}>
          <Trophy className="text-white" size={32} />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Assessment Complete!</h2>
        <div className="mb-6">
          <div className={`text-4xl font-bold mb-2 ${result.passed ? 'text-green-500' : 'text-amber-500'}`}>
            {score}%
          </div>
          <p className={result.color}>{result.message}</p>
        </div>
        
        {result.passed ? (
          <div className="bg-green-50 rounded-lg p-6 mb-8">
            <p className="text-green-800 font-medium">
              Congratulations! You have successfully completed the World Class Care training program.
            </p>
          </div>
        ) : (
          <div className="bg-amber-50 rounded-lg p-6 mb-8">
            <p className="text-amber-800 font-medium">
              Review the incorrect answers below and study the related modules before retaking the assessment.
            </p>
          </div>
        )}
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {result.passed && (
            <Button onClick={onGenerateCertificate} className="bg-blue-600 hover:bg-blue-700">
              <Download className="mr-2" size={16} />
              Download Certificate
            </Button>
          )}
          {!result.passed && (
            <Button onClick={onRetakeAssessment} className="bg-amber-600 hover:bg-amber-700">
              Retake Assessment
            </Button>
          )}
        </div>
      </div>

      {wrongAnswers.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <AlertCircle className="text-amber-500 mr-2" size={20} />
            Review Incorrect Answers ({wrongAnswers.length} of {quizQuestions.length})
          </h3>
          <div className="space-y-6">
            {wrongAnswers.map((item, idx) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-6">
                <div className="text-sm text-blue-600 font-medium mb-2">
                  Question {item.index + 1} - {item.question.principle}
                </div>
                <h4 className="font-semibold text-gray-900 mb-4">
                  {item.question.question}
                </h4>
                <div className="space-y-3">
                  {item.question.options.map((option, optionIdx) => (
                    <div key={optionIdx} className={`p-3 rounded-lg border-2 ${
                      optionIdx === item.correctAnswer 
                        ? 'border-green-500 bg-green-50' 
                        : optionIdx === item.userAnswer 
                        ? 'border-red-500 bg-red-50' 
                        : 'border-gray-200 bg-gray-50'
                    }`}>
                      <div className="flex items-start space-x-3">
                        {optionIdx === item.correctAnswer && (
                          <CheckCircle2 className="text-green-600 mt-0.5" size={16} />
                        )}
                        {optionIdx === item.userAnswer && optionIdx !== item.correctAnswer && (
                          <AlertCircle className="text-red-600 mt-0.5" size={16} />
                        )}
                        <div className="flex-1">
                          <p className={`text-sm ${
                            optionIdx === item.correctAnswer 
                              ? 'text-green-800 font-medium' 
                              : optionIdx === item.userAnswer 
                              ? 'text-red-800' 
                              : 'text-gray-600'
                          }`}>
                            {option}
                          </p>
                          {optionIdx === item.correctAnswer && (
                            <p className="text-xs text-green-700 mt-1">✓ Correct Answer</p>
                          )}
                          {optionIdx === item.userAnswer && optionIdx !== item.correctAnswer && (
                            <p className="text-xs text-red-700 mt-1">✗ Your Answer</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h5 className="font-semibold text-blue-800 mb-2">Explanation:</h5>
                  <p className="text-blue-700 text-sm">{item.question.explanation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
