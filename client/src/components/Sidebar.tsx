import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [, setLocation] = useLocation();
  const { user, logout } = useAuth();

  const handleNavigation = (path: string) => {
    setLocation(path);
    onClose();
  };

  const handleLogout = () => {
    logout();
    setLocation("/");
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 w-80 bg-white shadow-xl z-50 transform transition-transform ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="p-6 bg-primary text-white">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              {user?.avatar ? (
                <img src={user.avatar} alt="Avatar" className="w-full h-full rounded-full" />
              ) : (
                <i className="fas fa-user text-white text-xl"></i>
              )}
            </div>
            <div>
              <h3 className="font-bold">
                {user ? `${user.firstName} ${user.lastName}` : "Guest User"}
              </h3>
              <p className="text-sm opacity-75">
                {user?.email || "guest@example.com"}
              </p>
            </div>
          </div>
        </div>
        
        <nav className="p-4">
          <ul className="space-y-2">
            <li>
              <button
                onClick={() => handleNavigation("/")}
                className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-100 transition-colors text-left"
              >
                <i className="fas fa-home text-gray-600"></i>
                <span>Home</span>
              </button>
            </li>
            {user && (
              <>
                <li>
                  <button
                    onClick={() => handleNavigation("/dashboard")}
                    className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-100 transition-colors text-left"
                  >
                    <i className="fas fa-chart-bar text-gray-600"></i>
                    <span>Dashboard</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleNavigation("/exam")}
                    className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-100 transition-colors text-left"
                  >
                    <i className="fas fa-pen text-gray-600"></i>
                    <span>Take Exam</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleNavigation("/practice")}
                    className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-100 transition-colors text-left"
                  >
                    <i className="fas fa-dumbbell text-gray-600"></i>
                    <span>Practice</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleNavigation("/results")}
                    className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-100 transition-colors text-left"
                  >
                    <i className="fas fa-chart-line text-gray-600"></i>
                    <span>Results</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleNavigation("/profile")}
                    className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-100 transition-colors text-left"
                  >
                    <i className="fas fa-user text-gray-600"></i>
                    <span>Profile</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-100 transition-colors text-left text-red-600"
                  >
                    <i className="fas fa-sign-out-alt text-red-600"></i>
                    <span>Logout</span>
                  </button>
                </li>
              </>
            )}
            {!user && (
              <li>
                <button
                  onClick={() => handleNavigation("/auth")}
                  className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-100 transition-colors text-left"
                >
                  <i className="fas fa-sign-in-alt text-gray-600"></i>
                  <span>Login</span>
                </button>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </>
  );
}
