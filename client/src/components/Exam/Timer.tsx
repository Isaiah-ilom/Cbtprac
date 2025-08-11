import { useEffect, useState } from "react";

interface TimerProps {
  timeRemaining: number;
}

export default function Timer({ timeRemaining }: TimerProps) {
  const [time, setTime] = useState(timeRemaining);

  useEffect(() => {
    setTime(timeRemaining);
  }, [timeRemaining]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimerColor = () => {
    if (time <= 300) return "text-red-600 bg-red-50"; // Last 5 minutes
    if (time <= 1800) return "text-orange-600 bg-orange-50"; // Last 30 minutes
    return "text-red-600 bg-red-50"; // Default red as in design
  };

  return (
    <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${getTimerColor()}`}>
      <i className="fas fa-clock"></i>
      <span className="font-mono font-bold">
        {formatTime(time)}
      </span>
    </div>
  );
}
