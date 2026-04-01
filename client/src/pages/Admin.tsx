import { useState, useEffect, useCallback, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ArrowLeft, LogOut } from "lucide-react";
import { Link } from "wouter";
import { type LearningProgress } from "@shared/schema";
import AdminLogin from "@/components/AdminLogin";
import AdminSummaryCards from "@/components/AdminSummaryCards";
import AdminLearnerTable from "@/components/AdminLearnerTable";
import AdminLearnerDetail from "@/components/AdminLearnerDetail";
import CertificateModal from "@/components/CertificateModal";
import { AdminTableSkeleton } from "@/components/SkeletonLoading";

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedLearner, setSelectedLearner] = useState<LearningProgress | null>(null);
  const [showAssessmentModal, setShowAssessmentModal] = useState(false);
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [certificateLearner, setCertificateLearner] = useState<{name: string, score: number} | null>(null);

  useEffect(() => {
    const adminAuth = localStorage.getItem('livaware-admin-auth');
    const authTime = localStorage.getItem('livaware-admin-auth-time');
    const currentTime = Date.now();
    const sessionDuration = 24 * 60 * 60 * 1000;
    
    if (adminAuth === 'true' && authTime && (currentTime - parseInt(authTime)) < sessionDuration) {
      setIsAuthenticated(true);
    } else {
      localStorage.removeItem('livaware-admin-auth');
      localStorage.removeItem('livaware-admin-auth-time');
    }
  }, []);

  const handleLogin = useCallback(() => {
    localStorage.setItem('livaware-admin-auth', 'true');
    localStorage.setItem('livaware-admin-auth-time', Date.now().toString());
    setIsAuthenticated(true);
  }, []);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('livaware-admin-auth');
    localStorage.removeItem('livaware-admin-auth-time');
    setIsAuthenticated(false);
  }, []);

  const { data: progressData, isLoading: progressLoading } = useQuery<LearningProgress[]>({
    queryKey: ['/api/admin/progress'],
    queryFn: async () => {
      const response = await fetch('/api/admin/progress');
      if (!response.ok) throw new Error('Failed to fetch progress data');
      return response.json();
    },
    enabled: isAuthenticated,
  });

  const { data: usersData, isLoading: usersLoading } = useQuery({
    queryKey: ['/api/admin/users'],
    queryFn: async () => {
      const response = await fetch('/api/admin/users');
      if (!response.ok) throw new Error('Failed to fetch users data');
      return response.json();
    },
    enabled: isAuthenticated,
  });

  const summaryStats = useMemo(() => {
    if (!progressData) return { totalLearners: 0, completedCount: 0, passedCount: 0, averageScorePercent: 0 };
    
    const totalLearners = progressData.length;
    const completedCount = progressData.filter(p => (p.completedModules as number[])?.length === 8).length;
    const passedCount = progressData.filter(p => p.quizScore && p.quizScore >= 16).length;
    const scoresArray = progressData.filter(p => p.quizScore).map(p => p.quizScore!);
    const averageScore = scoresArray.length > 0 ? scoresArray.reduce((sum, score) => sum + score, 0) / scoresArray.length : 0;
    
    return {
      totalLearners,
      completedCount,
      passedCount,
      averageScorePercent: Math.round((averageScore / 20) * 100),
    };
  }, [progressData]);

  const handleViewLearner = useCallback((progress: LearningProgress) => {
    setSelectedLearner(progress);
    setShowAssessmentModal(true);
  }, []);

  const handleViewCertificate = useCallback((name: string, quizScore: number) => {
    setCertificateLearner({
      name,
      score: Math.round((quizScore / 20) * 100),
    });
    setShowCertificateModal(true);
  }, []);

  const handleCloseCertificate = useCallback(() => {
    setShowCertificateModal(false);
    setCertificateLearner(null);
  }, []);

  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  const isLoading = progressLoading || usersLoading;

  return (
    <div className="min-h-screen p-3 sm:p-6 grain" style={{ background: 'var(--page-gradient)' }}>
      <div className="max-w-7xl mx-auto">
        <header className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700 min-h-[44px]" aria-label="Back to training">
                <ArrowLeft className="w-4 h-4 mr-1" />
                Back
              </Button>
            </Link>
            <div className="flex-1 text-center order-first sm:order-none">
              <h1 className="text-xl sm:text-2xl lg:text-3xl text-gray-900 mb-0.5">
                Admin Dashboard
              </h1>
              <p className="text-sm text-gray-500">
                Training Analytics & Learner Progress
              </p>
            </div>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={handleLogout}
              className="text-gray-400 hover:text-red-500 min-h-[44px]"
              aria-label="Log out of admin"
            >
              <LogOut className="w-4 h-4 mr-1" />
              Logout
            </Button>
          </div>
        </header>

        <AdminSummaryCards {...summaryStats} />

        <Card>
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl">Learner Progress Details</CardTitle>
            <CardDescription className="text-sm">
              Comprehensive view of all learner progress and attempts
            </CardDescription>
          </CardHeader>
          <CardContent className="p-3 sm:p-6">
            {isLoading ? (
              <AdminTableSkeleton />
            ) : progressData ? (
              <AdminLearnerTable
                progressData={progressData}
                onViewLearner={handleViewLearner}
                onViewCertificate={handleViewCertificate}
              />
            ) : null}
          </CardContent>
        </Card>

        <Dialog open={showAssessmentModal} onOpenChange={setShowAssessmentModal}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto bg-white">
            <DialogHeader className="bg-white">
              <DialogTitle className="flex items-center gap-2 text-gray-900">
                Assessment Details - {selectedLearner?.learnerName}
              </DialogTitle>
            </DialogHeader>
            {selectedLearner && (
              <AdminLearnerDetail learner={selectedLearner} />
            )}
          </DialogContent>
        </Dialog>

        {certificateLearner && (
          <CertificateModal
            isOpen={showCertificateModal}
            onClose={handleCloseCertificate}
            learnerName={certificateLearner.name}
            score={certificateLearner.score}
          />
        )}
      </div>
    </div>
  );
}
