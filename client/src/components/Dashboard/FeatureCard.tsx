import { useLocation } from "wouter";

interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
  bgColor: string;
  iconColor: string;
  isNew?: boolean;
  route: string;
}

interface FeatureCardProps {
  feature: Feature;
}

export default function FeatureCard({ feature }: FeatureCardProps) {
  const [, setLocation] = useLocation();

  const handleClick = () => {
    setLocation(feature.route);
  };

  return (
    <div 
      className={`${feature.bgColor} rounded-2xl p-6 text-center transition-transform hover:scale-105 cursor-pointer relative`}
      onClick={handleClick}
    >
      {feature.isNew && (
        <span className="absolute -top-2 -right-2 bg-accent-orange text-white text-xs px-2 py-1 rounded-full font-bold">
          New
        </span>
      )}
      
      <div className={`w-12 h-12 ${feature.iconColor} rounded-full flex items-center justify-center mx-auto mb-3`}>
        <i className={`${feature.icon} text-white text-xl`}></i>
      </div>
      
      <h3 className="font-bold text-gray-800 mb-2">{feature.title}</h3>
      <p className="text-sm text-gray-600">{feature.description}</p>
    </div>
  );
}
