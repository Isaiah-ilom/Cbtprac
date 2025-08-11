import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import Header from "@/components/Layout/Header";
import Sidebar from "@/components/Layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";

export default function Practice() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  if (!user) {
    setLocation("/login");
    return null;
  }

  const { data: subjectsData, isLoading } = useQuery({
    queryKey: ['/api/subjects'],
  });

  const subjects = subjectsData?.subjects || [];

  const practiceOptions = [
    {
      title: "Subject-wise Practice",
      description: "Practice questions by specific subjects",
      icon: "fas fa-book",
      action: "subject-practice"
    },
    {
      title: "Topic-based Practice",
      description: "Focus on specific topics within subjects",
      icon: "fas fa-list",
      action: "topic-practice"
    },
    {
      title: "Timed Practice",
      description: "Practice with time constraints like real exams",
      icon: "fas fa-stopwatch",
      action: "timed-practice"
    },
    {
      title: "Mixed Practice",
      description: "Random questions from all subjects",
      icon: "fas fa-random",
      action: "mixed-practice"
    }
  ];

  const handlePracticeStart = (action: string, subjectId?: string) => {
    console.log("Starting practice:", action, subjectId);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="max-w-4xl mx-auto p-4">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Practice Mode</h1>
          <p className="text-gray-600">Choose how you want to practice for your UTME</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {practiceOptions.map((option, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                    <i className={`${option.icon} text-white text-xl`}></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">{option.title}</h3>
                    <p className="text-sm text-gray-600">{option.description}</p>
                  </div>
                </div>
                <Button
                  onClick={() => handlePracticeStart(option.action)}
                  className="w-full mt-4 bg-primary hover:bg-primary-dark"
                >
                  Start Practice
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Practice by Subject</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8">
                <i className="fas fa-spinner fa-spin text-2xl text-gray-400 mb-4"></i>
                <p className="text-gray-600">Loading subjects...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {subjects.map((subject: any) => (
                  <Card key={subject.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900">{subject.name}</h4>
                          <p className="text-sm text-gray-600">{subject.description}</p>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => handlePracticeStart("subject-practice", subject.id)}
                          className="bg-primary hover:bg-primary-dark"
                        >
                          Practice
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
