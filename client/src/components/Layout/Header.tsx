import { useAuth } from "@/hooks/useAuth";

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const { user } = useAuth();

  return (
    <header className="bg-primary text-white p-4 shadow-lg sticky top-0 z-40">
      <div className="flex items-center justify-between max-w-md mx-auto">
        <button 
          onClick={onMenuClick}
          className="text-white hover:text-gray-200 transition-colors"
        >
          <i className="fas fa-bars text-xl"></i>
        </button>
        
        <h1 className="text-xl font-bold">Ilom CBT</h1>
        
        <div className="flex items-center space-x-3">
          <button className="text-white hover:text-gray-200 transition-colors">
            <i className="fas fa-robot text-xl"></i>
          </button>
          <button className="text-white hover:text-gray-200 transition-colors">
            <i className="fas fa-question-circle text-xl"></i>
          </button>
          <button className="relative text-white hover:text-gray-200 transition-colors">
            <i className="fas fa-bell text-xl"></i>
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              1
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
