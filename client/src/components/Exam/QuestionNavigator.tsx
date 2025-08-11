import { Button } from "@/components/ui/button";

interface QuestionNavigatorProps {
  currentQuestionIndex: number;
  totalQuestions: number;
  answers: Record<string, string>;
  flaggedQuestions: Set<string>;
  onQuestionSelect: (index: number) => void;
  onSubmitExam: () => void;
}

export default function QuestionNavigator({
  currentQuestionIndex,
  totalQuestions,
  answers,
  flaggedQuestions,
  onQuestionSelect,
  onSubmitExam
}: QuestionNavigatorProps) {
  const getQuestionStatus = (index: number, questionId: string) => {
    if (index === currentQuestionIndex) return "current";
    if (answers[questionId]) return "answered";
    if (flaggedQuestions.has(questionId)) return "flagged";
    return "not-answered";
  };

  const getButtonClass = (status: string) => {
    switch (status) {
      case "current":
        return "w-10 h-10 bg-primary text-white rounded-lg text-sm font-bold";
      case "answered":
        return "w-10 h-10 bg-green-200 text-green-800 rounded-lg text-sm hover:bg-green-300 cursor-pointer";
      case "flagged":
        return "w-10 h-10 bg-yellow-200 text-yellow-800 rounded-lg text-sm hover:bg-yellow-300 cursor-pointer";
      default:
        return "w-10 h-10 bg-gray-200 text-gray-700 rounded-lg text-sm hover:bg-gray-300 cursor-pointer";
    }
  };

  const answeredCount = Object.keys(answers).length;
  const progressPercentage = (answeredCount / totalQuestions) * 100;

  return (
    <aside className="w-80 bg-gray-50 p-4 border-l overflow-y-auto">
      <h3 className="font-bold text-gray-800 mb-4">Question Navigator</h3>
      
      <div className="mb-6">
        <div className="text-sm text-gray-600 mb-2">
          Progress: {answeredCount}/{totalQuestions} answered
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-5 gap-2 mb-6">
        {Array.from({ length: totalQuestions }, (_, index) => {
          const questionId = `question-${index + 1}`;
          const status = getQuestionStatus(index, questionId);
          
          return (
            <button
              key={index}
              onClick={() => onQuestionSelect(index)}
              className={getButtonClass(status)}
              disabled={status === "current"}
            >
              {index + 1}
            </button>
          );
        })}
      </div>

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
        onClick={onSubmitExam}
        className="w-full bg-red-600 text-white hover:bg-red-700 font-bold py-3"
      >
        Submit Exam
      </Button>
    </aside>
  );
}
