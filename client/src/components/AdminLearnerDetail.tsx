import { memo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, BookOpen } from "lucide-react";
import { type LearningProgress } from "@shared/schema";
import { quizQuestions } from "@/data/quizQuestions";

interface AdminLearnerDetailProps {
  learner: LearningProgress;
}

export default memo(function AdminLearnerDetail({ learner }: AdminLearnerDetailProps) {
  const quizAnswers: number[] = Array.isArray(learner.quizAnswers) ? learner.quizAnswers as number[] : [];
  const completedModules: number[] = Array.isArray(learner.completedModules) ? learner.completedModules as number[] : [];

  return (
    <div className="space-y-6 bg-white p-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-white border border-gray-200">
          <CardContent className="pt-4">
            <div className="text-2xl font-bold text-center text-gray-900 tabular-nums">
              {learner.quizScore ? Math.round((learner.quizScore / 20) * 100) : 0}%
            </div>
            <p className="text-sm text-center text-gray-600">Final Score</p>
          </CardContent>
        </Card>
        <Card className="bg-white border border-gray-200">
          <CardContent className="pt-4">
            <div className="text-2xl font-bold text-center text-gray-900 tabular-nums">
              {learner.attemptCount || 0}
            </div>
            <p className="text-sm text-center text-gray-600">Attempts</p>
          </CardContent>
        </Card>
        <Card className="bg-white border border-gray-200">
          <CardContent className="pt-4">
            <div className="text-2xl font-bold text-center capitalize text-gray-900">
              {learner.learnerRole}
            </div>
            <p className="text-sm text-center text-gray-600">Role</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white border border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg text-gray-900">Module Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
            {Array.from({ length: 8 }, (_, i) => {
              const moduleId = i + 1;
              const isCompleted = completedModules.includes(moduleId);
              return (
                <div key={moduleId} className="text-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                    isCompleted ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {isCompleted ? <CheckCircle size={16} /> : moduleId}
                  </div>
                  <p className="text-xs mt-1 text-gray-700">Module {moduleId}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {quizAnswers.length > 0 && (
        <Card className="bg-white border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg text-gray-900">Quiz Assessment Results</CardTitle>
            <CardDescription className="text-gray-600">
              Detailed breakdown of quiz performance with questions and answers
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {quizQuestions.map((question, index) => {
                const userAnswer = quizAnswers[index];
                const isCorrect = userAnswer === question.correct;
                
                return (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 bg-white">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-1">
                        {isCorrect ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-500" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-medium text-sm text-gray-900">Question {index + 1}</span>
                          <Badge variant={isCorrect ? "default" : "destructive"}>
                            {isCorrect ? "Correct" : "Incorrect"}
                          </Badge>
                        </div>
                        
                        <p className="text-sm mb-3 text-gray-800">{question.question}</p>
                        
                        <div className="grid gap-2">
                          {question.options.map((option, optionIndex) => {
                            const isUserAnswer = userAnswer === optionIndex;
                            const isCorrectAnswer = question.correct === optionIndex;
                            
                            return (
                              <div
                                key={optionIndex}
                                className={`p-2 rounded text-sm ${
                                  isCorrectAnswer
                                    ? 'bg-green-100 text-green-800 border border-green-300'
                                    : isUserAnswer
                                    ? 'bg-red-100 text-red-800 border border-red-300'
                                    : 'bg-gray-50 text-gray-700 border border-gray-200'
                                }`}
                              >
                                <div className="flex items-center gap-2">
                                  <span className="font-medium">{String.fromCharCode(65 + optionIndex)}.</span>
                                  <span>{option}</span>
                                  {isCorrectAnswer && <CheckCircle size={14} className="text-green-600" />}
                                  {isUserAnswer && !isCorrectAnswer && <XCircle size={14} className="text-red-600" />}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        
                        {!isCorrect && (
                          <div className="mt-3 p-3 bg-blue-50 rounded border border-blue-200">
                            <p className="text-sm text-blue-800">
                              <strong>Explanation:</strong> {question.explanation}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {quizAnswers.length === 0 && (
        <Card className="bg-white border border-gray-200">
          <CardContent className="pt-6">
            <div className="text-center text-gray-500">
              <BookOpen className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>This learner has not taken the assessment yet.</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
});
