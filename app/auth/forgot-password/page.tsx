'use client';

import { useState } from 'react';
import { apiRequest } from '@/lib/api';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { KeyRound, ArrowLeft, Mail, CheckCircle } from "lucide-react";
import Link from 'next/link';
import { toast } from 'sonner';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) {
            toast.error("Please enter your email address");
            return;
        }

        setLoading(true);
        try {
            const res = await apiRequest('/auth/forgot-password', {
                method: 'POST',
                body: JSON.stringify({ email }),
            });

            if (res.ok) {
                setSubmitted(true);
                toast.success("Password recovery email sent!");
            } else {
                const data = await res.json().catch(() => ({}));
                toast.error(data.detail || "Failed to process request. Please try again.");
            }
        } catch (err) {
            toast.error("An unexpected error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container min-h-[80vh] flex items-center justify-center px-4 py-12">
            <Card className="w-full max-w-md border-none shadow-xl bg-white rounded-3xl overflow-hidden p-6">
                <CardHeader className="text-center pb-4">
                    <div className="mx-auto w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mb-4">
                        <KeyRound className="h-6 w-6 text-green-600" />
                    </div>
                    <CardTitle className="text-2xl font-extrabold tracking-tight">Forgot Password</CardTitle>
                    <CardDescription className="text-muted-foreground mt-2">
                        {submitted
                            ? "We've sent recovery instructions to your email."
                            : "Enter your email address and we'll send you a link to reset your password."
                        }
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {!submitted ? (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email" className="font-semibold text-gray-700">Email Address</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="you@example.com"
                                        className="pl-10 h-12 rounded-xl border-gray-200"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        disabled={loading}
                                        required
                                    />
                                </div>
                            </div>
                            <Button
                                type="submit"
                                className="w-full h-12 bg-green-600 hover:bg-green-700 font-bold text-white rounded-xl shadow-lg shadow-green-600/20 transition-all"
                                disabled={loading}
                            >
                                {loading ? "Sending..." : "Send Reset Link"}
                            </Button>
                        </form>
                    ) : (
                        <div className="text-center py-4 space-y-4">
                            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                                <CheckCircle className="h-8 w-8 text-green-600" />
                            </div>
                            <p className="text-sm text-gray-600">
                                Please check your inbox at <strong className="text-gray-900">{email}</strong> and follow the link to reset your password.
                            </p>
                        </div>
                    )}

                    <div className="border-t border-gray-100 pt-6 text-center">
                        <Link href="/auth/login" className="inline-flex items-center text-sm font-semibold text-green-600 hover:text-green-700 transition-colors">
                            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Login
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
