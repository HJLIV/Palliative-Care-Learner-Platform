import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GraduationCap, Play, Check, Stethoscope, Heart } from "lucide-react";
import livawareLogo from "@/assets/livaware-logo.png";
import AudioPlayer from "@/components/AudioPlayer";
import MandatoryAudioPlayer from "@/components/MandatoryAudioPlayer";

interface WelcomeSectionProps {
  onStartLearning: (name: string, role: 'clinician' | 'carer') => void;
  onCompleteMandatoryAudio?: () => void;
  mandatoryAudioCompleted?: boolean;
}

export default function WelcomeSection({ onStartLearning, onCompleteMandatoryAudio, mandatoryAudioCompleted }: WelcomeSectionProps) {
  const [name, setName] = useState("");
  const [selectedRole, setSelectedRole] = useState<'clinician' | 'carer' | null>(null);

  const handleStart = () => {
    if (!name.trim()) {
      alert('Please enter your name to start the training.');
      return;
    }
    if (!selectedRole) {
      alert('Please select your role to continue.');
      return;
    }
    onStartLearning(name.trim(), selectedRole);
  };

  return (
    <div className="mb-4 sm:mb-8 fade-in">
      <div className="bg-white rounded-lg sm:rounded-xl shadow-sm p-4 sm:p-6 lg:p-8 border border-gray-200">
        <div className="text-center">
          <div className="mb-4 sm:mb-6">
            <img src={livawareLogo} alt="Livaware" className="h-8 sm:h-10 mx-auto mb-3 sm:mb-4" />
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto">
              <GraduationCap className="text-white" size={24} />
            </div>
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">Palliative Care E-Learning Platform</h2>
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 mb-4 sm:mb-6 max-w-3xl mx-auto px-2">
            Comprehensive training in palliative and end of life care principles. Master evidence-based approaches to pain management, symptom control, advance care planning, and compassionate care delivery.
          </p>
          
          <AudioPlayer />
          
          <div className="mb-4 sm:mb-6 max-w-2xl mx-auto">
            <p className="text-sm font-medium text-gray-800 mb-3">Select your role:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div 
                className={`border-2 rounded-lg p-3 sm:p-4 cursor-pointer transition-all duration-300 ${
                  selectedRole === 'clinician' 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 hover:border-blue-300'
                }`}
                onClick={() => setSelectedRole('clinician')}
              >
                <div className="flex items-center mb-2">
                  <Stethoscope className="text-blue-600 mr-2 flex-shrink-0" size={18} />
                  <h3 className="font-semibold text-gray-900 text-sm sm:text-base">Healthcare Professional</h3>
                </div>
                <p className="text-xs sm:text-sm text-gray-600">
                  Doctors, nurses, and other healthcare providers seeking advanced clinical knowledge in palliative care
                </p>
              </div>
              
              <div 
                className={`border-2 rounded-lg p-3 sm:p-4 cursor-pointer transition-all duration-300 ${
                  selectedRole === 'carer' 
                    ? 'border-pink-500 bg-pink-50' 
                    : 'border-gray-200 hover:border-pink-300'
                }`}
                onClick={() => setSelectedRole('carer')}
              >
                <div className="flex items-center mb-2">
                  <Heart className="text-pink-600 mr-2 flex-shrink-0" size={18} />
                  <h3 className="font-semibold text-gray-900 text-sm sm:text-base">Care Provider</h3>
                </div>
                <p className="text-xs sm:text-sm text-gray-600">
                  Care home staff, support workers, family carers, and volunteers providing compassionate care
                </p>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6 max-w-2xl mx-auto">
            <p className="text-amber-800 font-medium text-xs sm:text-sm">
              Assessment Requirements: You need to score 80% or higher on the final assessment to receive your certificate.
            </p>
          </div>
          
          {selectedRole && (
            <>
              <div className="bg-blue-50 rounded-lg p-4 sm:p-6 mb-4 sm:mb-6">
                <p className="text-xs sm:text-sm text-blue-800 font-medium mb-3">
                  {selectedRole === 'clinician' ? 'Clinical learning objectives:' : 'Care learning objectives:'}
                </p>
                <ul className="text-xs sm:text-sm text-blue-700 space-y-1 text-left max-w-2xl mx-auto">
                  {selectedRole === 'clinician' ? (
                    <>
                      <li className="flex items-start">
                        <Check className="text-green-500 mr-2 mt-0.5 flex-shrink-0" size={14} />
                        <span>Advanced pain assessment and pharmacological management</span>
                      </li>
                      <li className="flex items-start">
                        <Check className="text-green-500 mr-2 mt-0.5 flex-shrink-0" size={14} />
                        <span>Clinical decision-making and prescribing protocols</span>
                      </li>
                      <li className="flex items-start">
                        <Check className="text-green-500 mr-2 mt-0.5 flex-shrink-0" size={14} />
                        <span>Legal frameworks and ethical considerations</span>
                      </li>
                      <li className="flex items-start">
                        <Check className="text-green-500 mr-2 mt-0.5 flex-shrink-0" size={14} />
                        <span>Complex symptom management and anticipatory prescribing</span>
                      </li>
                      <li className="flex items-start">
                        <Check className="text-green-500 mr-2 mt-0.5 flex-shrink-0" size={14} />
                        <span>Leadership in multidisciplinary team care</span>
                      </li>
                    </>
                  ) : (
                    <>
                      <li className="flex items-start">
                        <Check className="text-green-500 mr-2 mt-0.5 flex-shrink-0" size={14} />
                        <span>Recognising and responding to comfort needs</span>
                      </li>
                      <li className="flex items-start">
                        <Check className="text-green-500 mr-2 mt-0.5 flex-shrink-0" size={14} />
                        <span>Practical pain relief and comfort measures</span>
                      </li>
                      <li className="flex items-start">
                        <Check className="text-green-500 mr-2 mt-0.5 flex-shrink-0" size={14} />
                        <span>Communication with families and loved ones</span>
                      </li>
                      <li className="flex items-start">
                        <Check className="text-green-500 mr-2 mt-0.5 flex-shrink-0" size={14} />
                        <span>Understanding when to seek professional help</span>
                      </li>
                      <li className="flex items-start">
                        <Check className="text-green-500 mr-2 mt-0.5 flex-shrink-0" size={14} />
                        <span>Emotional support and self-care strategies</span>
                      </li>
                    </>
                  )}
                </ul>
              </div>
              
              <MandatoryAudioPlayer 
                role={selectedRole}
                title="Nurse Supportive Care Guide"
                description="Required listening before starting your training modules"
                onComplete={onCompleteMandatoryAudio}
              />
            </>
          )}
          
          <div className="flex flex-col gap-3 sm:gap-4 justify-center items-center max-w-md mx-auto">
            <Input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleStart()}
              className="w-full"
              required
            />
            <Button 
              onClick={handleStart} 
              className={`w-full sm:w-auto ${
                selectedRole === 'clinician' ? 'bg-blue-600 hover:bg-blue-700' : 
                selectedRole === 'carer' ? 'bg-pink-600 hover:bg-pink-700' : 
                'bg-gray-400'
              } ${!selectedRole ? 'cursor-not-allowed' : ''}`}
              disabled={!selectedRole}
            >
              <Play className="mr-2" size={16} />
              Start Learning
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
