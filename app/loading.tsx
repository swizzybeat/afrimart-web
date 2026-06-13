export default function Loading() {
    return (
        <div className="flex h-[calc(100vh-4rem)] w-full items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-green-600 border-t-transparent"></div>
                <p className="text-sm font-bold uppercase tracking-widest text-gray-500 animate-pulse">
                    Loading Afrimart...
                </p>
            </div>
        </div>
    );
}
