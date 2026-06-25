export default function GlobalLoading() {
    return (
        <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-[100] flex flex-col items-center justify-center">
            <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-gray-900 font-black text-xs uppercase tracking-[0.3em]">Afrimart is Loading</p>
        </div>
    );
}
