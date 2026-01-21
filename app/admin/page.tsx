'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function AdminDashboard() {
    const [transactions, setTransactions] = useState<any[]>([]);
    const [disputes, setDisputes] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'escrow' | 'disputes' | 'analytics'>('escrow');

    const fetchData = async () => {
        try {
            const [txRes, disputeRes] = await Promise.all([
                fetch('http://localhost:3000/escrow/admin/transactions'),
                fetch('http://localhost:3000/orders/admin/disputes') // Mock or real endpoint
            ]);
            const txData = await txRes.json();
            const disputeData = disputeRes.ok ? await disputeRes.json() : [];
            setTransactions(txData);
            setDisputes(disputeData);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleAction = async (orderId: string, action: 'release' | 'refund') => {
        if (!confirm(`Are you sure you want to ${action} funds for this order?`)) return;

        try {
            await fetch(`http://localhost:3000/escrow/admin/${orderId}/${action}`, { method: 'POST' });
            alert(`Funds ${action}d successfully`);
            fetchData();
        } catch (err) {
            alert('Action failed');
        }
    };

    if (loading) return <div className="p-8">Loading admin panel...</div>;

    return (
        <div className="min-h-screen bg-[#F9FAFB] p-8 font-sans">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-4xl font-extrabold text-[#111827]">Afrimart Backoffice</h1>
                        <p className="text-[#6B7280] mt-2">Manage transactions, resolve disputes, and monitor system health.</p>
                    </div>
                    <div className="flex space-x-2 bg-white p-1 rounded-xl shadow-sm border">
                        <button
                            onClick={() => setActiveTab('escrow')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'escrow' ? 'bg-[#000] text-white shadow-md' : 'text-[#6B7280] hover:bg-gray-50'}`}
                        >
                            Escrow
                        </button>
                        <button
                            onClick={() => setActiveTab('disputes')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'disputes' ? 'bg-[#000] text-white shadow-md' : 'text-[#6B7280] hover:bg-gray-50'}`}
                        >
                            Disputes
                        </button>
                        <button
                            onClick={() => setActiveTab('analytics')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'analytics' ? 'bg-[#000] text-white shadow-md' : 'text-[#6B7280] hover:bg-gray-50'}`}
                        >
                            Analytics
                        </button>
                    </div>
                </div>

                {activeTab === 'escrow' && (
                    <Card className="border-none shadow-xl bg-white overflow-hidden">
                        <CardHeader className="bg-white border-b border-gray-100 py-6 px-8">
                            <CardTitle className="text-xl font-bold flex items-center justify-between">
                                Escrow Management
                                <Badge variant="outline" className="text-blue-600 border-blue-100 bg-blue-50">Live</Badge>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="overflow-x-auto">
                                <table className="w-full border-collapse">
                                    <thead>
                                        <tr className="bg-[#F9FAFB] text-[#6B7280] text-xs uppercase tracking-wider">
                                            <th className="px-8 py-4 text-left font-semibold">Order Details</th>
                                            <th className="px-8 py-4 text-left font-semibold">Participants</th>
                                            <th className="px-8 py-4 text-left font-semibold">Amount</th>
                                            <th className="px-8 py-4 text-left font-semibold">Status</th>
                                            <th className="px-8 py-4 text-right font-semibold">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {transactions.map((tx) => (
                                            <tr key={tx.id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-8 py-6">
                                                    <div className="font-semibold text-[#111827]">Order #{tx.orderId.slice(0, 8)}</div>
                                                    <div className="text-xs text-[#6B7280] mt-1 italic">Code: {tx.releaseCode}</div>
                                                </td>
                                                <td className="px-8 py-6 space-y-1">
                                                    <div className="flex items-center text-sm">
                                                        <span className="w-8 text-[#9CA3AF] font-medium">B:</span>
                                                        <span className="text-[#374151] font-medium">{tx.order.buyer?.fullName || tx.order.buyer?.email}</span>
                                                    </div>
                                                    <div className="flex items-center text-sm">
                                                        <span className="w-8 text-[#9CA3AF] font-medium">S:</span>
                                                        <span className="text-[#374151] font-medium">{tx.order.seller?.fullName || tx.order.seller?.email}</span>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <div className="text-lg font-bold text-[#111827]">₦{Number(tx.amount).toLocaleString()}</div>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <Badge className={`
                                                        ${tx.status === 'HELD' ? 'bg-orange-50 text-orange-700 border-orange-100' :
                                                            tx.status === 'RELEASED' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                                                'bg-rose-50 text-rose-700 border-rose-100'}
                                                    `}>
                                                        {tx.status}
                                                    </Badge>
                                                </td>
                                                <td className="px-8 py-6 text-right space-x-3">
                                                    {tx.status === 'HELD' && (
                                                        <div className="flex justify-end gap-2 text-white">
                                                            <Button onClick={() => handleAction(tx.orderId, 'release')} className="bg-emerald-600 hover:bg-emerald-700 shadow-sm border-none">Release</Button>
                                                            <Button variant="outline" onClick={() => handleAction(tx.orderId, 'refund')} className="border-rose-200 text-rose-600 hover:bg-rose-50">Refund</Button>
                                                        </div>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {activeTab === 'disputes' && (
                    <div className="grid gap-6">
                        {disputes.length === 0 ? (
                            <div className="bg-white rounded-xl p-20 text-center shadow-lg">
                                <h3 className="text-xl font-bold text-gray-900">No active disputes</h3>
                                <p className="text-gray-500 mt-2">Everything is running smoothly.</p>
                            </div>
                        ) : (
                            disputes.map(dispute => (
                                <Card key={dispute.id} className="border-none shadow-lg">
                                    <CardContent className="p-6 flex justify-between items-center">
                                        <div>
                                            <Badge variant="destructive" className="mb-2">ACTIVE DISPUTE</Badge>
                                            <h3 className="text-lg font-bold">Order #{dispute.orderId.slice(0, 8)}</h3>
                                            <p className="text-gray-600 mt-1">{dispute.reason}</p>
                                        </div>
                                        <Button className="bg-black text-white px-8">Arbitrate</Button>
                                    </CardContent>
                                </Card>
                            ))
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
