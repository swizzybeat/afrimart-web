'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { ArrowLeft, Mail } from 'lucide-react';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Mocking API call for now as backend might not have this endpoint yet
        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            setSubmitted(true);
            toast.success("Recovery email sent!");
        } catch (err) {
            toast.error("Failed to send recovery email");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
            <div className="w-full max-w-md space-y-8 bg-white p-8 shadow-xl rounded-3xl">
                <div>
                    <Link href="/auth/login" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-green-600 transition-colors mb-6">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to login
                    </Link>
                    <h2 className="text-center text-3xl font-black tracking-tight text-gray-900">
                        Forgot Password?
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        No worries, we'll send you reset instructions.
                    </p>
                </div>

                {!submitted ? (
                    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email address</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="Enter your email"
                                        className="pl-10 h-12 rounded-xl"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-lg transition-all"
                        >
                            {loading ? 'Sending...' : 'Send Reset Link'}
                        </Button>
                    </form>
                ) : (
                    <div className="mt-8 text-center space-y-6">
                        <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                            <Mail className="h-8 w-8 text-green-600" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-xl font-bold">Check your email</h3>
                            <p className="text-sm text-gray-500">
                                We've sent a password reset link to <span className="font-semibold text-gray-900">{email}</span>
                            </p>
                        </div>
                        <Button
                            variant="outline"
                            className="w-full h-12 rounded-xl border-2"
                            onClick={() => setSubmitted(false)}
                        >
                            Didn't receive it? Try again
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}
