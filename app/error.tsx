'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AlertCircle, RefreshCcw, Home } from 'lucide-react';
import Link from 'next/link';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="flex h-[calc(100vh-4rem)] w-full flex-col items-center justify-center px-4 text-center">
            <div className="mb-6 rounded-full bg-red-50 p-4 dark:bg-red-900/10">
                <AlertCircle className="h-12 w-12 text-red-600" />
            </div>
            <h2 className="mb-2 text-3xl font-black tracking-tight text-gray-900 dark:text-white">
                Something went wrong!
            </h2>
            <p className="mb-8 max-w-md text-gray-500 dark:text-gray-400">
                An unexpected error occurred. We've been notified and are working on a fix.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
                <Button
                    onClick={reset}
                    className="bg-green-600 hover:bg-green-700 font-bold h-12 px-8 rounded-full shadow-lg transition-all"
                >
                    <RefreshCcw className="mr-2 h-4 w-4" /> Try again
                </Button>
                <Link href="/">
                    <Button variant="outline" className="font-bold h-12 px-8 rounded-full border-2 transition-all">
                        <Home className="mr-2 h-4 w-4" /> Go Home
                    </Button>
                </Link>
            </div>
        </div>
    );
}
