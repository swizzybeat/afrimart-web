'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Truck, MapPin, CheckCircle2, Navigation, DollarSign, Clock } from 'lucide-react';

interface Job {
    id: string;
    orderId: string;
    pickupLat?: number;
    pickupLng?: number;
    dropoffLat?: number;
    dropoffLng?: number;
    status: 'PENDING' | 'ACCEPTED' | 'PICKED_UP' | 'DELIVERED';
    price?: number;
    order?: {
        totalAmount: number;
    }
}

export default function CourierDashboard() {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJobs = async () => {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
            try {
                const res = await fetch(`${API_URL}/logistics/jobs`);
                const data = await res.json();
                if (Array.isArray(data)) {
                    setJobs(data);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, []);

    const acceptJob = async (id: string) => {
        const token = localStorage.getItem('token');
        if (!token) return alert('Please login as a courier');
        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

        try {
            const res = await fetch(`${API_URL}/logistics/jobs/${id}/accept`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (!res.ok) throw new Error('Failed to accept job');
            setJobs(jobs.map(j => j.id === id ? { ...j, status: 'ACCEPTED' } : j));
        } catch (err) {
            alert('Error accepting job');
        }
    };

    const updateStatus = async (id: string, status: string) => {
        const token = localStorage.getItem('token');
        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
        try {
            const res = await fetch(`${API_URL}/logistics/jobs/${id}/status`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status })
            });
            if (!res.ok) throw new Error('Failed to update status');
            setJobs(jobs.map(j => j.id === id ? { ...j, status: status as Job['status'] } : j));
        } catch (err) {
            console.error(err);
            alert('Error updating status');
        }
    };

    if (loading) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500"></div>
        </div>
    );

    return (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-700">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-4xl font-black tracking-tight text-white uppercase drop-shadow-md">Logistics OPS</h1>
                    <p className="text-emerald-100/80 font-medium">Real-time job dispatch and status management.</p>
                </div>
                <div className="flex gap-4">
                    <Card className="glass px-4 py-2 flex items-center gap-3">
                        <div className="bg-emerald-500/20 p-2 rounded-full">
                            <Truck className="h-4 w-4 text-emerald-400" />
                        </div>
                        <div>
                            <p className="text-[10px] text-emerald-100 uppercase tracking-widest font-bold">Active Jobs</p>
                            <p className="text-lg font-bold text-white leading-none">{jobs.filter(j => j.status !== 'DELIVERED').length}</p>
                        </div>
                    </Card>
                </div>
            </header>

            <div className="grid gap-6">
                {jobs.map((job) => (
                    <Card key={job.id} className="glass border-white/5 overflow-hidden group hover:border-emerald-500/30 transition-all duration-500">
                        <CardHeader className="flex flex-row items-center justify-between bg-white/5 pb-4">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                                    <Navigation className="h-5 w-5 text-emerald-400" />
                                </div>
                                <div>
                                    <CardTitle className="text-white text-lg font-bold leading-tight">Job #{job.id.slice(0, 8)}</CardTitle>
                                    <CardDescription className="text-emerald-100/60 font-mono text-xs uppercase tracking-tighter">
                                        ID: {job.id}
                                    </CardDescription>
                                </div>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border ${job.status === 'PENDING' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                                    job.status === 'ACCEPTED' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' :
                                        'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                                }`}>
                                {job.status}
                            </span>
                        </CardHeader>
                        <CardContent className="pt-6 pb-6">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                                <div className="space-y-4 col-span-2">
                                    <div className="flex gap-4 items-start">
                                        <div className="mt-1 flex flex-col items-center gap-1">
                                            <div className="h-3 w-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                                            <div className="w-0.5 h-8 bg-gradient-to-b from-blue-500 to-transparent opacity-30"></div>
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase font-bold text-emerald-100/40 tracking-widest">Pickup Location</p>
                                            <p className="text-white font-medium text-sm">Lat: {job.pickupLat?.toFixed(4)} • Lng: {job.pickupLng?.toFixed(4)}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4 items-start">
                                        <div className="mt-1">
                                            <div className="h-3 w-3 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase font-bold text-emerald-100/40 tracking-widest">Delivery Point</p>
                                            <p className="text-white font-medium text-sm">Lat: {job.dropoffLat?.toFixed(4)} • Lng: {job.dropoffLng?.toFixed(4)}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col justify-center items-center md:items-end border-l border-white/5 pl-8">
                                    <p className="text-[10px] uppercase font-bold text-emerald-100/40 tracking-widest mb-1">Estimated Earning</p>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-sm font-bold text-emerald-400">₦</span>
                                        <span className="text-3xl font-black text-white">{(job.price || job.order?.totalAmount || 0).toLocaleString()}</span>
                                    </div>
                                    <div className="mt-2 flex items-center gap-1 text-[10px] text-emerald-100/60 font-medium">
                                        <Clock className="h-3 w-3" /> ~45 min delivery
                                    </div>
                                </div>

                                <div className="flex flex-col justify-center gap-3">
                                    {job.status === 'PENDING' ? (
                                        <Button onClick={() => acceptJob(job.id)} className="gradient-primary text-white font-bold border-none h-12 shadow-xl shadow-indigo-500/20 hover:scale-[1.02] transition-transform">
                                            Accept Job Offer
                                        </Button>
                                    ) : job.status === 'ACCEPTED' ? (
                                        <Button onClick={() => updateStatus(job.id, 'PICKED_UP')} className="bg-white text-emerald-950 hover:bg-emerald-50 font-bold h-12">
                                            Confirm Pickup
                                        </Button>
                                    ) : job.status === 'PICKED_UP' ? (
                                        <Button onClick={() => updateStatus(job.id, 'DELIVERED')} className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold h-12 shadow-lg shadow-emerald-500/20 animate-pulse">
                                            Complete Delivery
                                        </Button>
                                    ) : (
                                        <Button variant="outline" disabled className="border-emerald-500/20 bg-emerald-500/5 text-emerald-400 font-bold h-12">
                                            <CheckCircle2 className="h-4 w-4 mr-2" /> Mission Success
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
                {jobs.length === 0 && (
                    <Card className="glass-dark border-dashed border-white/10 py-16 text-center">
                        <div className="bg-white/5 h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Truck className="h-8 w-8 text-white/20" />
                        </div>
                        <p className="text-indigo-200 font-medium">Scanning for available dispatches...</p>
                        <p className="text-[10px] text-white/30 uppercase mt-2 tracking-widest">No matching jobs in your current radius</p>
                    </Card>
                )}
            </div>
        </div>
    );
}
