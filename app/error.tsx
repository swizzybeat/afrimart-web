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
    console.error('Application Error:', error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6">
        <AlertCircle className="h-10 w-10 text-red-600" />
      </div>
      <h1 className="text-3xl font-black tracking-tight text-gray-900 mb-2">
        Something went wrong
      </h1>
      <p className="text-gray-500 max-w-md mb-8">
        An unexpected error occurred. We've been notified and are looking into it.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          onClick={() => reset()}
          className="bg-green-600 hover:bg-green-700 h-12 px-8 rounded-full font-bold transition-all"
        >
          <RefreshCcw className="mr-2 h-4 w-4" /> Try Again
        </Button>
        <Link href="/">
          <Button
            variant="outline"
            className="h-12 px-8 rounded-full font-bold border-2"
          >
            <Home className="mr-2 h-4 w-4" /> Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
