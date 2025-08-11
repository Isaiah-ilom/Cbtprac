import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();

  const handleNavigation = (path: string) => {
    setLocation(path);
    onClose();
  };

  const handleLogout = () => {
    logout();
    setLocation("/");
    onClose();
  };

  const navItems = [
    { path: "/dashboard", icon: "fas fa-home", label: "Dashboard" },
    { path: "/exam", icon: "fas fa-pen", label: "Take Exam" },
    { path: "/practice", icon: "fas fa-dumbbell", label: "Practice" },
    { path: "/profile", icon: "fas fa-user", label: "Profile" },
  ];

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}
      
      <div className={`fixed inset-y-0 left-0 w-80 bg-white shadow-xl z-50 transform transition-transform ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="p-6 bg-primary text-white">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <i className="fas fa-user text-white text-xl"></i>
            </div>
            <div>
              <h3 className="font-bold">
                {user ? `${user.firstName} ${user.lastName}` : "Guest User"}
              </h3>
              <p className="text-sm opacity-75">
                {user?.email || "Not logged in"}
              </p>
            </div>
          </div>
        </div>
        
        <nav className="p-4">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.path}>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-left hover:bg-gray-100"
                  onClick={() => handleNavigation(item.path)}
                >
                  <i className={`${item.icon} text-gray-600 mr-3`}></i>
                  <span>{item.label}</span>
                </Button>
              </li>
            ))}
            
            {user && (
              <li>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-left hover:bg-red-50 text-red-600"
                  onClick={handleLogout}
                >
                  <i className="fas fa-sign-out-alt text-red-600 mr-3"></i>
                  <span>Logout</span>
                </Button>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </>
  );
}
