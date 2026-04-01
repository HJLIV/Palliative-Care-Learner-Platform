import { memo } from "react";
import { modules } from "@/data/modules";
import { Check, ChevronRight } from "lucide-react";
import MandatoryAudioPlayer from "@/components/MandatoryAudioPlayer";

interface ProgressSectionProps {
  completedModules: number[];
  overallProgress: number;
  learnerRole: 'clinician' | 'carer';
}

export default memo(function ProgressSection({ completedModules, overallProgress, learnerRole }: ProgressSectionProps) {
  return (
    <div className="mb-6 sm:mb-8">
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-sm p-5 sm:p-6 border border-gray-100/80 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-teal-500 to-emerald-400" />

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-5">
          <div className="mb-3 sm:mb-0">
            <h3 className="text-xl sm:text-2xl text-gray-900 mb-1">Your Progress</h3>
            <p className="text-sm text-gray-500">Complete all 8 modules, then pass the final assessment</p>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl sm:text-4xl font-bold text-teal-600 font-sans tabular-nums">{overallProgress}</span>
            <span className="text-lg text-teal-600/60 font-sans">%</span>
          </div>
        </div>

        <div className="w-full bg-gray-100 rounded-full h-2.5 mb-6 overflow-hidden" role="progressbar" aria-valuenow={overallProgress} aria-valuemin={0} aria-valuemax={100} aria-label="Module completion progress">
          <div 
            className="h-full rounded-full transition-all duration-700 ease-out relative"
            style={{ 
              width: `${overallProgress}%`,
              background: 'linear-gradient(90deg, hsl(174, 62%, 38%) 0%, hsl(150, 50%, 45%) 100%)'
            }}
          >
            {overallProgress > 5 && (
              <div className="absolute inset-0 overflow-hidden rounded-full">
                <div className="absolute inset-0" style={{
                  background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)',
                  animation: 'shimmer 2.5s ease-in-out infinite',
                  backgroundSize: '200% 100%'
                }} />
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {modules.map((module, index) => {
            const isCompleted = completedModules.includes(module.id);
            const isNext = !isCompleted && (index === 0 || completedModules.includes(modules[index - 1].id));
            
            return (
              <div key={module.id} className="flex items-center flex-shrink-0">
                <div 
                  className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs font-medium font-sans transition-all duration-300 ${
                    isCompleted 
                      ? 'bg-teal-500 text-white shadow-sm shadow-teal-500/30' 
                      : isNext
                      ? 'bg-teal-100 text-teal-700 ring-2 ring-teal-300 ring-offset-1 pulse-glow'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                  aria-label={`Module ${index + 1}: ${isCompleted ? 'completed' : isNext ? 'current' : 'locked'}`}
                >
                  {isCompleted ? <Check size={14} strokeWidth={3} /> : index + 1}
                </div>
                {index < modules.length - 1 && (
                  <ChevronRight size={12} className={`mx-0.5 flex-shrink-0 ${
                    isCompleted ? 'text-teal-300' : 'text-gray-200'
                  }`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4">
        <MandatoryAudioPlayer 
          role={learnerRole}
          title="Nurse Supportive Care Guide"
          description={`Required listening for ${learnerRole === 'clinician' ? 'healthcare professionals' : 'care providers'}`}
        />
      </div>
    </div>
  );
})
