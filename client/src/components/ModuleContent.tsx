import { modules } from "@/data/modules";
import { roleModules } from "@/data/roleSpecificModules";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Check, Stethoscope, Heart } from "lucide-react";
import AudioPlayer from "@/components/AudioPlayer";
import MandatoryAudioPlayer from "@/components/MandatoryAudioPlayer";

interface ModuleContentProps {
  moduleId: number;
  learnerRole: 'clinician' | 'carer';
  onBack: () => void;
  onComplete: (moduleId: number) => void;
}

export default function ModuleContent({ moduleId, learnerRole, onBack, onComplete }: ModuleContentProps) {
  const module = modules.find(m => m.id === moduleId);
  const roleModule = roleModules.find(m => m.id === moduleId);
  
  if (!module) {
    return (
      <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 lg:p-8 text-center">
        <p className="text-gray-600">Module not found</p>
        <Button onClick={onBack} className="mt-4">Back to Modules</Button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-gray-200">
      <div className="p-4 sm:p-6 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <Button variant="ghost" onClick={onBack} className="text-blue-600 hover:text-blue-700 self-start">
            <ArrowLeft className="mr-2" size={16} />
            Back to Modules
          </Button>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <div className={`flex items-center px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${
              learnerRole === 'clinician' 
                ? 'bg-blue-100 text-blue-800' 
                : 'bg-pink-100 text-pink-800'
            }`}>
              {learnerRole === 'clinician' ? (
                <>
                  <Stethoscope size={12} className="mr-1" />
                  <span className="hidden sm:inline">Healthcare Professional</span>
                  <span className="sm:hidden">Clinician</span>
                </>
              ) : (
                <>
                  <Heart size={12} className="mr-1" />
                  <span className="hidden sm:inline">Care Provider</span>
                  <span className="sm:hidden">Carer</span>
                </>
              )}
            </div>
            <div className="text-xs sm:text-sm text-gray-500">
              Module {moduleId} of 8
            </div>
          </div>
        </div>
      </div>
      <div className="p-4 sm:p-6 lg:p-8">
        <div 
          className="prose prose-sm sm:prose-base lg:prose-lg max-w-none"
          dangerouslySetInnerHTML={{ 
            __html: roleModule && (learnerRole === 'clinician' || learnerRole === 'carer') 
              ? (learnerRole === 'clinician' ? roleModule.clinicianContent : roleModule.carerContent)
              : module.content 
          }}
        />

        {/* Audio Players Section */}
        <div className="mt-6 mb-6 space-y-4">
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Supporting Audio Content</h3>
            
            <MandatoryAudioPlayer 
              role={learnerRole}
              title="Nurse Supportive Care Guide"
              description={`Required audio for ${learnerRole === 'clinician' ? 'healthcare professionals' : 'care providers'} - Module ${moduleId}`}
            />
            
            <AudioPlayer 
              title="Compassionate Nursing: Guiding Palliative and End-of-Life Care"
              description="Optional audio guide to enhance your learning experience"
            />
          </div>
        </div>
        <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200 flex flex-col sm:flex-row gap-3 sm:gap-0 sm:justify-between">
          <Button variant="outline" onClick={onBack} className="order-2 sm:order-1">
            <ArrowLeft className="mr-2" size={16} />
            Back to Modules
          </Button>
          <Button onClick={() => onComplete(moduleId)} className="bg-green-500 hover:bg-green-600 order-1 sm:order-2">
            <Check className="mr-2" size={16} />
            Complete Module
          </Button>
        </div>
      </div>
    </div>
  );
}
