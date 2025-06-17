import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { quizQuestions } from "@/data/quizQuestions";
import { useToast } from "@/hooks/use-toast";

interface LearningProgress {
  learnerName: string;
  learnerRole: 'clinician' | 'carer';
  completedModules: number[];
  quizAnswers: number[];
  currentQuestion: number;
  quizScore?: number;
  mandatoryAudioCompleted?: boolean;
}

export function useProgress() {
  const [learnerName, setLearnerNameState] = useState("");
  const [learnerRole, setLearnerRole] = useState<'clinician' | 'carer'>('clinician');
  const [completedModules, setCompletedModules] = useState<number[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [mandatoryAudioCompleted, setMandatoryAudioCompleted] = useState(false);
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Load progress from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('livaware-training-progress');
    if (saved) {
      try {
        const progress = JSON.parse(saved);
        setLearnerNameState(progress.learnerName || "");
        setLearnerRole(progress.learnerRole || 'clinician');
        setCompletedModules(progress.completedModules || []);
        setQuizAnswers(progress.quizAnswers || []);
        setCurrentQuestion(progress.currentQuestion || 0);
        setScore(progress.quizScore || 0);
        setMandatoryAudioCompleted(progress.mandatoryAudioCompleted || false);
      } catch (error) {
        console.error('Failed to load progress from localStorage:', error);
      }
    }
  }, []);

  // Save progress to local storage whenever state changes
  const saveToLocalStorage = (progress: LearningProgress) => {
    localStorage.setItem('livaware-training-progress', JSON.stringify(progress));
  };

  // Query to fetch progress from server
  const { data: serverProgress } = useQuery({
    queryKey: ['/api/progress', learnerName],
    enabled: !!learnerName,
    staleTime: Infinity,
  });

  // Mutation to save progress to server
  const progressMutation = useMutation({
    mutationFn: async (progress: LearningProgress) => {
      const response = await apiRequest('POST', '/api/progress', progress);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/progress'] });
    },
    onError: (error) => {
      console.error('Failed to save progress to server:', error);
      // Continue with local storage even if server fails
    }
  });

  const setLearnerName = (name: string, role: 'clinician' | 'carer') => {
    setLearnerNameState(name);
    setLearnerRole(role);
    const progress = {
      learnerName: name,
      learnerRole: role,
      completedModules,
      quizAnswers,
      currentQuestion,
      quizScore: score
    };
    saveToLocalStorage(progress);
    progressMutation.mutate(progress);
  };

  const completeModule = (moduleId: number) => {
    if (!completedModules.includes(moduleId)) {
      const newCompleted = [...completedModules, moduleId];
      setCompletedModules(newCompleted);
      
      const progress = {
        learnerName,
        learnerRole,
        completedModules: newCompleted,
        quizAnswers,
        currentQuestion,
        quizScore: score
      };
      saveToLocalStorage(progress);
      progressMutation.mutate(progress);
      
      toast({
        title: "Module Completed!",
        description: "Great job! You've successfully completed this module.",
      });
    }
  };

  const startQuiz = () => {
    setCurrentQuestion(0);
    setQuizAnswers([]);
    const progress = {
      learnerName,
      learnerRole,
      completedModules,
      quizAnswers: [],
      currentQuestion: 0,
      quizScore: score
    };
    saveToLocalStorage(progress);
  };

  const answerQuestion = (questionIndex: number, answer: number) => {
    const newAnswers = [...quizAnswers];
    newAnswers[questionIndex] = answer;
    setQuizAnswers(newAnswers);
    
    const progress = {
      learnerName,
      learnerRole,
      completedModules,
      quizAnswers: newAnswers,
      currentQuestion,
      quizScore: score,
      mandatoryAudioCompleted
    };
    saveToLocalStorage(progress);
  };

  const completeMandatoryAudio = () => {
    setMandatoryAudioCompleted(true);
    const progress = {
      learnerName,
      learnerRole,
      completedModules,
      quizAnswers,
      currentQuestion,
      quizScore: score,
      mandatoryAudioCompleted: true
    };
    saveToLocalStorage(progress);
    progressMutation.mutate(progress);
    
    toast({
      title: "Audio Complete!",
      description: "You can now proceed with the training modules.",
    });
  };

  const nextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      const newQuestion = currentQuestion + 1;
      setCurrentQuestion(newQuestion);
      
      const progress = {
        learnerName,
        learnerRole,
        completedModules,
        quizAnswers,
        currentQuestion: newQuestion,
        quizScore: score
      };
      saveToLocalStorage(progress);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      const newQuestion = currentQuestion - 1;
      setCurrentQuestion(newQuestion);
      
      const progress = {
        learnerName,
        learnerRole,
        completedModules,
        quizAnswers,
        currentQuestion: newQuestion,
        quizScore: score
      };
      saveToLocalStorage(progress);
    }
  };

  const finishQuiz = async (answers: number[]): Promise<number> => {
    let correctAnswers = 0;
    quizQuestions.forEach((question, index) => {
      if (answers[index] === question.correct) {
        correctAnswers++;
      }
    });
    
    const finalScore = Math.round((correctAnswers / quizQuestions.length) * 100);
    setScore(finalScore);
    setQuizAnswers(answers);
    
    // Increment attempt count when quiz is finished
    try {
      await fetch(`/api/admin/increment-attempt/${encodeURIComponent(learnerName)}`, {
        method: 'POST',
      });
    } catch (error) {
      console.error('Failed to increment attempt count:', error);
    }
    
    const progress = {
      learnerName,
      learnerRole,
      completedModules,
      quizAnswers: answers,
      currentQuestion,
      quizScore: finalScore
    };
    saveToLocalStorage(progress);
    progressMutation.mutate(progress);
    
    return finalScore;
  };

  const overallProgress = Math.round((completedModules.length / 8) * 100);

  return {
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
    overallProgress,
    isLoading: progressMutation.isPending
  };
}
