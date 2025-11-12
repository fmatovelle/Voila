export default function Loading() {
  return (
    <div className="min-h-screen bg-voila-cream flex items-center justify-center">
      <div className="text-center">
        <div className="w-20 h-20 bg-voila-red rounded-full mx-auto mb-4 animate-pulse flex items-center justify-center">
          <span className="text-3xl font-display font-bold text-white">V</span>
        </div>
        <p className="text-voila-text font-display">Loading...</p>
      </div>
    </div>
  );
}
