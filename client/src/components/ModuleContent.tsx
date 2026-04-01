import { memo } from "react";
import { modules } from "@/data/modules";
import { roleModules } from "@/data/roleSpecificModules";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Check, Stethoscope, Heart, BookOpen } from "lucide-react";
import { useLearner } from "@/contexts/LearnerContext";

interface ModuleContentProps {
  moduleId: number;
  onBack: () => void;
  onComplete: (moduleId: number) => void;
}

export default memo(function ModuleContent({ moduleId, onBack, onComplete }: ModuleContentProps) {
  const { learnerRole } = useLearner();
  const module = modules.find(m => m.id === moduleId);
  const roleModule = roleModules.find(m => m.id === moduleId);
  
  if (!module) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
        <p className="text-gray-500 mb-4">Module not found</p>
        <Button onClick={onBack} variant="outline" className="rounded-lg">Back to Modules</Button>
      </div>
    );
  }

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100/80 overflow-hidden max-w-4xl mx-auto relative">
      <div className="absolute top-0 left-0 right-0 h-1" style={{ background: 'var(--accent-gradient)' }} />
      <div className="px-5 sm:px-6 py-4 border-b border-gray-50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <Button 
          variant="ghost" 
          onClick={onBack} 
          className="text-gray-500 hover:text-gray-700 self-start -ml-2 min-h-[44px]"
          size="sm"
        >
          <ArrowLeft className="mr-1.5" size={16} />
          Modules
        </Button>
        <div className="flex items-center gap-3">
          <div className={`flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
            learnerRole === 'clinician' 
              ? 'bg-teal-50 text-teal-700' 
              : 'bg-rose-50 text-rose-600'
          }`}>
            {learnerRole === 'clinician' ? (
              <><Stethoscope size={11} className="mr-1" /> Clinical</>
            ) : (
              <><Heart size={11} className="mr-1" /> Care Provider</>
            )}
          </div>
          <span className="text-xs text-gray-400 font-medium">
            Module {moduleId} of 8
          </span>
        </div>
      </div>

      <div className="px-5 sm:px-8 lg:px-12 py-6 sm:py-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600">
            <BookOpen size={18} />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl text-gray-900">{module.title}</h2>
            <p className="text-xs text-gray-400">{module.subtitle}</p>
          </div>
        </div>

        <div 
          className="prose prose-sm sm:prose-base max-w-none prose-headings:font-serif prose-h2:text-teal-800 prose-h3:text-gray-800 prose-p:text-gray-600 prose-p:leading-relaxed prose-li:text-gray-600 prose-strong:text-gray-800"
          dangerouslySetInnerHTML={{ 
            __html: roleModule && (learnerRole === 'clinician' || learnerRole === 'carer') 
              ? (learnerRole === 'clinician' ? roleModule.clinicianContent : roleModule.carerContent)
              : module.content 
          }}
        />

        <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3 sm:justify-between">
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="text-gray-500 hover:text-gray-700 order-2 sm:order-1 min-h-[44px]"
          >
            <ArrowLeft className="mr-1.5" size={16} />
            Back to Modules
          </Button>
          <Button 
            onClick={() => onComplete(moduleId)} 
            className="bg-teal-600 hover:bg-teal-700 shadow-sm shadow-teal-600/20 rounded-lg px-6 order-1 sm:order-2 min-h-[44px]"
          >
            <Check className="mr-1.5" size={16} />
            Complete Module
          </Button>
        </div>
      </div>
    </div>
  );
});
