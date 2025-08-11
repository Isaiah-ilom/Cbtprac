import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
  bgColor: string;
  iconColor: string;
  isNew?: boolean;
  path?: string;
  requiresAuth?: boolean;
  onClick?: () => void;
}

export default function FeatureCard({
  title,
  description,
  icon,
  bgColor,
  iconColor,
  isNew = false,
  path,
  requiresAuth = false,
  onClick,
}: FeatureCardProps) {
  const [, setLocation] = useLocation();
  const { user } = useAuth();

  const handleClick = () => {
    if (onClick) {
      onClick();
      return;
    }

    if (requiresAuth && !user) {
      setLocation("/auth");
      return;
    }

    if (path) {
      setLocation(path);
    }
  };

  return (
    <div
      className={`${bgColor} rounded-2xl p-6 text-center transition-transform hover:scale-105 cursor-pointer relative`}
      onClick={handleClick}
    >
      {isNew && (
        <span className="absolute -top-2 -right-2 bg-accent-orange text-white text-xs px-2 py-1 rounded-full font-bold">
          New
        </span>
      )}
      <div className={`w-12 h-12 ${iconColor} rounded-full flex items-center justify-center mx-auto mb-3`}>
        <i className={`${icon} text-white text-xl`}></i>
      </div>
      <h3 className="font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}
