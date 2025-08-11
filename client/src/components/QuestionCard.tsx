import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

interface Question {
  id: string;
  number: number;
  question: string;
  option: {
    a: string;
    b: string;
    c: string;
    d: string;
  };
  answer: string;
  solution?: string;
  section: string;
  image?: string;
}

interface QuestionCardProps {
  question: Question;
  selectedAnswer?: string;
  onAnswerSelect: (answer: string) => void;
  isFlagged: boolean;
  onFlag: () => void;
}

export default function QuestionCard({
  question,
  selectedAnswer,
  onAnswerSelect,
  isFlagged,
  onFlag,
}: QuestionCardProps) {
  return (
    <Card className="p-6 mb-6">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-800">
          Question {question.number}
        </h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onFlag}
          className={`${isFlagged ? 'text-yellow-500' : 'text-gray-400'} hover:text-yellow-500 transition-colors`}
        >
          <i className="fas fa-flag"></i>
        </Button>
      </div>
      
      <div className="prose max-w-none mb-6">
        <div dangerouslySetInnerHTML={{ __html: question.question }} />
        {question.image && (
          <img 
            src={question.image} 
            alt="Question illustration" 
            className="max-w-full h-auto mt-4 rounded-lg"
          />
        )}
      </div>

      <RadioGroup 
        value={selectedAnswer || ""} 
        onValueChange={onAnswerSelect}
        className="space-y-3"
      >
        {Object.entries(question.option).map(([key, value]) => (
          <div key={key} className="flex items-start space-x-3">
            <RadioGroupItem 
              value={key.toUpperCase()} 
              id={`option-${key}`}
              className="mt-1"
            />
            <Label 
              htmlFor={`option-${key}`}
              className="flex-1 cursor-pointer p-4 border-2 border-gray-200 rounded-lg hover:border-primary transition-colors"
            >
              <strong>{key.toUpperCase()}.</strong> {value}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </Card>
  );
}
