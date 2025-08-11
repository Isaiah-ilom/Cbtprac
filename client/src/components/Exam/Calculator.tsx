import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface CalculatorProps {
  onClose: () => void;
}

export default function Calculator({ onClose }: CalculatorProps) {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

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

  const calculate = (firstValue: number, secondValue: number, operation: string) => {
    switch (operation) {
      case "+":
        return firstValue + secondValue;
      case "-":
        return firstValue - secondValue;
      case "×":
        return firstValue * secondValue;
      case "÷":
        return firstValue / secondValue;
      case "%":
        return firstValue % secondValue;
      default:
        return secondValue;
    }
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

  const clear = () => {
    setDisplay("0");
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay("0.");
      setWaitingForOperand(false);
    } else if (display.indexOf(".") === -1) {
      setDisplay(display + ".");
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
      <Card className="w-80 max-w-sm mx-4 shadow-2xl">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">Calculator</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              <i className="fas fa-times"></i>
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="bg-gray-900 text-white p-4 rounded-lg text-right">
            <div className="text-2xl font-mono overflow-hidden">{display}</div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            <Button
              onClick={clear}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold"
            >
              C
            </Button>
            <Button
              onClick={backspace}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold"
            >
              ⌫
            </Button>
            <Button
              onClick={() => inputOperation("%")}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold"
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
              onClick={() => inputNumber("7")}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold"
            >
              7
            </Button>
            <Button
              onClick={() => inputNumber("8")}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold"
            >
              8
            </Button>
            <Button
              onClick={() => inputNumber("9")}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold"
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
              onClick={() => inputNumber("4")}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold"
            >
              4
            </Button>
            <Button
              onClick={() => inputNumber("5")}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold"
            >
              5
            </Button>
            <Button
              onClick={() => inputNumber("6")}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold"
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
              onClick={() => inputNumber("1")}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold"
            >
              1
            </Button>
            <Button
              onClick={() => inputNumber("2")}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold"
            >
              2
            </Button>
            <Button
              onClick={() => inputNumber("3")}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold"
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
              onClick={() => inputNumber("0")}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold col-span-2"
            >
              0
            </Button>
            <Button
              onClick={inputDecimal}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold"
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
        </CardContent>
      </Card>
    </div>
  );
}
