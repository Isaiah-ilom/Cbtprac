import { useState, useEffect, useRef } from "react";

export function useTimer(initialMinutes: number) {
  const [timeRemaining, setTimeRemaining] = useState(initialMinutes);
  const [isRunning, setIsRunning] = useState(false);
  const [isTimeUp, setIsTimeUp] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout>();

  const start = () => {
    setIsRunning(true);
  };

  const pause = () => {
    setIsRunning(false);
  };

  const reset = (minutes: number = initialMinutes) => {
    setTimeRemaining(minutes);
    setIsTimeUp(false);
    setIsRunning(false);
  };

  useEffect(() => {
    if (isRunning && timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            setIsTimeUp(true);
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 60000); // Update every minute
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeRemaining]);

  // Auto-start timer when initialized
  useEffect(() => {
    if (initialMinutes > 0) {
      start();
    }
  }, [initialMinutes]);

  return {
    timeRemaining,
    isRunning,
    isTimeUp,
    start,
    pause,
    reset,
  };
}
