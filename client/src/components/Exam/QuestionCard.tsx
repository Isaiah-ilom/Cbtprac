import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface Question {
  id: string;
  questionText: string;
  options: { A: string; B: string; C: string; D: string };
  correctAnswer: string;
}

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  selectedAnswer?: string;
  isFlagged: boolean;
  onAnswerSelect: (answer: string) => void;
  onFlag: () => void;
}

export default function QuestionCard({
  question,
  questionNumber,
  selectedAnswer,
  isFlagged,
  onAnswerSelect,
  onFlag
}: QuestionCardProps) {
  const options = ['A', 'B', 'C', 'D'];

  return (
    <Card className="shadow-lg mb-6">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-800">
            Question {questionNumber}
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={onFlag}
            className={`transition-colors ${
              isFlagged 
                ? "text-yellow-600 hover:text-yellow-700" 
                : "text-gray-400 hover:text-yellow-500"
            }`}
          >
            <i className="fas fa-flag"></i>
          </Button>
        </div>
        
        <div className="prose max-w-none mb-6">
          <p className="text-gray-800 leading-relaxed">{question.questionText}</p>
        </div>

        <div className="space-y-3">
          {options.map((option) => (
            <label
              key={option}
              className={`flex items-start space-x-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                selectedAnswer === option
                  ? "border-primary bg-primary/5"
                  : "border-gray-200 hover:border-primary"
              }`}
            >
              <input
                type="radio"
                name={`question-${question.id}`}
                value={option}
                checked={selectedAnswer === option}
                onChange={() => onAnswerSelect(option)}
                className="mt-1 text-primary focus:ring-primary"
              />
              <span className="flex-1">
                <strong>{option}.</strong> {question.options[option as keyof typeof question.options]}
              </span>
            </label>
          ))}
        </div>

        <div className="flex justify-between items-center mt-6">
          <Button
            variant="outline"
            className="bg-gray-200 text-gray-700 hover:bg-gray-300"
          >
            <i className="fas fa-chevron-left mr-2"></i>
            Previous
          </Button>
          
          <div className="flex space-x-2">
            <Button
              onClick={onFlag}
              variant="outline"
              className={`${
                isFlagged
                  ? "bg-yellow-500 text-white hover:bg-yellow-600"
                  : "bg-yellow-50 text-yellow-700 hover:bg-yellow-100"
              }`}
            >
              <i className="fas fa-flag mr-2"></i>
              {isFlagged ? "Unflag" : "Flag"}
            </Button>
            
            <Button
              variant="outline"
              className="bg-gray-500 text-white hover:bg-gray-600"
              onClick={() => onAnswerSelect("")}
            >
              Clear
            </Button>
          </div>
          
          <Button className="bg-primary text-white hover:bg-primary-dark">
            Next
            <i className="fas fa-chevron-right ml-2"></i>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
