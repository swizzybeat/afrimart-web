export default function Loading() {
    return (
      <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-gray-500 font-bold text-xs uppercase tracking-widest animate-pulse">
          Loading Afrimart...
        </p>
      </div>
    );
  }
