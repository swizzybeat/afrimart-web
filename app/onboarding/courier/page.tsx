'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { apiRequest } from '@/lib/api';
import { toast } from 'sonner';
import { Truck, MapPin, Shield, Loader2, Bike, Car } from 'lucide-react';

const VEHICLES = [
    { id: 'BICYCLE', label: 'Bicycle', icon: Bike },
    { id: 'MOTORCYCLE', label: 'Motorcycle', icon: Bike }, // Could use a different icon if available
    { id: 'CAR', label: 'Car', icon: Car },
    { id: 'VAN', label: 'Van', icon: Truck },
    { id: 'TRUCK', label: 'Truck', icon: Truck },
];

export default function CourierOnboardingPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        vehicle_type: 'MOTORCYCLE',
        service_areas: '',
        verification_documents: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await apiRequest('/couriers/onboard', {
                method: 'POST',
                body: JSON.stringify(formData),
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.detail || 'Onboarding failed');
            }

            toast.success('Logistics profile created! Awaiting admin approval.');
            router.push('/courier/deliveries');
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4 font-sans">
            <div className="w-full max-w-2xl space-y-10">
                <div className="text-center space-y-4">
                    <div className="flex justify-center mb-2">
                        <div className="bg-purple-600 p-2 rounded-xl shadow-lg rotate-3">
                            <Truck className="text-white h-8 w-8" />
                        </div>
                    </div>
                    <h1 className="text-5xl font-black tracking-tighter text-gray-900 leading-none">
                        LOGISTICS <br /> <span className="text-purple-600 uppercase">SETUP</span>
                    </h1>
                    <p className="text-gray-500 font-bold text-sm tracking-wide uppercase">
                        Configure your delivery operations
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-12">
                    {/* Vehicle Type Selection */}
                    <div className="space-y-6">
                        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 px-1">Select Transport Method</h2>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                            {VEHICLES.map((v) => {
                                const Icon = v.icon;
                                const isSelected = formData.vehicle_type === v.id;
                                return (
                                    <div
                                        key={v.id}
                                        onClick={() => setFormData({ ...formData, vehicle_type: v.id })}
                                        className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col items-center gap-2 ${isSelected ? 'border-purple-600 bg-purple-50 text-purple-600' : 'border-gray-100 hover:border-gray-200'}`}
                                    >
                                        <Icon className="h-6 w-6" />
                                        <span className="text-[10px] font-black uppercase tracking-tighter">{v.label}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase text-gray-400 ml-1">Service Territories (Comma Separated)</label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-4 h-4 w-4 text-gray-300" />
                                <input
                                    required
                                    className="w-full h-14 bg-gray-50 rounded-2xl pl-12 pr-4 text-sm font-bold border-transparent focus:bg-white focus:border-purple-600 focus:ring-0 transition-all shadow-inner"
                                    placeholder="Ikeja, Yaba, Lekki Phase 1"
                                    value={formData.service_areas}
                                    onChange={(e) => setFormData({ ...formData, service_areas: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase text-gray-400 ml-1">License / Identity Link</label>
                            <div className="relative">
                                <Shield className="absolute left-4 top-4 h-4 w-4 text-gray-300" />
                                <input
                                    className="w-full h-14 bg-gray-50 rounded-2xl pl-12 pr-4 text-sm font-bold border-transparent focus:bg-white focus:border-purple-600 focus:ring-0 transition-all shadow-inner"
                                    placeholder="Upload documents link"
                                    value={formData.verification_documents}
                                    onChange={(e) => setFormData({ ...formData, verification_documents: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="pt-4">
                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full h-16 bg-gray-900 hover:bg-black text-white rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-2xl transition-all flex items-center justify-center gap-3 group"
                        >
                            {loading ? (
                                <Loader2 className="h-6 w-6 animate-spin" />
                            ) : (
                                <>
                                    Establish Logistics Profile
                                    <Truck className="h-5 w-5 opacity-50 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
