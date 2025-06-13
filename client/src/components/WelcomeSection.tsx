import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GraduationCap, Play, Check, Stethoscope, Heart } from "lucide-react";
import livawareLogo from "@/assets/livaware-logo.png";

interface WelcomeSectionProps {
  onStartLearning: (name: string, role: 'clinician' | 'carer') => void;
}

export default function WelcomeSection({ onStartLearning }: WelcomeSectionProps) {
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
    <div className="mb-8 fade-in">
      <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-200">
        <div className="text-center">
          <div className="mb-6">
            <img src={livawareLogo} alt="Livaware" className="h-10 mx-auto mb-4" />
            <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto">
              <GraduationCap className="text-white" size={32} />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Palliative Care E-Learning Platform</h2>
          <p className="text-lg text-gray-600 mb-6 max-w-3xl mx-auto">
            Comprehensive training in palliative and end of life care principles. Master evidence-based approaches to pain management, symptom control, advance care planning, and compassionate care delivery.
          </p>
          
          <div className="mb-6 max-w-2xl mx-auto">
            <p className="text-sm font-medium text-gray-800 mb-3">Select your role:</p>
            <div className="grid md:grid-cols-2 gap-4">
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-300 ${
                  selectedRole === 'clinician' 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 hover:border-blue-300'
                }`}
                onClick={() => setSelectedRole('clinician')}
              >
                <div className="flex items-center mb-2">
                  <Stethoscope className="text-blue-600 mr-2" size={20} />
                  <h3 className="font-semibold text-gray-900">Healthcare Professional</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Doctors, nurses, and other healthcare providers seeking advanced clinical knowledge in palliative care
                </p>
              </div>
              
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-300 ${
                  selectedRole === 'carer' 
                    ? 'border-pink-500 bg-pink-50' 
                    : 'border-gray-200 hover:border-pink-300'
                }`}
                onClick={() => setSelectedRole('carer')}
              >
                <div className="flex items-center mb-2">
                  <Heart className="text-pink-600 mr-2" size={20} />
                  <h3 className="font-semibold text-gray-900">Care Provider</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Care home staff, support workers, family carers, and volunteers providing compassionate care
                </p>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 max-w-2xl mx-auto">
            <p className="text-amber-800 font-medium text-sm">
              Assessment Requirements: You need to score 80% or higher on the final assessment to receive your certificate.
            </p>
          </div>
          
          {selectedRole && (
            <div className="bg-blue-50 rounded-lg p-6 mb-6">
              <p className="text-sm text-blue-800 font-medium mb-3">
                {selectedRole === 'clinician' ? 'Clinical learning objectives:' : 'Care learning objectives:'}
              </p>
              <ul className="text-sm text-blue-700 space-y-1 text-left max-w-2xl mx-auto">
                {selectedRole === 'clinician' ? (
                  <>
                    <li className="flex items-center">
                      <Check className="text-green-500 mr-2" size={16} />
                      Advanced pain assessment and pharmacological management
                    </li>
                    <li className="flex items-center">
                      <Check className="text-green-500 mr-2" size={16} />
                      Clinical decision-making and prescribing protocols
                    </li>
                    <li className="flex items-center">
                      <Check className="text-green-500 mr-2" size={16} />
                      Legal frameworks and ethical considerations
                    </li>
                    <li className="flex items-center">
                      <Check className="text-green-500 mr-2" size={16} />
                      Complex symptom management and anticipatory prescribing
                    </li>
                    <li className="flex items-center">
                      <Check className="text-green-500 mr-2" size={16} />
                      Leadership in multidisciplinary team care
                    </li>
                  </>
                ) : (
                  <>
                    <li className="flex items-center">
                      <Check className="text-green-500 mr-2" size={16} />
                      Recognizing and responding to comfort needs
                    </li>
                    <li className="flex items-center">
                      <Check className="text-green-500 mr-2" size={16} />
                      Practical pain relief and comfort measures
                    </li>
                    <li className="flex items-center">
                      <Check className="text-green-500 mr-2" size={16} />
                      Communication with families and loved ones
                    </li>
                    <li className="flex items-center">
                      <Check className="text-green-500 mr-2" size={16} />
                      Understanding when to seek professional help
                    </li>
                    <li className="flex items-center">
                      <Check className="text-green-500 mr-2" size={16} />
                      Emotional support and self-care strategies
                    </li>
                  </>
                )}
              </ul>
            </div>
          )}
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleStart()}
              className="max-w-xs"
              required
            />
            <Button 
              onClick={handleStart} 
              className={`${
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
