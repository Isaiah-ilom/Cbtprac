import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { authService } from "@/services/authService";
import { examService } from "@/services/examService";
import { useLocation } from "wouter";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!user) {
      setLocation("/auth");
    }
  }, [user, setLocation]);

  const { data: userStats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/users/stats"],
    enabled: !!user,
  });

  const { data: userProgress, isLoading: progressLoading } = useQuery({
    queryKey: ["/api/users/progress"],
    enabled: !!user,
  });

  const { data: recentExams, isLoading: examsLoading } = useQuery({
    queryKey: ["/api/exams"],
    enabled: !!user,
  });

  const { data: leaderboard, isLoading: leaderboardLoading } = useQuery({
    queryKey: ["/api/leaderboard"],
    queryFn: () => examService.getLeaderboard(10),
    enabled: !!user,
  });

  if (!user) {
    return null;
  }

  const statsCards = [
    {
      title: "Total Exams",
      value: userStats?.totalExamsTaken || 0,
      icon: "fas fa-pen",
      color: "bg-blue-500",
    },
    {
      title: "Average Score",
      value: `${userStats?.averageScore || 0}%`,
      icon: "fas fa-chart-line",
      color: "bg-green-500",
    },
    {
      title: "Practice Sessions",
      value: userStats?.totalPracticesSessions || 0,
      icon: "fas fa-dumbbell",
      color: "bg-purple-500",
    },
    {
      title: "Current Streak",
      value: `${userStats?.currentStreak || 0} days`,
      icon: "fas fa-fire",
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="max-w-4xl mx-auto p-4">
        {/* Welcome Section */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Welcome back, {user.firstName}!
          </h1>
          <p className="text-gray-600">
            Ready to continue your UTME preparation journey?
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Button
            onClick={() => setLocation("/exam")}
            className="h-20 bg-primary hover:bg-primary-dark text-white rounded-xl"
          >
            <div className="text-center">
              <i className="fas fa-pen text-2xl mb-2"></i>
              <div className="font-bold">Take Exam</div>
            </div>
          </Button>
          <Button
            onClick={() => setLocation("/practice")}
            variant="outline"
            className="h-20 rounded-xl border-2"
          >
            <div className="text-center">
              <i className="fas fa-dumbbell text-2xl mb-2"></i>
              <div className="font-bold">Practice</div>
            </div>
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {statsCards.map((stat, index) => (
            <Card key={index} className="p-4">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <i className={`${stat.icon} text-white text-xl`}></i>
                </div>
                <div>
                  <p className="text-sm text-gray-600">{stat.title}</p>
                  <p className="text-xl font-bold">{stat.value}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <Card className="lg:col-span-2 p-6">
            <h3 className="text-lg font-bold mb-4">Recent Activity</h3>
            {examsLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : recentExams && recentExams.length > 0 ? (
              <div className="space-y-4">
                {recentExams.slice(0, 5).map((exam: any) => (
                  <div key={exam.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{exam.examType.toUpperCase()} Exam</p>
                      <p className="text-sm text-gray-600">
                        Score: {exam.score}% | {exam.correctAnswers}/{exam.totalQuestions}
                      </p>
                    </div>
                    <div className="text-sm text-gray-500">
                      {new Date(exam.startedAt).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center text-gray-500 py-8">
                <i className="fas fa-clipboard-list text-4xl mb-4 text-gray-300"></i>
                <p>No recent activity</p>
                <p className="text-sm">Start practicing to see your progress here</p>
              </div>
            )}
          </Card>

          {/* Leaderboard */}
          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Top Performers</h3>
            {leaderboardLoading ? (
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-10 bg-gray-200 rounded mb-2"></div>
                  </div>
                ))}
              </div>
            ) : leaderboard && leaderboard.length > 0 ? (
              <div className="space-y-3">
                {leaderboard.map((entry: any, index: number) => (
                  <div key={entry.id} className="flex items-center space-x-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      index === 0 ? 'bg-yellow-500 text-white' :
                      index === 1 ? 'bg-gray-400 text-white' :
                      index === 2 ? 'bg-orange-600 text-white' :
                      'bg-gray-200 text-gray-600'
                    }`}>
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">
                        {entry.user ? `${entry.user.firstName} ${entry.user.lastName}` : 'Anonymous'}
                      </p>
                      <p className="text-xs text-gray-500">{entry.averageScore}% avg</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center text-gray-500 py-4">
                <i className="fas fa-trophy text-3xl mb-2 text-gray-300"></i>
                <p className="text-sm">No rankings yet</p>
              </div>
            )}
          </Card>
        </div>

        {/* Study Resources */}
        <Card className="mt-6 p-6">
          <h3 className="text-lg font-bold mb-4">Study Resources</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors">
              <i className="fas fa-video text-2xl text-blue-600 mb-2"></i>
              <p className="font-medium">Video Lessons</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100 transition-colors">
              <i className="fas fa-book text-2xl text-green-600 mb-2"></i>
              <p className="font-medium">Study Notes</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg cursor-pointer hover:bg-purple-100 transition-colors">
              <i className="fas fa-flask text-2xl text-purple-600 mb-2"></i>
              <p className="font-medium">Science Lab</p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg cursor-pointer hover:bg-orange-100 transition-colors">
              <i className="fas fa-calculator text-2xl text-orange-600 mb-2"></i>
              <p className="font-medium">Math Tools</p>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
