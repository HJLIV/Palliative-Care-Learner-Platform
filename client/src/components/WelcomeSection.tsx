import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GraduationCap, Play, Check } from "lucide-react";
import livawareLogo from "@/assets/livaware-logo.svg";

interface WelcomeSectionProps {
  onStartLearning: (name: string) => void;
}

export default function WelcomeSection({ onStartLearning }: WelcomeSectionProps) {
  const [name, setName] = useState("");

  const handleStart = () => {
    if (!name.trim()) {
      alert('Please enter your name to start the training.');
      return;
    }
    onStartLearning(name.trim());
  };

  return (
    <div className="mb-8 fade-in">
      <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-200">
        <div className="text-center">
          <div className="mb-6">
            <img src={livawareLogo} alt="Livaware" className="h-16 mx-auto mb-4" />
            <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto">
              <GraduationCap className="text-white" size={32} />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">World Class Care Training</h2>
          <p className="text-lg text-gray-600 mb-6 max-w-3xl mx-auto">
            Welcome to your guided learning journey through Livaware's 10 non-negotiable core principles for excellence in healthcare delivery. Master these principles to deliver exceptional care experiences.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 max-w-2xl mx-auto">
            <p className="text-amber-800 font-medium text-sm">
              📋 Assessment Requirements: You need to score 90% or higher on the final assessment to receive your certificate.
            </p>
          </div>
          <div className="bg-blue-50 rounded-lg p-6 mb-6">
            <p className="text-sm text-blue-800 font-medium mb-3">What you'll learn:</p>
            <ul className="text-sm text-blue-700 space-y-1 text-left max-w-2xl mx-auto">
              <li className="flex items-center">
                <Check className="text-green-500 mr-2" size={16} />
                10 core principles for exceptional healthcare delivery
              </li>
              <li className="flex items-center">
                <Check className="text-green-500 mr-2" size={16} />
                Real-world scenarios and practical applications
              </li>
              <li className="flex items-center">
                <Check className="text-green-500 mr-2" size={16} />
                Professional standards and best practices
              </li>
              <li className="flex items-center">
                <Check className="text-green-500 mr-2" size={16} />
                Assessment and certification upon completion
              </li>
            </ul>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button onClick={handleStart} className="bg-blue-600 hover:bg-blue-700">
              <Play className="mr-2" size={16} />
              Start Learning
            </Button>
            <Input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleStart()}
              className="max-w-xs"
              required
            />
          </div>
        </div>
      </div>
    </div>
  );
}
