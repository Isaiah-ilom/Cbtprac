import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface CalculatorProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Calculator({ isOpen, onClose }: CalculatorProps) {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  if (!isOpen) return null;

  const calculate = (firstOperand: number, secondOperand: number, operation: string): number => {
    switch (operation) {
      case "+":
        return firstOperand + secondOperand;
      case "-":
        return firstOperand - secondOperand;
      case "×":
        return firstOperand * secondOperand;
      case "÷":
        return firstOperand / secondOperand;
      case "%":
        return firstOperand % secondOperand;
      default:
        return secondOperand;
    }
  };

  const inputNumber = (num: string) => {
    if (waitingForOperand) {
      setDisplay(num);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  const inputOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay("0.");
      setWaitingForOperand(false);
    } else if (display.indexOf(".") === -1) {
      setDisplay(display + ".");
    }
  };

  const clear = () => {
    setDisplay("0");
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performCalculation = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const backspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay("0");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-70 flex items-center justify-center">
      <Card className="p-6 w-80 max-w-sm mx-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">Calculator</h3>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <i className="fas fa-times"></i>
          </Button>
        </div>
        
        {/* Display */}
        <div className="bg-gray-900 text-white p-4 rounded-lg mb-4 text-right">
          <div className="text-2xl font-mono break-all">{display}</div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-2">
          <Button
            variant="outline"
            onClick={clear}
            className="font-bold"
          >
            C
          </Button>
          <Button
            variant="outline"
            onClick={backspace}
            className="font-bold"
          >
            ⌫
          </Button>
          <Button
            variant="outline"
            onClick={() => inputOperation("%")}
            className="font-bold"
          >
            %
          </Button>
          <Button
            onClick={() => inputOperation("÷")}
            className="bg-accent-orange hover:bg-orange-600 text-white font-bold"
          >
            ÷
          </Button>
          
          <Button
            variant="outline"
            onClick={() => inputNumber("7")}
            className="font-bold"
          >
            7
          </Button>
          <Button
            variant="outline"
            onClick={() => inputNumber("8")}
            className="font-bold"
          >
            8
          </Button>
          <Button
            variant="outline"
            onClick={() => inputNumber("9")}
            className="font-bold"
          >
            9
          </Button>
          <Button
            onClick={() => inputOperation("×")}
            className="bg-accent-orange hover:bg-orange-600 text-white font-bold"
          >
            ×
          </Button>
          
          <Button
            variant="outline"
            onClick={() => inputNumber("4")}
            className="font-bold"
          >
            4
          </Button>
          <Button
            variant="outline"
            onClick={() => inputNumber("5")}
            className="font-bold"
          >
            5
          </Button>
          <Button
            variant="outline"
            onClick={() => inputNumber("6")}
            className="font-bold"
          >
            6
          </Button>
          <Button
            onClick={() => inputOperation("-")}
            className="bg-accent-orange hover:bg-orange-600 text-white font-bold"
          >
            -
          </Button>
          
          <Button
            variant="outline"
            onClick={() => inputNumber("1")}
            className="font-bold"
          >
            1
          </Button>
          <Button
            variant="outline"
            onClick={() => inputNumber("2")}
            className="font-bold"
          >
            2
          </Button>
          <Button
            variant="outline"
            onClick={() => inputNumber("3")}
            className="font-bold"
          >
            3
          </Button>
          <Button
            onClick={() => inputOperation("+")}
            className="bg-accent-orange hover:bg-orange-600 text-white font-bold"
          >
            +
          </Button>
          
          <Button
            variant="outline"
            onClick={() => inputNumber("0")}
            className="col-span-2 font-bold"
          >
            0
          </Button>
          <Button
            variant="outline"
            onClick={inputDecimal}
            className="font-bold"
          >
            .
          </Button>
          <Button
            onClick={performCalculation}
            className="bg-primary hover:bg-primary-dark text-white font-bold"
          >
            =
          </Button>
        </div>
      </Card>
    </div>
  );
}
