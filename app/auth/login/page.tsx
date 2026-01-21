'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { API_BASE_URL, setUserSession } from '@/lib/api';
import { toast } from 'sonner';

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.detail || 'Login failed');
            }

            // Centralized session management
            setUserSession(data.access_token, data.user);
            toast.success(`Welcome back, ${data.user.full_name}!`);

            // Detailed role-based redirection with onboarding check
            if (data.user.role === 'ADMIN') {
                router.push('/admin/dashboard');
            } else if (data.user.role === 'VENDOR') {
                // Check if they need onboarding
                try {
                    const statusRes = await fetch(`${API_BASE_URL}/vendors/me/status`, {
                        headers: { 'Authorization': `Bearer ${data.access_token}` }
                    });
                    if (statusRes.ok) {
                        router.push('/vendor/dashboard');
                    } else {
                        router.push('/onboarding/vendor');
                    }
                } catch (err) {
                    router.push('/onboarding/vendor');
                }
            } else if (data.user.role === 'COURIER') {
                // Check if they need onboarding
                try {
                    const statusRes = await fetch(`${API_BASE_URL}/couriers/me/status`, {
                        headers: { 'Authorization': `Bearer ${data.access_token}` }
                    });
                    if (statusRes.ok) {
                        router.push('/courier/deliveries');
                    } else {
                        router.push('/onboarding/courier');
                    }
                } catch (err) {
                    router.push('/onboarding/courier');
                }
            } else {
                router.push('/products');
            }
        } catch (err: any) {
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
            <div className="w-full max-w-md space-y-8 bg-white p-8 shadow-xl rounded-3xl">
                <div>
                    <h2 className="mt-6 text-center text-4xl font-black tracking-tight text-gray-900">
                        Sign In
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        Access your Afrimart account
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="email" className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1 ml-1">Email address</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                className="h-12 block w-full rounded-xl border-gray-100 bg-gray-50 text-gray-900 ring-1 ring-inset ring-gray-200 focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm px-4"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1 ml-1">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="h-12 block w-full rounded-xl border-gray-100 bg-gray-50 text-gray-900 ring-1 ring-inset ring-gray-200 focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm px-4"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <Link href="/auth/register" className="text-xs font-bold text-green-600 hover:text-green-500">
                            Create new account
                        </Link>
                        <Link href="/auth/forgot-password" className="text-xs font-medium text-gray-500 hover:text-gray-400">
                            Forgot password?
                        </Link>
                    </div>

                    <Button
                        type="submit"
                        disabled={loading}
                        className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-lg shadow-green-600/20 transition-all"
                    >
                        {loading ? 'Authenticating...' : 'Sign In to Account'}
                    </Button>
                </form>
            </div>
        </div>
    );
}
