'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ShieldCheck, XCircle, ShieldAlert, Users, Activity, ExternalLink, RefreshCw } from 'lucide-react';

export default function AdminDashboardPage() {
    const [pendingVendors, setPendingVendors] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchPendingVendors = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('token');
            if (!token) return;

            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
            const res = await fetch(`${API_URL}/vendors/pending`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (res.ok) {
                const data = await res.json();
                setPendingVendors(data);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPendingVendors();
    }, []);

    const approveVendor = async (id: string) => {
        try {
            const token = localStorage.getItem('token');
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

            const res = await fetch(`${API_URL}/vendors/approve/${id}`, {
                method: 'PUT',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (res.ok) {
                fetchPendingVendors();
            }
        } catch (err) {
            console.error(err);
        }
    };

    if (loading && pendingVendors.length === 0) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="animate-pulse flex flex-col items-center gap-4">
                <ShieldCheck className="h-12 w-12 text-indigo-400 opacity-20" />
                <p className="text-indigo-200 text-sm font-medium tracking-widest uppercase">Initializing Secure Panel</p>
            </div>
        </div>
    );

    return (
        <div className="space-y-8 animate-in fade-in duration-1000">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-4xl font-black text-white tracking-tight flex items-center gap-3">
                        <ShieldCheck className="h-10 w-10 text-indigo-400" />
                        Platform Control
                    </h1>
                    <p className="text-indigo-200/60 font-medium">Critical system operations and governance.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="glass border-white/10 text-white hover:bg-white/5" onClick={fetchPendingVendors}>
                        <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} /> Sync Data
                    </Button>
                    <Button className="gradient-primary text-white border-none shadow-xl shadow-indigo-500/20">
                        System Logs <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            </header>

            {/* Platform Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="glass-dark border-none">
                    <CardHeader className="pb-2">
                        <CardDescription className="text-indigo-200 font-bold uppercase text-[10px] tracking-widest">Awaiting Approval</CardDescription>
                        <CardTitle className="text-4xl font-black text-white">{pendingVendors.length}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-xs text-indigo-300">Pending vendor applications</p>
                    </CardContent>
                </Card>
                <Card className="glass-dark border-none">
                    <CardHeader className="pb-2">
                        <CardDescription className="text-indigo-200 font-bold uppercase text-[10px] tracking-widest">Total Users</CardDescription>
                        <CardTitle className="text-4xl font-black text-white">1.2k</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-emerald-400" />
                        <p className="text-xs text-indigo-300">Across 3 platforms</p>
                    </CardContent>
                </Card>
                <Card className="glass-dark border-none">
                    <CardHeader className="pb-2">
                        <CardDescription className="text-indigo-200 font-bold uppercase text-[10px] tracking-widest">System Health</CardDescription>
                        <CardTitle className="text-4xl font-black text-white">99.9%</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center gap-2">
                        <Activity className="h-4 w-4 text-emerald-400" />
                        <p className="text-xs text-indigo-300">All services operational</p>
                    </CardContent>
                </Card>
            </div>

            {/* Approval Table */}
            <Card className="glass-dark border-none border border-white/5">
                <CardHeader className="border-b border-white/10">
                    <CardTitle className="text-white flex items-center gap-2">
                        <ShieldAlert className="h-5 w-5 text-amber-500" />
                        Pending Validations
                    </CardTitle>
                    <CardDescription className="text-indigo-200">Verify and authorize new organizational entities.</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                    {pendingVendors.length === 0 ? (
                        <div className="py-20 text-center space-y-4">
                            <div className="h-16 w-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                                <ShieldCheck className="h-8 w-8 text-indigo-400/30" />
                            </div>
                            <p className="text-indigo-300 font-medium">All applications have been processed.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {pendingVendors.map((vendor) => (
                                <div key={vendor.id} className="flex items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all group">
                                    <div className="flex gap-4 items-center">
                                        <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white shadow-lg">
                                            {vendor.fullName?.[0] || 'V'}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg text-white group-hover:text-indigo-200 transition-colors">{vendor.businessName || vendor.fullName}</h3>
                                            <p className="text-xs text-indigo-200/50 uppercase tracking-widest font-bold">
                                                {vendor.businessCategory || 'Standard'} • {vendor.email}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <Button variant="ghost" className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10">
                                            <XCircle className="h-4 w-4 mr-2" /> Reject
                                        </Button>
                                        <Button className="bg-white text-indigo-900 hover:bg-indigo-50 font-bold" onClick={() => approveVendor(vendor.id)}>
                                            <ShieldCheck className="h-4 w-4 mr-2" /> Authorize
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
