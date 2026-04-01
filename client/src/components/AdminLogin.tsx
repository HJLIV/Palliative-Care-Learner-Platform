import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Lock } from "lucide-react";
import { Link } from "wouter";
import livawareLogo from "@assets/Livaware-new-logotype-1_1775083908581.png";

interface AdminLoginProps {
  onLogin: () => void;
}

export default function AdminLogin({ onLogin }: AdminLoginProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    if (password === "Admin123") {
      onLogin();
    } else {
      setError("Invalid password. Please try again.");
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 grain" style={{ background: 'linear-gradient(160deg, hsl(40, 20%, 97%) 0%, hsl(174, 18%, 96%) 40%, hsl(40, 18%, 96%) 70%, hsl(174, 15%, 97%) 100%)' }}>
      <div className="w-full max-w-sm">
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700 -ml-2">
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back to Training
            </Button>
          </Link>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100/80 p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-teal-500 to-emerald-400" />
          <div className="text-center mb-6">
            <img src={livawareLogo} alt="Livaware" className="h-6 mx-auto mb-4 opacity-80" />
            <div className="mx-auto w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center mb-4">
              <Lock className="w-5 h-5 text-teal-600" />
            </div>
            <h2 className="text-xl text-gray-900 mb-1">Admin Access</h2>
            <p className="text-sm text-gray-500">Enter your password to continue</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-xs font-medium text-gray-600">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="h-11 rounded-lg border-gray-200 focus:border-teal-400 focus:ring-teal-400"
                required
              />
            </div>
            
            {error && (
              <div className="text-xs text-red-600 bg-red-50 p-3 rounded-lg">
                {error}
              </div>
            )}

            <Button 
              type="submit" 
              className="w-full h-11 bg-teal-600 hover:bg-teal-700 rounded-lg shadow-sm shadow-teal-600/20 btn-press" 
              disabled={isLoading}
            >
              {isLoading ? "Verifying..." : "Access Dashboard"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
