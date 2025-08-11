import { useState, useEffect } from "react";
import { useExam } from "@/hooks/useExam";
import { useTimer } from "@/hooks/useTimer";
import QuestionCard from "./QuestionCard";
import Timer from "./Timer";
import Calculator from "./Calculator";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ExamInterfaceProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ExamInterface({ isOpen, onClose }: ExamInterfaceProps) {
  const [showCalculator, setShowCalculator] = useState(false);
  const [currentSubject, setCurrentSubject] = useState("mathematics");
  
  const {
    currentQuestion,
    totalQuestions,
    subjects,
    answers,
    flaggedQuestions,
    updateAnswer,
    flagQuestion,
    nextQuestion,
    previousQuestion,
    goToQuestion,
    submitExam,
    isLoading,
  } = useExam();

  const { timeRemaining, isTimeUp } = useTimer(150); // 2.5 hours in minutes

  useEffect(() => {
    if (isTimeUp) {
      submitExam();
    }
  }, [isTimeUp, submitExam]);

  if (!isOpen) return null;

  const handleSubjectChange = (subject: string) => {
    setCurrentSubject(subject);
  };

  const getQuestionsBySubject = (subject: string) => {
    const subjectData = subjects.find(s => s.name === subject);
    return subjectData ? subjectData.questions : [];
  };

  const getQuestionStatus = (questionId: string) => {
    if (currentQuestion?.id === questionId) return "current";
    if (flaggedQuestions.includes(questionId)) return "flagged";
    if (answers[questionId]) return "answered";
    return "not-answered";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "current": return "bg-primary text-white";
      case "answered": return "bg-green-200 text-green-800";
      case "flagged": return "bg-yellow-200 text-yellow-800";
      default: return "bg-gray-200 text-gray-700 hover:bg-gray-300";
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 z-60">
      <div className="h-full flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-lg p-4">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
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
                <span className="font-bold">{currentQuestion?.number || 1}</span>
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
          {/* Question Area */}
          <main className="flex-1 p-6 overflow-y-auto">
            <div className="max-w-3xl mx-auto">
              {/* Subject Tabs */}
              <div className="flex space-x-4 mb-6 overflow-x-auto">
                {subjects.map((subject) => (
                  <Button
                    key={subject.name}
                    variant={currentSubject === subject.name ? "default" : "outline"}
                    onClick={() => handleSubjectChange(subject.name)}
                    className="min-w-fit"
                  >
                    {subject.displayName}
                  </Button>
                ))}
              </div>

              {/* Question Card */}
              {currentQuestion && (
                <QuestionCard
                  question={currentQuestion}
                  selectedAnswer={answers[currentQuestion.id]}
                  onAnswerSelect={(answer) => updateAnswer(currentQuestion.id, answer)}
                  isFlagged={flaggedQuestions.includes(currentQuestion.id)}
                  onFlag={() => flagQuestion(currentQuestion.id)}
                />
              )}

              {/* Navigation Controls */}
              <div className="flex justify-between items-center mt-6">
                <Button
                  variant="outline"
                  onClick={previousQuestion}
                  disabled={currentQuestion?.number === 1}
                >
                  <i className="fas fa-chevron-left mr-2"></i>
                  Previous
                </Button>
                
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    onClick={() => currentQuestion && flagQuestion(currentQuestion.id)}
                    className="text-yellow-600 border-yellow-600 hover:bg-yellow-50"
                  >
                    <i className="fas fa-flag mr-2"></i>
                    Flag
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => currentQuestion && updateAnswer(currentQuestion.id, "")}
                  >
                    Clear
                  </Button>
                </div>

                <Button
                  onClick={nextQuestion}
                  disabled={currentQuestion?.number === totalQuestions}
                  className="bg-primary hover:bg-primary-dark"
                >
                  Next
                  <i className="fas fa-chevron-right ml-2"></i>
                </Button>
              </div>
            </div>
          </main>

          {/* Question Navigator */}
          <aside className="w-80 bg-gray-50 p-4 border-l">
            <h3 className="font-bold text-gray-800 mb-4">Question Navigator</h3>
            
            {/* Subject Progress */}
            <div className="mb-6">
              <div className="text-sm text-gray-600 mb-2">
                {currentSubject}: {
                  Object.keys(answers).filter(id => 
                    getQuestionsBySubject(currentSubject).some(q => q.id === id)
                  ).length
                }/{getQuestionsBySubject(currentSubject).length} answered
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full" 
                  style={{
                    width: `${(Object.keys(answers).filter(id => 
                      getQuestionsBySubject(currentSubject).some(q => q.id === id)
                    ).length / getQuestionsBySubject(currentSubject).length) * 100}%`
                  }}
                ></div>
              </div>
            </div>

            {/* Question Grid */}
            <div className="grid grid-cols-5 gap-2 mb-6">
              {Array.from({ length: totalQuestions }, (_, i) => i + 1).map((num) => {
                const questionId = `q${num}`;
                const status = getQuestionStatus(questionId);
                return (
                  <button
                    key={num}
                    onClick={() => goToQuestion(num)}
                    className={`w-10 h-10 rounded-lg text-sm font-bold transition-colors ${getStatusColor(status)}`}
                  >
                    {num}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="space-y-2 text-sm mb-6">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-primary rounded"></div>
                <span>Current</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-green-200 rounded"></div>
                <span>Answered</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-yellow-200 rounded"></div>
                <span>Flagged</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-gray-200 rounded"></div>
                <span>Not Answered</span>
              </div>
            </div>

            <Button
              onClick={submitExam}
              className="w-full bg-red-600 hover:bg-red-700 text-white"
              disabled={isLoading}
            >
              {isLoading ? "Submitting..." : "Submit Exam"}
            </Button>
          </aside>
        </div>
      </div>

      {/* Calculator Modal */}
      <Calculator 
        isOpen={showCalculator} 
        onClose={() => setShowCalculator(false)} 
      />
    </div>
  );
}
