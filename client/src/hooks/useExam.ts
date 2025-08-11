import { useContext } from "react";
import { ExamContext } from "@/context/ExamContext";

export function useExam() {
  const context = useContext(ExamContext);
  if (context === undefined) {
    throw new Error("useExam must be used within an ExamProvider");
  }
  return context;
}
