import { useState, useEffect, useCallback, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { formatDate } from "@/lib/utils";
import { RotateCcw, ArrowLeft, LogOut, Eye, Award } from "lucide-react";
import { Link } from "wouter";
import { type LearningProgress } from "@shared/schema";
import AdminLogin from "@/components/AdminLogin";
import AdminSummaryCards from "@/components/AdminSummaryCards";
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
    const passedCount = progressData.filter(p => p.quizScore && p.quizScore >= 13).length;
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
    <div className="min-h-screen p-3 sm:p-6 grain" style={{ background: 'linear-gradient(160deg, hsl(40, 20%, 97%) 0%, hsl(174, 18%, 96%) 40%, hsl(40, 18%, 96%) 70%, hsl(174, 15%, 97%) 100%)' }}>
      <div className="max-w-7xl mx-auto">
        <header className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700 min-h-[44px]">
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
            ) : (
              <div className="overflow-x-auto -mx-3 sm:mx-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="min-w-[120px]">Learner Name</TableHead>
                      <TableHead className="min-w-[100px]">Modules</TableHead>
                      <TableHead className="min-w-[80px]">Score</TableHead>
                      <TableHead className="min-w-[80px] hidden sm:table-cell">Attempts</TableHead>
                      <TableHead className="min-w-[100px] hidden md:table-cell">Last Attempt</TableHead>
                      <TableHead className="min-w-[80px]">Status</TableHead>
                      <TableHead className="min-w-[80px] hidden lg:table-cell">Started</TableHead>
                      <TableHead className="min-w-[100px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {progressData?.map((progress) => {
                      const completedModules = (progress.completedModules as number[]) || [];
                      const moduleCount = completedModules.length;
                      const quizScore = progress.quizScore || 0;
                      const isPassed = quizScore >= 16;
                      const attemptCount = progress.attemptCount || 0;
                      
                      return (
                        <TableRow key={progress.id}>
                          <TableCell className="font-medium">
                            <div className="flex flex-col">
                              <span className="text-sm font-semibold">{progress.learnerName || 'Anonymous'}</span>
                              <Badge variant="secondary" className="text-xs w-fit mt-1 capitalize">
                                {progress.learnerRole}
                              </Badge>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <span className="text-sm tabular-nums">{moduleCount}/8</span>
                              {moduleCount === 8 && (
                                <Badge variant="outline" className="text-green-600 border-green-600 text-xs">
                                  Complete
                                </Badge>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {progress.quizScore ? (
                                <>
                                  <span className="tabular-nums">{Math.round((quizScore / 20) * 100)}%</span>
                                  <Badge variant={isPassed ? "default" : "destructive"} className="text-xs">
                                    {isPassed ? "Passed" : "Failed"}
                                  </Badge>
                                </>
                              ) : (
                                <span className="text-muted-foreground">Not attempted</span>
                              )}
                            </div>
                          </TableCell>
                          <TableCell className="hidden sm:table-cell">
                            <div className="flex items-center gap-2">
                              <span className="tabular-nums">{attemptCount}</span>
                              {attemptCount > 1 && (
                                <RotateCcw className="h-3 w-3 text-muted-foreground" />
                              )}
                            </div>
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            {progress.lastAttemptDate ? (
                              formatDate(new Date(progress.lastAttemptDate))
                            ) : (
                              <span className="text-muted-foreground">Never</span>
                            )}
                          </TableCell>
                          <TableCell>
                            {moduleCount === 8 && isPassed ? (
                              <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                                Certified
                              </Badge>
                            ) : moduleCount === 8 ? (
                              <Badge variant="outline" className="text-yellow-600 border-yellow-600">
                                Needs Quiz
                              </Badge>
                            ) : (
                              <Badge variant="outline">
                                In Progress
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell className="hidden lg:table-cell">
                            {progress.createdAt ? formatDate(new Date(progress.createdAt)) : '-'}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => handleViewLearner(progress)}
                                className="flex items-center gap-1 min-h-[44px]"
                              >
                                <Eye size={14} />
                                <span className="hidden sm:inline">View</span>
                              </Button>
                              {moduleCount === 8 && isPassed && (
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => handleViewCertificate(progress.learnerName || 'Anonymous', quizScore)}
                                  className="flex items-center gap-1 text-green-600 border-green-300 hover:bg-green-50 min-h-[44px]"
                                >
                                  <Award size={14} />
                                  <span className="hidden sm:inline">Cert</span>
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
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
