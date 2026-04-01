import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GraduationCap, ArrowRight, Stethoscope, Heart, BookOpen, Award, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import livawareLogo from "@assets/Livaware-new-logotype-1_1775083908581.png";
import AudioPlayer from "@/components/AudioPlayer";

interface WelcomeSectionProps {
  onStartLearning: (name: string, role: 'clinician' | 'carer') => void;
}

export default function WelcomeSection({ onStartLearning }: WelcomeSectionProps) {
  const [name, setName] = useState("");
  const [selectedRole, setSelectedRole] = useState<'clinician' | 'carer' | null>(null);
  const { toast } = useToast();

  const handleStart = () => {
    if (!name.trim()) {
      toast({
        title: "Name required",
        description: "Please enter your full name to begin the training.",
        variant: "destructive",
      });
      return;
    }
    if (!selectedRole) {
      toast({
        title: "Role required",
        description: "Please select your role before continuing.",
        variant: "destructive",
      });
      return;
    }
    onStartLearning(name.trim(), selectedRole);
  };

  return (
    <div className="fade-in max-w-4xl mx-auto relative">
      <div className="absolute -top-20 -left-40 w-80 h-80 bg-teal-200/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-10 -right-32 w-64 h-64 bg-amber-200/10 rounded-full blur-3xl pointer-events-none" />

      <div className="text-center mb-8 sm:mb-10 relative">
        <img src={livawareLogo} alt="Livaware" className="h-8 sm:h-10 mx-auto mb-6 opacity-90" />
        <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-teal-500 to-teal-700 shadow-lg shadow-teal-500/20 mb-5 pulse-glow">
          <GraduationCap className="text-white" size={28} />
        </div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl text-gray-900 mb-3">
          Palliative Care Training
        </h1>
        <p className="text-sm sm:text-base lg:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
          Comprehensive, evidence-based training in palliative and end of life care.
          Master pain management, symptom control, advance care planning, and compassionate care delivery.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-lg mx-auto mb-8">
        {[
          { icon: BookOpen, label: "Modules", value: "8", color: "teal", delay: "stagger-1" },
          { icon: Award, label: "Pass Mark", value: "80%", color: "amber", delay: "stagger-2" },
          { icon: Clock, label: "Certified", value: "CPD", color: "blue", delay: "stagger-3" },
        ].map(({ icon: Icon, label, value, color, delay }) => (
          <div
            key={label}
            className={`text-center p-3 sm:p-4 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-100/80 shadow-sm fade-in-up ${delay} card-hover`}
          >
            <Icon size={18} className={`mx-auto mb-2 text-${color === 'teal' ? 'teal-600' : color === 'amber' ? 'amber-500' : 'blue-500'}`} />
            <div className="text-lg sm:text-xl font-bold text-gray-900 font-sans">{value}</div>
            <div className="text-xs text-gray-500">{label}</div>
          </div>
        ))}
      </div>

      <AudioPlayer 
        title="Compassionate Nursing: Guiding Palliative and End-of-Life Care"
        description="Optional audio guide to enhance your learning experience"
      />

      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100/80 p-5 sm:p-8 mt-6 fade-in-up stagger-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1" style={{ background: 'var(--accent-gradient)' }} />

        <h2 className="text-lg sm:text-xl text-gray-900 mb-1 text-center font-sans font-semibold">Choose Your Learning Path</h2>
        <p className="text-sm text-gray-500 mb-5 text-center">Select the track that best matches your role</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
          <button
            type="button"
            aria-pressed={selectedRole === 'clinician'}
            className={`relative text-left rounded-xl p-4 sm:p-5 transition-all duration-200 border-2 btn-press ${
              selectedRole === 'clinician' 
                ? 'border-teal-500 bg-teal-50/60 shadow-md shadow-teal-500/10' 
                : 'border-gray-150 hover:border-teal-300 hover:bg-teal-50/30 bg-white'
            }`}
            onClick={() => setSelectedRole('clinician')}
          >
            {selectedRole === 'clinician' && (
              <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-teal-500 flex items-center justify-center scale-in">
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-200 ${
                selectedRole === 'clinician' ? 'bg-teal-500 text-white' : 'bg-teal-100 text-teal-600'
              }`}>
                <Stethoscope size={18} />
              </div>
              <h4 className="font-semibold text-gray-900 text-sm sm:text-base font-sans">Healthcare Professional</h4>
            </div>
            <p className="text-xs sm:text-sm text-gray-500 ml-13 leading-relaxed">
              Doctors, nurses, and clinical staff seeking advanced palliative care knowledge
            </p>
          </button>
          
          <button
            type="button"
            aria-pressed={selectedRole === 'carer'}
            className={`relative text-left rounded-xl p-4 sm:p-5 transition-all duration-200 border-2 btn-press ${
              selectedRole === 'carer' 
                ? 'border-rose-400 bg-rose-50/60 shadow-md shadow-rose-400/10' 
                : 'border-gray-150 hover:border-rose-300 hover:bg-rose-50/30 bg-white'
            }`}
            onClick={() => setSelectedRole('carer')}
          >
            {selectedRole === 'carer' && (
              <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-rose-400 flex items-center justify-center scale-in">
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-200 ${
                selectedRole === 'carer' ? 'bg-rose-400 text-white' : 'bg-rose-100 text-rose-500'
              }`}>
                <Heart size={18} />
              </div>
              <h4 className="font-semibold text-gray-900 text-sm sm:text-base font-sans">Care Provider</h4>
            </div>
            <p className="text-xs sm:text-sm text-gray-500 ml-13 leading-relaxed">
              Support workers, family carers, and volunteers providing compassionate care
            </p>
          </button>
        </div>

        <div className="max-w-sm mx-auto space-y-3">
          <div>
            <label htmlFor="learner-name" className="block text-sm font-medium text-gray-700 mb-1.5">Your full name</label>
            <Input
              id="learner-name"
              type="text"
              placeholder="e.g. Jane Smith"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleStart()}
              className="h-11 rounded-lg border-gray-200 focus:border-teal-400 focus:ring-teal-400"
              aria-required="true"
            />
          </div>
          <Button 
            onClick={handleStart} 
            className={`w-full h-11 rounded-lg font-medium text-sm transition-all duration-200 btn-press ${
              selectedRole && name.trim()
                ? selectedRole === 'clinician'
                  ? 'bg-teal-600 hover:bg-teal-700 shadow-md shadow-teal-600/20'
                  : 'bg-rose-500 hover:bg-rose-600 shadow-md shadow-rose-500/20'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
            disabled={!selectedRole || !name.trim()}
          >
            Begin Training
            <ArrowRight className="ml-2" size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
