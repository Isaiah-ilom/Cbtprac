interface TimerProps {
  timeRemaining: number; // in minutes
}

export default function Timer({ timeRemaining }: TimerProps) {
  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    const secs = 0; // Since we're working with minutes, seconds will always be 0
    
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimeColor = () => {
    if (timeRemaining <= 30) return "text-red-600"; // Last 30 minutes
    if (timeRemaining <= 60) return "text-yellow-600"; // Last hour
    return "text-gray-600";
  };

  return (
    <div className="flex items-center space-x-2 bg-red-50 px-3 py-2 rounded-lg">
      <i className="fas fa-clock text-red-600"></i>
      <span className={`font-mono font-bold ${getTimeColor()}`}>
        {formatTime(timeRemaining)}
      </span>
    </div>
  );
}
