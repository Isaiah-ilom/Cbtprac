import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import FeatureCard from "@/components/FeatureCard";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const features = [
    {
      title: "Practice For UTME",
      description: "With exactly 31,358 questions offline",
      icon: "fas fa-rocket",
      bgColor: "bg-blue-100",
      iconColor: "bg-blue-500",
      path: "/practice",
      requiresAuth: true,
    },
    {
      title: "Classroom",
      description: "Study Materials, Exercises and AI Tutor",
      icon: "fas fa-chalkboard",
      bgColor: "bg-pink-100",
      iconColor: "bg-accent-pink",
      isNew: true,
      path: "/dashboard",
      requiresAuth: true,
    },
    {
      title: "Science Note",
      description: "Intelligent Digital Note For Maths And Science",
      icon: "fas fa-flask",
      bgColor: "bg-green-100",
      iconColor: "bg-primary",
      isNew: true,
      path: "/dashboard",
      requiresAuth: true,
    },
    {
      title: "Question Search",
      description: "Search past questions quickly and easily",
      icon: "fas fa-search",
      bgColor: "bg-gray-100",
      iconColor: "bg-gray-600",
      path: "/practice",
      requiresAuth: true,
    },
    {
      title: "Performance Analysis",
      description: "Insightful analysis on your result",
      icon: "fas fa-chart-line",
      bgColor: "bg-gray-200",
      iconColor: "bg-gray-700",
      path: "/results",
      requiresAuth: true,
    },
    {
      title: "Educational Games",
      description: "Have fun while learning",
      icon: "fas fa-gamepad",
      bgColor: "bg-yellow-100",
      iconColor: "bg-yellow-600",
      path: "/dashboard",
      requiresAuth: true,
    },
    {
      title: "Leaderboard",
      description: "Find out how you rank among other users",
      icon: "fas fa-trophy",
      bgColor: "bg-purple-100",
      iconColor: "bg-accent-purple",
      path: "/dashboard",
      requiresAuth: true,
    },
    {
      title: "UTME Literature Books",
      description: "Summary of prescribed literature textbooks",
      icon: "fas fa-book",
      bgColor: "bg-purple-50",
      iconColor: "bg-accent-purple",
      path: "/dashboard",
      requiresAuth: true,
    },
    {
      title: "UTME Challenge",
      description: "Compete in real time with your peers and win prizes",
      icon: "fas fa-medal",
      bgColor: "bg-pink-50",
      iconColor: "bg-accent-pink",
      path: "/exam",
      requiresAuth: true,
    },
    {
      title: "Career And Institution",
      description: "Find the right career and institution for you",
      icon: "fas fa-university",
      bgColor: "bg-blue-50",
      iconColor: "bg-accent-blue",
      path: "/dashboard",
      requiresAuth: true,
    },
    {
      title: "Dictionary",
      description: "Get definitions of words offline",
      icon: "fas fa-book-open",
      bgColor: "bg-pink-50",
      iconColor: "bg-accent-pink",
      path: "/dashboard",
      requiresAuth: false,
    },
  ];

  const handleActivateClick = () => {
    if (user) {
      setLocation("/exam");
    } else {
      setLocation("/auth");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="max-w-md mx-auto bg-white min-h-screen">
        {/* Welcome Section */}
        <div className="p-4 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="text-center mb-4">
            <p className="text-sm opacity-90">
              Need help?{" "}
              <a href="#" className="underline font-medium">
                Contact support team
              </a>
            </p>
          </div>

          {/* Hero Banner */}
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-4 relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-2">LEARN</h2>
              <div className="bg-gray-900 text-white px-3 py-1 rounded text-sm inline-block mb-2">
                www.ilomcbt.com
              </div>
              <h3 className="text-2xl font-bold">DIFFERENTLY</h3>
            </div>
            <div className="absolute right-4 top-4 w-20 h-20 bg-white/30 rounded-full flex items-center justify-center">
              <i className="fas fa-user-graduate text-2xl text-white"></i>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="p-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {features.slice(0, 2).map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {features.slice(2, 4).map((feature, index) => (
              <FeatureCard key={index + 2} {...feature} />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {features.slice(4, 6).map((feature, index) => (
              <FeatureCard key={index + 4} {...feature} />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {features.slice(6, 8).map((feature, index) => (
              <FeatureCard key={index + 6} {...feature} />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {features.slice(8, 10).map((feature, index) => (
              <FeatureCard key={index + 8} {...feature} />
            ))}
          </div>

          <div className="w-full">
            <FeatureCard {...features[10]} />
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="p-4 pb-8">
          <Button
            onClick={handleActivateClick}
            className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 px-6 rounded-2xl text-lg shadow-lg"
          >
            ACTIVATE
          </Button>
        </div>

        {/* Floating Profile Button */}
        <div className="fixed bottom-6 right-6">
          <Button
            onClick={() => setLocation(user ? "/profile" : "/auth")}
            className="w-14 h-14 bg-primary hover:bg-primary-dark text-white rounded-full shadow-lg hover:scale-110 transition-all"
          >
            <i className="fas fa-user text-xl"></i>
          </Button>
        </div>
      </main>
    </div>
  );
}
