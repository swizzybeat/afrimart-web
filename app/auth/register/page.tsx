'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ShoppingBag, Store, Truck, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { setUserSession } from '@/lib/api';

const ROLES = [
    {
        id: 'BUYER',
        title: 'Buyer',
        description: 'I want to discover products and shop locally.',
        icon: ShoppingBag,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        borderColor: 'border-blue-200'
    },
    {
        id: 'VENDOR',
        title: 'Vendor/Seller',
        description: 'I want to list products and grow my business.',
        icon: Store,
        color: 'text-green-600',
        bg: 'bg-green-50',
        borderColor: 'border-green-200'
    },
    {
        id: 'COURIER',
        title: 'Courier/Delivery',
        description: 'I want to earn by delivering items nearby.',
        icon: Truck,
        color: 'text-purple-600',
        bg: 'bg-purple-50',
        borderColor: 'border-purple-200'
    }
];

export default function RegisterPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        phone: '',
        role: 'BUYER',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRoleSelect = (roleId: string) => {
        setFormData({ ...formData, role: roleId });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
            const res = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    full_name: formData.fullName, // Backend expects snake_case
                    email: formData.email,
                    password: formData.password,
                    phone: formData.phone,
                    role: formData.role
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.detail || data.message || 'Registration failed');
            }

            // Automically log them in or ask to login? 
            // The /register endpoint in FastAPI often returns the user. 
            // Let's assume we can login them immediately if the backend provides a token.
            // But usually, /register doesn't return a token. Let's see. 
            // If the user wants seamless flow, we would do a login request now.

            // For now, redirect to login with a message
            router.push(`/auth/login?registered=true&email=${encodeURIComponent(formData.email)}`);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-2xl space-y-10">
                <div className="text-center space-y-4">
                    <div className="flex justify-center mb-2">
                        <div className="bg-green-600 p-2 rounded-xl shadow-lg rotate-3">
                            <span className="text-white font-black text-xl italic drop-shadow-sm">A</span>
                        </div>
                    </div>
                    <h1 className="text-5xl font-black tracking-tighter text-gray-900 leading-none">
                        START YOUR <br /> <span className="text-green-600 uppercase">JOURNEY</span>
                    </h1>
                    <p className="text-gray-500 font-bold text-sm tracking-wide uppercase">
                        Join Africa&apos;s premier hyperlocal marketplace
                    </p>
                </div>

                <form className="space-y-12" onSubmit={handleSubmit}>
                    {/* User Type Selection */}
                    <div className="space-y-6">
                        <div className="flex items-center justify-between px-1">
                            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Step 1: I am a...</h2>
                            <span className="text-[10px] font-bold text-green-600 flex items-center gap-1">
                                <CheckCircle2 className="h-3 w-3" /> Selection Required
                            </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {ROLES.map((role) => {
                                const Icon = role.icon;
                                const isSelected = formData.role === role.id;
                                return (
                                    <div
                                        key={role.id}
                                        onClick={() => handleRoleSelect(role.id)}
                                        className={`relative group p-5 rounded-2xl border-2 transition-all cursor-pointer ${isSelected ? `${role.bg} ${role.borderColor} ring-1 ring-${role.id === 'BUYER' ? 'blue' : role.id === 'VENDOR' ? 'green' : 'purple'}-200` : 'border-gray-100 hover:border-gray-200 bg-white'}`}
                                    >
                                        <div className={`p-3 rounded-xl w-fit mb-4 transition-transform group-hover:scale-110 ${role.bg} ${role.color}`}>
                                            <Icon className="h-6 w-6" />
                                        </div>
                                        <h3 className={`font-black uppercase text-xs tracking-tighter mb-1 ${isSelected ? role.color : 'text-gray-900'}`}>{role.title}</h3>
                                        <p className="text-[10px] text-gray-500 font-medium leading-relaxed">{role.description}</p>

                                        {isSelected && (
                                            <div className="absolute top-4 right-4 text-green-600 bg-white rounded-full p-0.5 shadow-sm border border-green-100">
                                                <CheckCircle2 className="h-4 w-4" />
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Form Information */}
                    <div className="space-y-6">
                        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 px-1">Step 2: Account Information</h2>

                        {error && (
                            <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-3 text-xs font-bold border border-red-100 italic">
                                <AlertCircle className="h-4 w-4" /> {error}
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase text-gray-400 ml-1">Full Identity</label>
                                <input
                                    name="fullName"
                                    type="text"
                                    required
                                    placeholder="John Doe"
                                    className="w-full h-12 bg-gray-50 rounded-xl px-4 text-sm font-bold border-transparent focus:bg-white focus:border-green-600 focus:ring-0 transition-all placeholder:text-gray-300"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase text-gray-400 ml-1">Email Pipeline</label>
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    placeholder="your@email.com"
                                    className="w-full h-12 bg-gray-50 rounded-xl px-4 text-sm font-bold border-transparent focus:bg-white focus:border-green-600 focus:ring-0 transition-all placeholder:text-gray-300"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase text-gray-400 ml-1">Secure Key (Password)</label>
                                <input
                                    name="password"
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    className="w-full h-12 bg-gray-50 rounded-xl px-4 text-sm font-bold border-transparent focus:bg-white focus:border-green-600 focus:ring-0 transition-all placeholder:text-gray-300"
                                    value={formData.password}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase text-gray-400 ml-1">Comms (Phone)</label>
                                <input
                                    name="phone"
                                    type="tel"
                                    placeholder="+234..."
                                    className="w-full h-12 bg-gray-50 rounded-xl px-4 text-sm font-bold border-transparent focus:bg-white focus:border-green-600 focus:ring-0 transition-all placeholder:text-gray-300"
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="pt-4 space-y-6">
                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full h-14 bg-gray-900 hover:bg-black text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl transition-all flex items-center justify-center gap-2 group"
                        >
                            {loading ? (
                                <Loader2 className="h-5 w-5 animate-spin" />
                            ) : (
                                <>
                                    Establish Account
                                    <CheckCircle2 className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </>
                            )}
                        </Button>

                        <p className="text-center text-[10px] font-bold text-gray-400 tracking-wide uppercase">
                            Already part of the network?{' '}
                            <Link href="/auth/login" className="text-green-600 hover:text-green-700 underline underline-offset-4">
                                Secure Login
                            </Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
}
