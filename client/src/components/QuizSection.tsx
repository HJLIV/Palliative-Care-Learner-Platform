import { useState } from "react";
import { quizQuestions } from "@/data/quizQuestions";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface QuizSectionProps {
  currentQuestion: number;
  answers: number[];
  onAnswer: (questionIndex: number, answer: number) => void;
  onNext: () => void;
  onPrevious: () => void;
  onFinish: (answers: number[]) => void;
}

export default function QuizSection({ 
  currentQuestion, 
  answers, 
  onAnswer, 
  onNext, 
  onPrevious, 
  onFinish 
}: QuizSectionProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string>(
    answers[currentQuestion]?.toString() || ""
  );
  const question = quizQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
  const isLastQuestion = currentQuestion === quizQuestions.length - 1;

  const handleNext = () => {
    if (!selectedAnswer) {
      alert('Please select an answer before continuing.');
      return;
    }
    
    onAnswer(currentQuestion, parseInt(selectedAnswer));
    
    if (isLastQuestion) {
      const finalAnswers = [...answers];
      finalAnswers[currentQuestion] = parseInt(selectedAnswer);
      onFinish(finalAnswers);
    } else {
      onNext();
      // Set selected answer for next question if it exists
      const nextAnswer = answers[currentQuestion + 1];
      setSelectedAnswer(nextAnswer?.toString() || "");
    }
  };

  const handlePrevious = () => {
    onPrevious();
    // Set selected answer for previous question
    const prevAnswer = answers[currentQuestion - 1];
    setSelectedAnswer(prevAnswer?.toString() || "");
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Final Assessment</h2>
          <div className="text-sm text-gray-500">
            Question {currentQuestion + 1} of {quizQuestions.length}
          </div>
        </div>
      </div>
      <div className="p-8">
        <div className="mb-6">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        <div>
          <div className="mb-8">
            <div className="text-sm text-blue-600 font-medium mb-3">
              Related to: {question.principle}
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              {question.question}
            </h3>
            <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <div key={index} className="flex items-start space-x-3 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-600 transition-colors">
                    <RadioGroupItem value={index.toString()} id={`option-${index}`} className="mt-1" />
                    <Label htmlFor={`option-${index}`} className="text-gray-700 cursor-pointer flex-1">
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>
          <div className="flex justify-between">
            <Button 
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
            >
              <ArrowLeft className="mr-2" size={16} />
              Previous
            </Button>
            <Button onClick={handleNext} className="bg-blue-600 hover:bg-blue-700">
              {isLastQuestion ? 'Finish Quiz' : 'Next'}
              <ArrowRight className="ml-2" size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
