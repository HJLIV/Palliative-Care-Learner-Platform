import { createContext, useContext, useCallback, useMemo, type ReactNode } from "react";
import { useProgress } from "@/hooks/useProgress";

interface LearnerContextValue {
  learnerName: string;
  learnerRole: 'clinician' | 'carer';
  setLearnerName: (name: string, role: 'clinician' | 'carer') => void;
  completedModules: number[];
  quizAnswers: number[];
  currentQuestion: number;
  score: number;
  mandatoryAudioCompleted: boolean;
  completeModule: (moduleId: number) => void;
  startQuiz: () => void;
  answerQuestion: (questionIndex: number, answer: number) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  finishQuiz: (answers: number[]) => Promise<number>;
  completeMandatoryAudio: () => void;
  overallProgress: number;
  isLoading: boolean;
}

const LearnerContext = createContext<LearnerContextValue | null>(null);

export function LearnerProvider({ children }: { children: ReactNode }) {
  const progress = useProgress();

  const value = useMemo(() => progress, [
    progress.learnerName,
    progress.learnerRole,
    progress.completedModules,
    progress.quizAnswers,
    progress.currentQuestion,
    progress.score,
    progress.mandatoryAudioCompleted,
    progress.overallProgress,
    progress.isLoading,
  ]);

  return (
    <LearnerContext.Provider value={value}>
      {children}
    </LearnerContext.Provider>
  );
}

export function useLearner() {
  const context = useContext(LearnerContext);
  if (!context) {
    throw new Error("useLearner must be used within a LearnerProvider");
  }
  return context;
}
