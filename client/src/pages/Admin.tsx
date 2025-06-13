import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { Users, BookOpen, Trophy, Calendar, RotateCcw, ArrowLeft, LogOut } from "lucide-react";
import { Link } from "wouter";
import { type LearningProgress } from "@shared/schema";
import AdminLogin from "@/components/AdminLogin";

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check if user is already authenticated from localStorage
  useEffect(() => {
    const adminAuth = localStorage.getItem('livaware-admin-auth');
    const authTime = localStorage.getItem('livaware-admin-auth-time');
    const currentTime = Date.now();
    const sessionDuration = 24 * 60 * 60 * 1000; // 24 hours
    
    if (adminAuth === 'true' && authTime && (currentTime - parseInt(authTime)) < sessionDuration) {
      setIsAuthenticated(true);
    } else {
      // Clear expired session
      localStorage.removeItem('livaware-admin-auth');
      localStorage.removeItem('livaware-admin-auth-time');
    }
  }, []);

  const handleLogin = () => {
    localStorage.setItem('livaware-admin-auth', 'true');
    localStorage.setItem('livaware-admin-auth-time', Date.now().toString());
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('livaware-admin-auth');
    localStorage.removeItem('livaware-admin-auth-time');
    setIsAuthenticated(false);
  };

  // Always call hooks at the top level
  const { data: progressData, isLoading: progressLoading } = useQuery<LearningProgress[]>({
    queryKey: ['/api/admin/progress'],
    queryFn: async () => {
      const response = await fetch('/api/admin/progress');
      if (!response.ok) throw new Error('Failed to fetch progress data');
      return response.json();
    },
    enabled: isAuthenticated // Only run query when authenticated
  });

  const { data: usersData, isLoading: usersLoading } = useQuery({
    queryKey: ['/api/admin/users'],
    queryFn: async () => {
      const response = await fetch('/api/admin/users');
      if (!response.ok) throw new Error('Failed to fetch users data');
      return response.json();
    },
    enabled: isAuthenticated // Only run query when authenticated
  });

  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  if (progressLoading || usersLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-slate-600 dark:text-slate-400">Loading admin data...</p>
          </div>
        </div>
      </div>
    );
  }

  const totalLearners = progressData?.length || 0;
  const completedLearners = progressData?.filter(p => (p.completedModules as number[])?.length === 8) || [];
  const passedQuiz = progressData?.filter(p => p.quizScore && p.quizScore >= 13) || [];
  const scoresArray = progressData?.filter(p => p.quizScore).map(p => p.quizScore!) || [];
  const averageScore = scoresArray.length > 0 ? scoresArray.reduce((sum, score) => sum + score, 0) / scoresArray.length : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-3 sm:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-4">
            <Link href="/">
              <Button variant="outline" className="flex items-center gap-2 w-full sm:w-auto">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Training</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>
            <div className="flex-1 text-center order-first sm:order-none">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white mb-1 sm:mb-2">
                Admin Dashboard
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
                World Class Care Training Analytics
              </p>
            </div>
            <Button 
              variant="outline" 
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-600 hover:text-red-700 border-red-200 hover:border-red-300 w-full sm:w-auto"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
              <span className="sm:hidden">Exit</span>
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Total Learners</CardTitle>
              <Users className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-lg sm:text-2xl font-bold">{totalLearners}</div>
              <p className="text-xs text-muted-foreground">
                Active accounts
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Completed</CardTitle>
              <BookOpen className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-lg sm:text-2xl font-bold">{completedLearners.length}</div>
              <p className="text-xs text-muted-foreground">
                All 8 modules
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Quiz Passed</CardTitle>
              <Trophy className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-lg sm:text-2xl font-bold">{passedQuiz.length}</div>
              <p className="text-xs text-muted-foreground">
                80%+ achieved
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Avg Score</CardTitle>
              <Calendar className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-lg sm:text-2xl font-bold">{Math.round((averageScore / 15) * 100)}%</div>
              <p className="text-xs text-muted-foreground">
                All attempts
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Progress Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl">Learner Progress Details</CardTitle>
            <CardDescription className="text-sm">
              Comprehensive view of all learner progress and attempts
            </CardDescription>
          </CardHeader>
          <CardContent className="p-3 sm:p-6">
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
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {progressData?.map((progress) => {
                    const completedModules = (progress.completedModules as number[]) || [];
                    const moduleCount = completedModules.length;
                    const quizScore = progress.quizScore || 0;
                    const isPassed = quizScore >= 13;
                    const attemptCount = progress.attemptCount || 0;
                    
                    return (
                      <TableRow key={progress.id}>
                        <TableCell className="font-medium">
                          {progress.learnerName}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span>{moduleCount}/10</span>
                            {moduleCount === 10 && (
                              <Badge variant="secondary" className="text-xs">
                                Complete
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {progress.quizScore ? (
                              <>
                                <span>{Math.round((quizScore / 15) * 100)}%</span>
                                <Badge variant={isPassed ? "default" : "destructive"} className="text-xs">
                                  {isPassed ? "Passed" : "Failed"}
                                </Badge>
                              </>
                            ) : (
                              <span className="text-muted-foreground">Not attempted</span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span>{attemptCount}</span>
                            {attemptCount > 1 && (
                              <RotateCcw className="h-3 w-3 text-muted-foreground" />
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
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
                        <TableCell className="text-sm text-muted-foreground">
                          {progress.createdAt ? formatDate(new Date(progress.createdAt)) : 'Unknown'}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {progress.updatedAt ? formatDate(new Date(progress.updatedAt)) : 'Unknown'}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}