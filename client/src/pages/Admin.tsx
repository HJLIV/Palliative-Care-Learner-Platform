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
  const completedLearners = progressData?.filter(p => (p.completedModules as number[])?.length === 10) || [];
  const passedQuiz = progressData?.filter(p => p.quizScore && p.quizScore >= 13) || [];
  const scoresArray = progressData?.filter(p => p.quizScore).map(p => p.quizScore!) || [];
  const averageScore = scoresArray.length > 0 ? scoresArray.reduce((sum, score) => sum + score, 0) / scoresArray.length : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-between mb-4">
            <Link href="/">
              <Button variant="outline" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Training
              </Button>
            </Link>
            <div className="flex-1 text-center">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                Admin Dashboard
              </h1>
              <p className="text-slate-600 dark:text-slate-400">
                World Class Care Training Analytics
              </p>
            </div>
            <Button 
              variant="outline" 
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-600 hover:text-red-700 border-red-200 hover:border-red-300"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Learners</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalLearners}</div>
              <p className="text-xs text-muted-foreground">
                Active learning accounts
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed Modules</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completedLearners.length}</div>
              <p className="text-xs text-muted-foreground">
                Finished all 10 modules
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Quiz Passed</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{passedQuiz.length}</div>
              <p className="text-xs text-muted-foreground">
                90%+ pass rate achieved
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Score</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{Math.round((averageScore / 15) * 100)}%</div>
              <p className="text-xs text-muted-foreground">
                Across all quiz attempts
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Progress Table */}
        <Card>
          <CardHeader>
            <CardTitle>Learner Progress Details</CardTitle>
            <CardDescription>
              Comprehensive view of all learner progress and attempts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Learner Name</TableHead>
                    <TableHead>Modules Completed</TableHead>
                    <TableHead>Quiz Score</TableHead>
                    <TableHead>Quiz Attempts</TableHead>
                    <TableHead>Last Attempt</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Started</TableHead>
                    <TableHead>Last Updated</TableHead>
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
                          {moduleCount === 10 && isPassed ? (
                            <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                              Certified
                            </Badge>
                          ) : moduleCount === 10 ? (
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