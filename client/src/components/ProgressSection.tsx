import { modules } from "@/data/modules";
import { Check } from "lucide-react";
import AudioPlayer from "@/components/AudioPlayer";
import MandatoryAudioPlayer from "@/components/MandatoryAudioPlayer";

interface ProgressSectionProps {
  completedModules: number[];
  overallProgress: number;
  learnerRole: 'clinician' | 'carer';
}

export default function ProgressSection({ completedModules, overallProgress, learnerRole }: ProgressSectionProps) {
  return (
    <div className="mb-4 sm:mb-6 lg:mb-8">
      <div className="bg-white rounded-lg sm:rounded-xl shadow-sm p-4 sm:p-6 border border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6">
          <div className="mb-3 sm:mb-0">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1 sm:mb-2">Your Learning Progress</h3>
            <p className="text-sm sm:text-base text-gray-600">Complete all 8 modules and pass the final assessment</p>
          </div>
          <div className="text-left sm:text-right">
            <div className="text-2xl sm:text-3xl font-bold text-blue-600">{overallProgress}%</div>
            <div className="text-xs sm:text-sm text-gray-500">Complete</div>
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3 mb-4 sm:mb-6">
          <div 
            className="bg-gradient-to-r from-blue-600 to-green-500 h-2 sm:h-3 rounded-full transition-all duration-500" 
            style={{ width: `${overallProgress}%` }}
          />
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1 sm:gap-2">
          {modules.map((module, index) => {
            const isCompleted = completedModules.includes(module.id);
            const shortTitle = module.title === "End of Life Care Fundamentals" ? "Fundamentals" :
                              module.title === "Pain Assessment and Management" ? "Pain" :
                              module.title === "Advance Care Planning" ? "Planning" :
                              module.title === "Symptom Management" ? "Symptoms" :
                              module.title === "Communication Skills" ? "Communication" :
                              module.title === "Care of the Dying" ? "Dying" :
                              module.title === "Ethical and Legal Considerations" ? "Ethics" :
                              module.title === "Bereavement and Support" ? "Bereavement" :
                              module.title.split(' ')[0];
            
            return (
              <div key={module.id} className="text-center">
                <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full mx-auto mb-1 flex items-center justify-center text-xs font-medium transition-all duration-300 ${
                  isCompleted ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {isCompleted ? <Check size={12} /> : index + 1}
                </div>
                <div className="text-xs text-gray-600 font-medium truncate">
                  {shortTitle}
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Audio Content Section */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Training Audio Content</h4>
          <div className="space-y-4">
            <MandatoryAudioPlayer 
              role={learnerRole}
              title="Nurse Supportive Care Guide"
              description={`Required listening for ${learnerRole === 'clinician' ? 'healthcare professionals' : 'care providers'}`}
            />
            
            <AudioPlayer 
              title="Compassionate Nursing: Guiding Palliative and End-of-Life Care"
              description="Optional audio guide to enhance your learning experience"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
