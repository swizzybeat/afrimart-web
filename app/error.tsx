'use client';

import { Button } from "@/components/ui/button";
import { AlertCircle, RefreshCcw, Home } from "lucide-react";
import Link from "next/link";

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
            <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-6">
                <AlertCircle className="h-10 w-10" />
            </div>
            <h1 className="text-4xl font-black text-gray-900 mb-2">Something went wrong</h1>
            <p className="text-muted-foreground max-w-md mb-8">
                We encountered an unexpected error. Don&apos;t worry, your data is safe. Let&apos;s try to get you back on track.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
                <Button onClick={() => reset()} size="lg" className="rounded-full bg-gray-900 hover:bg-black px-8">
                    <RefreshCcw className="mr-2 h-4 w-4" /> Try Again
                </Button>
                <Link href="/">
                    <Button variant="outline" size="lg" className="rounded-full px-8 border-2">
                        <Home className="mr-2 h-4 w-4" /> Back to Home
                    </Button>
                </Link>
            </div>
            {process.env.NODE_ENV === 'development' && (
                <div className="mt-12 p-4 bg-gray-50 rounded-xl border text-left max-w-2xl overflow-auto">
                    <p className="text-xs font-mono text-red-800">{error.message}</p>
                    <p className="text-[10px] font-mono text-gray-400 mt-2">{error.digest}</p>
                </div>
            )}
        </div>
    );
}
