import { memo } from "react";
import { modules } from "@/data/modules";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Lock, Sparkles } from "lucide-react";
import { useLearner } from "@/contexts/LearnerContext";

interface ModulesGridProps {
  onOpenModule: (moduleId: number) => void;
  onStartQuiz: () => void;
}

export default memo(function ModulesGrid({ onOpenModule, onStartQuiz }: ModulesGridProps) {
  const { completedModules } = useLearner();
  const allModulesCompleted = completedModules.length === modules.length;

  return (
    <div>
      <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mb-6 sm:mb-8">
        {modules.map((module, index) => {
          const isCompleted = completedModules.includes(module.id);
          const isAvailable = index === 0 || completedModules.includes(modules[index - 1].id);
          const isNext = isAvailable && !isCompleted;
          
          return (
            <button
              key={module.id}
              type="button"
              disabled={!isAvailable}
              aria-label={`Module ${index + 1}: ${module.title}. Status: ${isCompleted ? 'completed' : isNext ? 'up next' : isAvailable ? 'available' : 'locked'}`}
              className={`group relative text-left bg-white/90 backdrop-blur-sm rounded-xl border transition-all duration-200 card-hover fade-in-up stagger-${Math.min(index + 1, 8)} ${
                isCompleted 
                  ? 'border-teal-200/80 hover:shadow-md' 
                  : isNext
                  ? 'border-teal-300 shadow-md shadow-teal-500/5 hover:shadow-lg hover:shadow-teal-500/10'
                  : !isAvailable 
                  ? 'opacity-50 cursor-not-allowed border-gray-100' 
                  : 'border-gray-100/80 hover:shadow-md'
              }`}
              onClick={() => isAvailable && onOpenModule(module.id)}
            >
              {isNext && (
                <div className="absolute -top-2 -right-2 w-5 h-5 bg-teal-500 rounded-full flex items-center justify-center shadow-sm shadow-teal-500/30 z-10 pulse-glow">
                  <ArrowRight size={10} className="text-white" />
                </div>
              )}
              {isCompleted && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-t-xl" />
              )}
              <div className="p-4 sm:p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
                    isCompleted ? 'bg-teal-50 text-teal-600' : 
                    isAvailable ? 'bg-gray-50 text-gray-600 group-hover:bg-teal-50 group-hover:text-teal-600' : 
                    'bg-gray-50 text-gray-300'
                  }`}>
                    {isCompleted ? <Check size={18} strokeWidth={2.5} /> : 
                     isAvailable ? <module.icon size={18} /> : <Lock size={16} />}
                  </div>
                  <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider font-sans tabular-nums">
                    {index + 1}/{modules.length}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-1.5 font-sans leading-snug" style={{ fontFamily: 'var(--font-body)' }}>{module.title}</h3>
                <p className="text-xs text-gray-500 mb-3 line-clamp-2 leading-relaxed">{module.subtitle}</p>
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-medium font-sans px-2 py-0.5 rounded-full ${
                    isCompleted ? 'bg-teal-50 text-teal-700' : 
                    isNext ? 'bg-amber-50 text-amber-700' :
                    isAvailable ? 'bg-gray-50 text-gray-500' : 
                    'bg-gray-50 text-gray-400'
                  }`}>
                    {isCompleted ? 'Complete' : isNext ? 'Up Next' : isAvailable ? 'Available' : 'Locked'}
                  </span>
                  {isAvailable && !isCompleted && (
                    <ArrowRight size={14} className="text-teal-500 opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:translate-x-0.5" />
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
      
      {allModulesCompleted && (
        <div className="bg-gradient-to-br from-teal-50/80 to-emerald-50/80 backdrop-blur-sm rounded-2xl border border-teal-100/80 p-6 sm:p-8 text-center scale-in relative overflow-hidden">
          <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none" />
          <div className="relative">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 shadow-lg shadow-amber-400/20 mb-4 float">
              <Sparkles className="text-white" size={24} />
            </div>
            <h2 className="text-xl sm:text-2xl text-gray-900 mb-2">Ready for Your Assessment</h2>
            <p className="text-sm sm:text-base text-gray-500 mb-6 max-w-md mx-auto leading-relaxed">
              You've completed all 8 modules. Take the final assessment to earn your certification.
            </p>
            <Button 
              onClick={onStartQuiz} 
              className="bg-teal-600 hover:bg-teal-700 shadow-md shadow-teal-600/20 h-11 px-8 rounded-lg font-medium btn-press"
            >
              Start Final Assessment
              <ArrowRight className="ml-2" size={16} />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
});
