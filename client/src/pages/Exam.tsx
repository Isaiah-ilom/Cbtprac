import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import ExamInterface from "@/components/Exam/ExamInterface";
import { useToast } from "@/hooks/use-toast";

export default function Exam() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [examStarted, setExamStarted] = useState(false);

  useEffect(() => {
    if (!user) {
      setLocation("/login");
      return;
    }

    const confirmStart = window.confirm(
      "You are about to start a UTME examination. This will be timed and once started, you cannot pause. Are you ready?"
    );

    if (confirmStart) {
      setExamStarted(true);
      toast({
        title: "Exam Started",
        description: "Good luck! Stay focused and manage your time wisely.",
      });
    } else {
      setLocation("/dashboard");
    }
  }, [user, setLocation, toast]);

  if (!user) {
    return null;
  }

  if (!examStarted) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <div className="text-center text-white">
          <div className="animate-pulse">
            <i className="fas fa-book-open text-6xl mb-4"></i>
            <p className="text-xl">Preparing your exam...</p>
          </div>
        </div>
      </div>
    );
  }

  return <ExamInterface />;
}
