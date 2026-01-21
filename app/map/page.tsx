'use client';

import dynamic from 'next/dynamic';

const MapComponent = dynamic(() => import('@/components/Map'), {
    ssr: false,
    loading: () => <div className="h-[calc(100vh-4rem)] bg-gray-100 flex flex-col items-center justify-center space-y-4">
        <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-900 font-bold uppercase tracking-widest text-xs">Initializing Afrimart Map...</p>
    </div>
});

export default function MapPage() {
    return (
        <div className="h-[calc(100vh-4rem)] w-full overflow-hidden">
            <MapComponent />
        </div>
    );
}
