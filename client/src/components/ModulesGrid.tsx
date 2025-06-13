import { modules } from "@/data/modules";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Lock } from "lucide-react";

interface ModulesGridProps {
  completedModules: number[];
  onOpenModule: (moduleId: number) => void;
  onStartQuiz: () => void;
}

export default function ModulesGrid({ completedModules, onOpenModule, onStartQuiz }: ModulesGridProps) {
  const allModulesCompleted = completedModules.length === modules.length;

  return (
    <div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
        {modules.map((module, index) => {
          const isCompleted = completedModules.includes(module.id);
          const isAvailable = index === 0 || completedModules.includes(modules[index - 1].id);
          
          return (
            <div
              key={module.id}
              className={`bg-white rounded-xl shadow-sm border border-gray-200 p-6 cursor-pointer transition-all duration-300 hover:shadow-md ${
                isCompleted ? 'ring-2 ring-green-500' : 
                !isAvailable ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              onClick={() => isAvailable && onOpenModule(module.id)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  isCompleted ? 'bg-green-500 text-white' : 
                  isAvailable ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-500'
                }`}>
                  {isCompleted ? <Check size={20} /> : 
                   isAvailable ? <module.icon size={20} /> : <Lock size={20} />}
                </div>
                <div className="text-sm text-gray-500">Module {module.id}</div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{module.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{module.subtitle}</p>
              <p className="text-sm text-gray-500 mb-4">{module.description}</p>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  isCompleted ? 'bg-green-100 text-green-800' : 
                  isAvailable ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-500'
                }`}>
                  {isCompleted ? 'Completed' : isAvailable ? 'Available' : 'Locked'}
                </span>
                {isAvailable && <ArrowRight className="text-blue-600" size={16} />}
              </div>
            </div>
          );
        })}
      </div>
      
      {allModulesCompleted && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready for Assessment</h3>
          <p className="text-gray-600 mb-6">
            Congratulations! You've completed all 10 modules. Take the final assessment to earn your certificate.
          </p>
          <Button onClick={onStartQuiz} className="bg-green-500 hover:bg-green-600">
            Start Final Assessment
          </Button>
        </div>
      )}
    </div>
  );
}
