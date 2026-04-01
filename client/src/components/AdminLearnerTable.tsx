import { memo, useCallback } from "react";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { RotateCcw, Eye, Award } from "lucide-react";
import { type LearningProgress } from "@shared/schema";

interface AdminLearnerTableProps {
  progressData: LearningProgress[];
  onViewLearner: (progress: LearningProgress) => void;
  onViewCertificate: (name: string, quizScore: number) => void;
}

export default memo(function AdminLearnerTable({ progressData, onViewLearner, onViewCertificate }: AdminLearnerTableProps) {
  return (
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
          {progressData.map((progress) => {
            const completedModules: number[] = Array.isArray(progress.completedModules) ? progress.completedModules as number[] : [];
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
                      onClick={() => onViewLearner(progress)}
                      className="flex items-center gap-1 min-h-[44px]"
                      aria-label={`View details for ${progress.learnerName || 'Anonymous'}`}
                    >
                      <Eye size={14} />
                      <span className="hidden sm:inline">View</span>
                    </Button>
                    {moduleCount === 8 && isPassed && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => onViewCertificate(progress.learnerName || 'Anonymous', quizScore)}
                        className="flex items-center gap-1 text-green-600 border-green-300 hover:bg-green-50 min-h-[44px]"
                        aria-label={`View certificate for ${progress.learnerName || 'Anonymous'}`}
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
  );
});
