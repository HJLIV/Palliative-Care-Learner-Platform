import { modules } from "@/data/modules";
import { roleModules } from "@/data/roleSpecificModules";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Check, Stethoscope, Heart } from "lucide-react";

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
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
        <p className="text-gray-600">Module not found</p>
        <Button onClick={onBack} className="mt-4">Back to Modules</Button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={onBack} className="text-blue-600 hover:text-blue-700">
            <ArrowLeft className="mr-2" size={16} />
            Back to Modules
          </Button>
          <div className="text-sm text-gray-500">
            Module {moduleId} of 10
          </div>
        </div>
      </div>
      <div className="p-8">
        <div 
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: module.content }}
        />
        <div className="mt-8 pt-6 border-t border-gray-200 flex justify-between">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="mr-2" size={16} />
            Back to Modules
          </Button>
          <Button onClick={() => onComplete(moduleId)} className="bg-green-500 hover:bg-green-600">
            <Check className="mr-2" size={16} />
            Complete Module
          </Button>
        </div>
      </div>
    </div>
  );
}
