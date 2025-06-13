import { modules } from "@/data/modules";
import { Check } from "lucide-react";

interface ProgressSectionProps {
  completedModules: number[];
  overallProgress: number;
}

export default function ProgressSection({ completedModules, overallProgress }: ProgressSectionProps) {
  return (
    <div className="mb-8">
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Your Learning Progress</h3>
            <p className="text-gray-600">Complete all 8 modules and pass the final assessment</p>
          </div>
          <div className="mt-4 lg:mt-0 text-right">
            <div className="text-3xl font-bold text-blue-600">{overallProgress}%</div>
            <div className="text-sm text-gray-500">Complete</div>
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
          <div 
            className="bg-gradient-to-r from-blue-600 to-green-500 h-3 rounded-full transition-all duration-500" 
            style={{ width: `${overallProgress}%` }}
          />
        </div>
        <div className="grid grid-cols-4 lg:grid-cols-8 gap-2">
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
                <div className={`w-8 h-8 rounded-full mx-auto mb-1 flex items-center justify-center text-xs font-medium transition-all duration-300 ${
                  isCompleted ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {isCompleted ? <Check size={14} /> : index + 1}
                </div>
                <div className="text-xs text-gray-600 font-medium">
                  {shortTitle}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
