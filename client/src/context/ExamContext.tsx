import { createContext, useContext, useState, ReactNode } from "react";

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

interface Subject {
  name: string;
  displayName: string;
  questions: Question[];
}

interface ExamContextType {
  currentQuestion: Question | null;
  currentQuestionIndex: number;
  totalQuestions: number;
  subjects: Subject[];
  answers: Record<string, string>;
  flaggedQuestions: string[];
  isExamStarted: boolean;
  examId: string | null;
  startExam: (subjects: string[]) => Promise<void>;
  updateAnswer: (questionId: string, answer: string) => void;
  flagQuestion: (questionId: string) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  goToQuestion: (questionNumber: number) => void;
  submitExam: () => Promise<void>;
  isLoading: boolean;
}

export const ExamContext = createContext<ExamContextType | undefined>(undefined);

export function ExamProvider({ children }: { children: ReactNode }) {
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<string[]>([]);
  const [isExamStarted, setIsExamStarted] = useState(false);
  const [examId, setExamId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [allQuestions, setAllQuestions] = useState<Question[]>([]);

  const startExam = async (selectedSubjects: string[]) => {
    setIsLoading(true);
    try {
      const allSubjectQuestions: Question[] = [];
      const subjectData: Subject[] = [];

      for (const subject of selectedSubjects) {
        const response = await fetch(`/api/questions?subject=${subject}&count=40`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
          },
        });
        
        if (!response.ok) throw new Error('Failed to fetch questions');
        
        const data = await response.json();
        const questions: Question[] = data.data.map((q: any, index: number) => ({
          id: `${subject}_${index + 1}`,
          number: allSubjectQuestions.length + index + 1,
          question: q.question,
          option: q.option,
          answer: q.answer,
          solution: q.solution,
          section: subject,
          image: q.image,
        }));

        allSubjectQuestions.push(...questions);
        subjectData.push({
          name: subject,
          displayName: subject.charAt(0).toUpperCase() + subject.slice(1),
          questions,
        });
      }

      setAllQuestions(allSubjectQuestions);
      setSubjects(subjectData);
      setTotalQuestions(allSubjectQuestions.length);
      setCurrentQuestion(allSubjectQuestions[0]);
      setCurrentQuestionIndex(0);
      setIsExamStarted(true);

      // Create exam attempt record
      const examResponse = await fetch('/api/exams/start', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          examType: 'utme',
          subjects: selectedSubjects,
          totalQuestions: allSubjectQuestions.length,
          timeAllocated: 150, // 2.5 hours
          answers: {},
        }),
      });

      if (!examResponse.ok) throw new Error('Failed to start exam');
      
      const examData = await examResponse.json();
      setExamId(examData.id);
    } catch (error) {
      console.error('Failed to start exam:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateAnswer = (questionId: string, answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const flagQuestion = (questionId: string) => {
    setFlaggedQuestions(prev => 
      prev.includes(questionId) 
        ? prev.filter(id => id !== questionId)
        : [...prev, questionId]
    );
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < allQuestions.length - 1) {
      const newIndex = currentQuestionIndex + 1;
      setCurrentQuestionIndex(newIndex);
      setCurrentQuestion(allQuestions[newIndex]);
    }
  };

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      const newIndex = currentQuestionIndex - 1;
      setCurrentQuestionIndex(newIndex);
      setCurrentQuestion(allQuestions[newIndex]);
    }
  };

  const goToQuestion = (questionNumber: number) => {
    const index = questionNumber - 1;
    if (index >= 0 && index < allQuestions.length) {
      setCurrentQuestionIndex(index);
      setCurrentQuestion(allQuestions[index]);
    }
  };

  const submitExam = async () => {
    if (!examId) return;

    setIsLoading(true);
    try {
      const correctAnswers = Object.keys(answers).reduce((count, questionId) => {
        const question = allQuestions.find(q => q.id === questionId);
        return count + (question && answers[questionId] === question.answer ? 1 : 0);
      }, 0);

      const score = Math.round((correctAnswers / totalQuestions) * 100);

      await fetch(`/api/exams/${examId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          answers,
          flaggedQuestions,
          answeredQuestions: Object.keys(answers).length,
          correctAnswers,
          score,
          isCompleted: true,
        }),
      });

      // Reset exam state
      setIsExamStarted(false);
      setExamId(null);
      setAnswers({});
      setFlaggedQuestions([]);
      setCurrentQuestion(null);
      setCurrentQuestionIndex(0);
    } catch (error) {
      console.error('Failed to submit exam:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ExamContext.Provider value={{
      currentQuestion,
      currentQuestionIndex,
      totalQuestions,
      subjects,
      answers,
      flaggedQuestions,
      isExamStarted,
      examId,
      startExam,
      updateAnswer,
      flagQuestion,
      nextQuestion,
      previousQuestion,
      goToQuestion,
      submitExam,
      isLoading,
    }}>
      {children}
    </ExamContext.Provider>
  );
}

export function useExam() {
  const context = useContext(ExamContext);
  if (context === undefined) {
    throw new Error("useExam must be used within an ExamProvider");
  }
  return context;
}
