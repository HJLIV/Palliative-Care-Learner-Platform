import { Button } from "@/components/ui/button";
import { Trophy, Download } from "lucide-react";

interface QuizResultsProps {
  score: number;
  learnerName: string;
  onGenerateCertificate: () => void;
}

export default function QuizResults({ score, learnerName, onGenerateCertificate }: QuizResultsProps) {
  const getResultMessage = (score: number) => {
    if (score >= 80) {
      return {
        message: 'Excellent work! You have demonstrated mastery of the core principles.',
        color: 'text-green-600'
      };
    } else if (score >= 70) {
      return {
        message: 'Good job! You have a solid understanding of the principles.',
        color: 'text-blue-600'
      };
    } else {
      return {
        message: 'You may want to review the modules before receiving your certificate.',
        color: 'text-amber-600'
      };
    }
  };

  const result = getResultMessage(score);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
      <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
        <Trophy className="text-white" size={32} />
      </div>
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Assessment Complete!</h2>
      <div className="mb-6">
        <div className="text-4xl font-bold text-green-500 mb-2">{score}%</div>
        <p className={result.color}>{result.message}</p>
      </div>
      <div className="bg-green-50 rounded-lg p-6 mb-8">
        <p className="text-green-800 font-medium">
          Congratulations! You have successfully completed the World Class Care training program.
        </p>
      </div>
      <Button onClick={onGenerateCertificate} className="bg-blue-600 hover:bg-blue-700">
        <Download className="mr-2" size={16} />
        Download Certificate
      </Button>
    </div>
  );
}
