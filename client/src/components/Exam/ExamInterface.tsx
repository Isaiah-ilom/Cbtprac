import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Timer from "./Timer";
import QuestionCard from "./QuestionCard";
import QuestionNavigator from "./QuestionNavigator";
import Calculator from "./Calculator";
import { Button } from "@/components/ui/button";
import { useExam } from "@/hooks/useExam";
import { useToast } from "@/hooks/use-toast";

export default function ExamInterface() {
  const [showCalculator, setShowCalculator] = useState(false);
  const [currentSubject, setCurrentSubject] = useState("mathematics");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const {
    currentQuestion,
    currentQuestionIndex,
    totalQuestions,
    timeRemaining,
    answers,
    flaggedQuestions,
    submitAnswer,
    flagQuestion,
    navigateToQuestion,
    submitExam
  } = useExam();

  const subjects = [
    { id: "mathematics", name: "Mathematics", color: "bg-primary" },
    { id: "english", name: "English", color: "bg-blue-500" },
    { id: "physics", name: "Physics", color: "bg-green-500" },
    { id: "chemistry", name: "Chemistry", color: "bg-purple-500" },
  ];

  const handleCloseExam = () => {
    const confirm = window.confirm("Are you sure you want to exit the exam? Your progress will be lost.");
    if (confirm) {
      setLocation("/dashboard");
    }
  };

  const handleSubmitExam = async () => {
    const confirm = window.confirm("Are you sure you want to submit your exam? This action cannot be undone.");
    if (confirm) {
      try {
        await submitExam();
        toast({
          title: "Exam Submitted",
          description: "Your exam has been submitted successfully!",
        });
        setLocation("/dashboard");
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to submit exam. Please try again.",
        });
      }
    }
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-black/90 z-50">
      <div className="h-full flex flex-col">
        <header className="bg-white shadow-lg p-4">
          <div className="flex items-center justify-between max-w-6xl mx-auto">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCloseExam}
                className="text-gray-600 hover:text-gray-800"
              >
                <i className="fas fa-times text-xl"></i>
              </Button>
              <h2 className="text-lg font-bold">UTME Examination</h2>
            </div>
            
            <div className="flex items-center space-x-6">
              <Timer timeRemaining={timeRemaining} />
              
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Question</span>
                <span className="font-bold">{currentQuestionIndex + 1}</span>
                <span className="text-gray-400">/</span>
                <span className="text-gray-600">{totalQuestions}</span>
              </div>
              
              <Button
                onClick={() => setShowCalculator(true)}
                className="bg-primary text-white hover:bg-primary-dark"
              >
                <i className="fas fa-calculator mr-2"></i>
                Calculator
              </Button>
            </div>
          </div>
        </header>

        <div className="flex-1 flex">
          <main className="flex-1 p-6 overflow-y-auto">
            <div className="max-w-4xl mx-auto">
              <div className="flex space-x-4 mb-6">
                {subjects.map((subject) => (
                  <Button
                    key={subject.id}
                    onClick={() => setCurrentSubject(subject.id)}
                    className={`px-4 py-2 rounded-lg font-medium ${
                      currentSubject === subject.id
                        ? `${subject.color} text-white`
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    {subject.name}
                  </Button>
                ))}
              </div>

              {currentQuestion && (
                <QuestionCard
                  question={currentQuestion}
                  questionNumber={currentQuestionIndex + 1}
                  selectedAnswer={answers[currentQuestion.id]}
                  isFlagged={flaggedQuestions.has(currentQuestion.id)}
                  onAnswerSelect={(answer) => submitAnswer(currentQuestion.id, answer)}
                  onFlag={() => flagQuestion(currentQuestion.id)}
                />
              )}
            </div>
          </main>

          <QuestionNavigator
            currentQuestionIndex={currentQuestionIndex}
            totalQuestions={totalQuestions}
            answers={answers}
            flaggedQuestions={flaggedQuestions}
            onQuestionSelect={navigateToQuestion}
            onSubmitExam={handleSubmitExam}
          />
        </div>
      </div>

      {showCalculator && (
        <Calculator onClose={() => setShowCalculator(false)} />
      )}
    </div>
  );
}
