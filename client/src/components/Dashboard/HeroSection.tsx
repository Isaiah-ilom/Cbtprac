export default function HeroSection() {
  return (
    <div className="p-4 bg-gradient-to-r from-primary to-secondary text-white">
      <div className="text-center mb-4">
        <p className="text-sm opacity-90">
          Need help?{" "}
          <a href="#" className="underline font-medium">
            Contact support team
          </a>
        </p>
      </div>
      
      <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-4 relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">LEARN</h2>
          <div className="bg-gray-900 text-white px-3 py-1 rounded text-sm inline-block mb-2">
            www.ilomcbt.com
          </div>
          <h3 className="text-2xl font-bold">DIFFERENTLY</h3>
        </div>
        
        <div className="absolute right-4 top-4 w-20 h-20 bg-white/30 rounded-full flex items-center justify-center">
          <i className="fas fa-user-graduate text-2xl text-white"></i>
        </div>
      </div>
    </div>
  );
}
