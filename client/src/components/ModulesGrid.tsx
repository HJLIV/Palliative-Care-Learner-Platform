import { modules } from "@/data/modules";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Lock, Sparkles } from "lucide-react";

interface ModulesGridProps {
  completedModules: number[];
  onOpenModule: (moduleId: number) => void;
  onStartQuiz: () => void;
}

export default function ModulesGrid({ completedModules, onOpenModule, onStartQuiz }: ModulesGridProps) {
  const allModulesCompleted = completedModules.length === modules.length;

  return (
    <div>
      <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mb-6 sm:mb-8">
        {modules.map((module, index) => {
          const isCompleted = completedModules.includes(module.id);
          const isAvailable = index === 0 || completedModules.includes(modules[index - 1].id);
          const isNext = isAvailable && !isCompleted;
          
          return (
            <div
              key={module.id}
              className={`group relative bg-white rounded-xl border transition-all duration-200 cursor-pointer fade-in-up stagger-${Math.min(index + 1, 8)} ${
                isCompleted 
                  ? 'border-teal-200 hover:shadow-md' 
                  : isNext
                  ? 'border-teal-300 shadow-md shadow-teal-500/5 hover:shadow-lg hover:shadow-teal-500/10 hover:-translate-y-0.5'
                  : !isAvailable 
                  ? 'opacity-50 cursor-not-allowed border-gray-100' 
                  : 'border-gray-100 hover:shadow-md hover:-translate-y-0.5'
              }`}
              onClick={() => isAvailable && onOpenModule(module.id)}
            >
              {isNext && (
                <div className="absolute -top-2 -right-2 w-5 h-5 bg-teal-500 rounded-full flex items-center justify-center shadow-sm shadow-teal-500/30 z-10">
                  <ArrowRight size={10} className="text-white" />
                </div>
              )}
              <div className="p-4 sm:p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                    isCompleted ? 'bg-teal-50 text-teal-600' : 
                    isAvailable ? 'bg-gray-50 text-gray-600 group-hover:bg-teal-50 group-hover:text-teal-600' : 
                    'bg-gray-50 text-gray-300'
                  }`}>
                    {isCompleted ? <Check size={18} strokeWidth={2.5} /> : 
                     isAvailable ? <module.icon size={18} /> : <Lock size={16} />}
                  </div>
                  <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">
                    {index + 1}/{modules.length}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-1.5 font-sans leading-snug">{module.title}</h3>
                <p className="text-xs text-gray-500 mb-3 line-clamp-2 leading-relaxed">{module.subtitle}</p>
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                    isCompleted ? 'bg-teal-50 text-teal-700' : 
                    isNext ? 'bg-amber-50 text-amber-700' :
                    isAvailable ? 'bg-gray-50 text-gray-500' : 
                    'bg-gray-50 text-gray-400'
                  }`}>
                    {isCompleted ? 'Complete' : isNext ? 'Up Next' : isAvailable ? 'Available' : 'Locked'}
                  </span>
                  {isAvailable && !isCompleted && (
                    <ArrowRight size={14} className="text-teal-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {allModulesCompleted && (
        <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-2xl border border-teal-100 p-6 sm:p-8 text-center scale-in">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-500 shadow-lg shadow-amber-400/20 mb-4">
            <Sparkles className="text-white" size={24} />
          </div>
          <h3 className="text-xl sm:text-2xl text-gray-900 mb-2">Ready for Your Assessment</h3>
          <p className="text-sm sm:text-base text-gray-500 mb-6 max-w-md mx-auto">
            You've completed all 8 modules. Take the final assessment to earn your certification.
          </p>
          <Button 
            onClick={onStartQuiz} 
            className="bg-teal-600 hover:bg-teal-700 shadow-md shadow-teal-600/20 h-11 px-8 rounded-lg font-medium"
          >
            Start Final Assessment
            <ArrowRight className="ml-2" size={16} />
          </Button>
        </div>
      )}
    </div>
  );
}
