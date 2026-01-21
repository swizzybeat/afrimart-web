'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { apiRequest } from '@/lib/api';
import { toast } from 'sonner';
import { Store, MapPin, CreditCard, FileCheck, Loader2 } from 'lucide-react';

export default function VendorOnboardingPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        store_name: '',
        business_address: '',
        bank_account_details: '',
        verification_documents: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await apiRequest('/vendors/onboard', {
                method: 'POST',
                body: JSON.stringify(formData),
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.detail || 'Onboarding failed');
            }

            toast.success('Onboarding submitted! Your account is under review.');
            router.push('/vendor/dashboard');
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-xl bg-white rounded-[2.5rem] shadow-2xl shadow-green-900/5 p-10 space-y-8 border border-green-50">
                <div className="text-center space-y-2">
                    <div className="bg-green-100 text-green-700 w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-4 rotate-3">
                        <Store className="h-8 w-8" />
                    </div>
                    <h1 className="text-4xl font-black tracking-tighter text-gray-900 leading-none uppercase">Store Setup</h1>
                    <p className="text-gray-500 font-bold text-xs tracking-widest uppercase">Initialize your Afrimart storefront</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                        <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase text-gray-400 ml-1">Store Identity (Trading Name)</label>
                            <div className="relative">
                                <Store className="absolute left-4 top-4 h-4 w-4 text-gray-300" />
                                <input
                                    required
                                    className="w-full h-12 bg-gray-50 rounded-2xl pl-12 pr-4 text-sm font-bold border-transparent focus:bg-white focus:border-green-600 focus:ring-0 transition-all"
                                    placeholder="e.g. Lagos Electronics Hub"
                                    value={formData.store_name}
                                    onChange={(e) => setFormData({ ...formData, store_name: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase text-gray-400 ml-1">Physical Base (Address)</label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-4 h-4 w-4 text-gray-300" />
                                <input
                                    required
                                    className="w-full h-12 bg-gray-50 rounded-2xl pl-12 pr-4 text-sm font-bold border-transparent focus:bg-white focus:border-green-600 focus:ring-0 transition-all"
                                    placeholder="Enter physical shop address"
                                    value={formData.business_address}
                                    onChange={(e) => setFormData({ ...formData, business_address: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase text-gray-400 ml-1">Payment Pipeline (Bank Details)</label>
                            <div className="relative">
                                <CreditCard className="absolute left-4 top-4 h-4 w-4 text-gray-300" />
                                <input
                                    required
                                    className="w-full h-12 bg-gray-50 rounded-2xl pl-12 pr-4 text-sm font-bold border-transparent focus:bg-white focus:border-green-600 focus:ring-0 transition-all"
                                    placeholder="Bank Name, Account Number"
                                    value={formData.bank_account_details}
                                    onChange={(e) => setFormData({ ...formData, bank_account_details: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase text-gray-400 ml-1">Verification Code (ID/Doc Link)</label>
                            <div className="relative">
                                <FileCheck className="absolute left-4 top-4 h-4 w-4 text-gray-300" />
                                <input
                                    className="w-full h-12 bg-gray-50 rounded-2xl pl-12 pr-4 text-sm font-bold border-transparent focus:bg-white focus:border-green-600 focus:ring-0 transition-all"
                                    placeholder="Link to business documents"
                                    value={formData.verification_documents}
                                    onChange={(e) => setFormData({ ...formData, verification_documents: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <Button
                        type="submit"
                        disabled={loading}
                        className="w-full h-14 bg-gray-900 hover:bg-black text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl transition-all flex items-center justify-center gap-2 group mt-4"
                    >
                        {loading ? (
                            <Loader2 className="h-5 w-5 animate-spin" />
                        ) : (
                            <>
                                Initialize Storefront
                                <Store className="h-4 w-4 opacity-50" />
                            </>
                        )}
                    </Button>
                </form>
            </div>
        </div>
    );
}
