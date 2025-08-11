import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { examService } from "@/services/examService";
import { formatTime, calculateScore, getScoreGrade, getScoreColor } from "@/utils/helpers";

export default function Results() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  if (!user) {
    setLocation("/auth");
    return null;
  }

  const { data: examAttempts, isLoading: attemptsLoading } = useQuery({
    queryKey: ["/api/exams"],
    enabled: !!user,
  });

  const { data: userStats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/users/stats"],
    enabled: !!user,
  });

  const { data: userProgress, isLoading: progressLoading } = useQuery({
    queryKey: ["/api/users/progress"],
    enabled: !!user,
  });

  const getExamTypeColor = (examType: string) => {
    switch (examType) {
      case "utme":
        return "bg-primary text-white";
      case "practice":
        return "bg-blue-500 text-white";
      case "challenge":
        return "bg-purple-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getPerformanceInsight = (score: number) => {
    if (score >= 90) return { text: "Excellent! Keep up the great work!", color: "text-green-600", icon: "fas fa-star" };
    if (score >= 80) return { text: "Very good performance!", color: "text-green-500", icon: "fas fa-thumbs-up" };
    if (score >= 70) return { text: "Good work, but there's room for improvement.", color: "text-yellow-600", icon: "fas fa-clock" };
    if (score >= 60) return { text: "Fair performance. Consider more practice.", color: "text-orange-600", icon: "fas fa-exclamation-triangle" };
    return { text: "Needs improvement. Focus on weak areas.", color: "text-red-600", icon: "fas fa-times-circle" };
  };

  const subjectAnalysis = userProgress?.reduce((acc: any, progress: any) => {
    if (!acc[progress.subject]) {
      acc[progress.subject] = {
        totalQuestions: 0,
        correctAnswers: 0,
        timeSpent: 0,
        sessions: 0,
      };
    }
    acc[progress.subject].totalQuestions += progress.totalQuestions;
    acc[progress.subject].correctAnswers += progress.correctAnswers;
    acc[progress.subject].timeSpent += progress.timeSpent;
    acc[progress.subject].sessions += 1;
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="max-w-6xl mx-auto p-4">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Results & Analytics</h1>
          <p className="text-gray-600">Track your performance and identify areas for improvement</p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <i className="fas fa-chart-line text-white"></i>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Average Score</p>
                  <p className="text-xl font-bold">{userStats?.averageScore || 0}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                  <i className="fas fa-pen text-white"></i>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Exams</p>
                  <p className="text-xl font-bold">{userStats?.totalExamsTaken || 0}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                  <i className="fas fa-dumbbell text-white"></i>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Practice Sessions</p>
                  <p className="text-xl font-bold">{userStats?.totalPracticesSessions || 0}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                  <i className="fas fa-fire text-white"></i>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Current Streak</p>
                  <p className="text-xl font-bold">{userStats?.currentStreak || 0} days</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="recent" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="recent">Recent Attempts</TabsTrigger>
            <TabsTrigger value="subjects">Subject Analysis</TabsTrigger>
            <TabsTrigger value="insights">Performance Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="recent" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Exam Attempts</CardTitle>
              </CardHeader>
              <CardContent>
                {attemptsLoading ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-20 bg-gray-200 rounded-lg"></div>
                      </div>
                    ))}
                  </div>
                ) : examAttempts && examAttempts.length > 0 ? (
                  <div className="space-y-4">
                    {examAttempts.map((attempt: any) => {
                      const insight = getPerformanceInsight(attempt.score);
                      return (
                        <div key={attempt.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-3">
                              <Badge className={getExamTypeColor(attempt.examType)}>
                                {attempt.examType.toUpperCase()}
                              </Badge>
                              <span className="font-medium">
                                {Array.isArray(attempt.subjects) ? attempt.subjects.join(", ") : "Multiple Subjects"}
                              </span>
                            </div>
                            <div className="text-sm text-gray-500">
                              {new Date(attempt.startedAt).toLocaleDateString()}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                            <div>
                              <p className="text-sm text-gray-600">Score</p>
                              <p className={`text-lg font-bold ${getScoreColor(attempt.score)}`}>
                                {attempt.score}% ({getScoreGrade(attempt.score)})
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Questions</p>
                              <p className="text-lg font-bold">
                                {attempt.correctAnswers}/{attempt.totalQuestions}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Time Used</p>
                              <p className="text-lg font-bold">
                                {formatTime(attempt.timeUsed || 0)}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Status</p>
                              <Badge variant={attempt.isCompleted ? "default" : "secondary"}>
                                {attempt.isCompleted ? "Completed" : "In Progress"}
                              </Badge>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <i className={`${insight.icon} ${insight.color}`}></i>
                            <p className={`text-sm ${insight.color}`}>{insight.text}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <i className="fas fa-clipboard-list text-4xl text-gray-300 mb-4"></i>
                    <p className="text-gray-500 mb-2">No exam attempts yet</p>
                    <p className="text-sm text-gray-400 mb-4">Start practicing to see your results here</p>
                    <Button onClick={() => setLocation("/practice")} className="bg-primary hover:bg-primary-dark">
                      Start Practice
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="subjects" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Subject Performance</CardTitle>
              </CardHeader>
              <CardContent>
                {progressLoading ? (
                  <div className="space-y-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-16 bg-gray-200 rounded-lg"></div>
                      </div>
                    ))}
                  </div>
                ) : subjectAnalysis && Object.keys(subjectAnalysis).length > 0 ? (
                  <div className="grid gap-4">
                    {Object.entries(subjectAnalysis).map(([subject, data]: [string, any]) => {
                      const accuracy = data.totalQuestions > 0 ? (data.correctAnswers / data.totalQuestions) * 100 : 0;
                      return (
                        <div key={subject} className="border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <h3 className="font-semibold capitalize">{subject}</h3>
                            <Badge variant="outline">{Math.round(accuracy)}% accuracy</Badge>
                          </div>
                          
                          <Progress value={accuracy} className="mb-3" />
                          
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <p className="text-gray-600">Questions</p>
                              <p className="font-medium">{data.totalQuestions}</p>
                            </div>
                            <div>
                              <p className="text-gray-600">Time Spent</p>
                              <p className="font-medium">{formatTime(data.timeSpent)}</p>
                            </div>
                            <div>
                              <p className="text-gray-600">Sessions</p>
                              <p className="font-medium">{data.sessions}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <i className="fas fa-chart-bar text-4xl text-gray-300 mb-4"></i>
                    <p className="text-gray-500">No subject data available</p>
                    <p className="text-sm text-gray-400">Complete some practice sessions to see subject analysis</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="insights" className="space-y-4">
            <div className="grid gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Performance Insights</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3 p-4 bg-blue-50 rounded-lg">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="fas fa-lightbulb text-white text-sm"></i>
                      </div>
                      <div>
                        <h4 className="font-medium text-blue-800 mb-1">Study Recommendation</h4>
                        <p className="text-sm text-blue-700">
                          {userStats?.averageScore && userStats.averageScore < 70
                            ? "Focus on your weak subjects and practice more regularly. Consider reviewing fundamental concepts."
                            : "Great progress! Keep practicing to maintain your performance level."}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 p-4 bg-green-50 rounded-lg">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="fas fa-target text-white text-sm"></i>
                      </div>
                      <div>
                        <h4 className="font-medium text-green-800 mb-1">Goal Setting</h4>
                        <p className="text-sm text-green-700">
                          Aim to practice for at least 30 minutes daily and maintain an average score above 80%.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 p-4 bg-orange-50 rounded-lg">
                      <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="fas fa-clock text-white text-sm"></i>
                      </div>
                      <div>
                        <h4 className="font-medium text-orange-800 mb-1">Time Management</h4>
                        <p className="text-sm text-orange-700">
                          Average time per question: {userStats?.totalQuestionsAnswered && userStats.totalTimeSpent 
                            ? Math.round((userStats.totalTimeSpent * 60) / userStats.totalQuestionsAnswered) 
                            : 0} seconds. 
                          Try to maintain 90 seconds per question for optimal exam performance.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Achievement Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <i className="fas fa-medal text-yellow-500"></i>
                        <span>First Exam Completed</span>
                      </div>
                      <Badge variant={userStats?.totalExamsTaken && userStats.totalExamsTaken > 0 ? "default" : "secondary"}>
                        {userStats?.totalExamsTaken && userStats.totalExamsTaken > 0 ? "Unlocked" : "Locked"}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <i className="fas fa-fire text-orange-500"></i>
                        <span>7-Day Streak</span>
                      </div>
                      <Badge variant={userStats?.currentStreak && userStats.currentStreak >= 7 ? "default" : "secondary"}>
                        {userStats?.currentStreak && userStats.currentStreak >= 7 ? "Unlocked" : `${userStats?.currentStreak || 0}/7`}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <i className="fas fa-star text-purple-500"></i>
                        <span>Perfect Score</span>
                      </div>
                      <Badge variant={userStats?.averageScore && userStats.averageScore >= 100 ? "default" : "secondary"}>
                        {userStats?.averageScore && userStats.averageScore >= 100 ? "Unlocked" : "Locked"}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <div className="mt-6 flex justify-center space-x-4">
          <Button onClick={() => setLocation("/practice")} className="bg-primary hover:bg-primary-dark">
            <i className="fas fa-dumbbell mr-2"></i>
            Continue Practice
          </Button>
          <Button onClick={() => setLocation("/exam")} variant="outline">
            <i className="fas fa-pen mr-2"></i>
            Take Full Exam
          </Button>
        </div>
      </main>
    </div>
  );
}
