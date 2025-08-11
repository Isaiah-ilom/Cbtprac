export default function BookOpeningLoader() {
  return (
    <div className="fixed inset-0 bg-primary z-50 flex items-center justify-center book-opening">
      <div className="text-center animate-book-open">
        <div className="w-32 h-32 mx-auto mb-4 bg-white rounded-2xl shadow-2xl flex items-center justify-center">
          <i className="fas fa-book-open text-4xl text-primary"></i>
        </div>
        <h2 className="text-white text-2xl font-bold mb-2">Ilom CBT</h2>
        <p className="text-white/80">Opening your learning journey...</p>
      </div>
    </div>
  );
}
