'use client';

import { useState, useEffect } from 'react';
import { apiRequest } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DollarSign, Wallet, ArrowUpCircle, Download, FileText, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function VendorEarningsPage() {
    const [stats, setStats] = useState({
        totalEarned: 1850000,
        pendingPayout: 320000,
        lastPayout: 450000,
        payoutDate: '2026-01-05'
    });

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Earnings & Payouts</h1>
                    <p className="text-muted-foreground">Track your revenue and manage your withdrawals.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="h-11 rounded-xl font-bold border-gray-200">
                        <Download className="mr-2 h-4 w-4" /> Export CSV
                    </Button>
                    <Button className="h-11 rounded-xl font-bold bg-green-600 hover:bg-green-700 shadow-lg">
                        <ArrowUpCircle className="mr-2 h-4 w-4" /> Request Payout
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-none shadow-sm bg-gray-900 text-white rounded-3xl overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                    <CardContent className="p-8 space-y-4 relative z-10">
                        <div className="flex items-center justify-between">
                            <p className="text-xs font-black uppercase tracking-widest text-green-400">Total Balance</p>
                            <Wallet className="h-5 w-5 opacity-50" />
                        </div>
                        <div>
                            <p className="text-4xl font-black">₦{stats.totalEarned.toLocaleString()}</p>
                            <p className="text-xs text-green-300 mt-2 flex items-center gap-1">
                                <CheckCircle2 className="h-3 w-3" /> Updated 5 mins ago
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden">
                    <CardContent className="p-8 space-y-4">
                        <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Pending Settlement</p>
                        <div>
                            <p className="text-3xl font-black text-gray-900">₦{stats.pendingPayout.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground mt-2">Available for withdrawal in 3 days</p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden">
                    <CardContent className="p-8 space-y-4">
                        <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Last Payout</p>
                        <div>
                            <p className="text-3xl font-black text-gray-900">₦{stats.lastPayout.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground mt-2">Paid on {stats.payoutDate}</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
                <CardHeader className="p-6 border-b">
                    <CardTitle className="text-xl font-bold">Recent Transactions</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader className="bg-gray-50/50">
                            <TableRow>
                                <TableHead className="px-6">Transaction ID</TableHead>
                                <TableHead className="px-6">Order</TableHead>
                                <TableHead className="px-6">Status</TableHead>
                                <TableHead className="px-6">Gross</TableHead>
                                <TableHead className="px-6">Fee</TableHead>
                                <TableHead className="px-6 text-right">Net Earned</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[1, 2, 3, 4, 5].map((i) => (
                                <TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
                                    <TableCell className="px-6 font-mono text-xs text-gray-400">#TXN-98234{i}</TableCell>
                                    <TableCell className="px-6 font-bold">#AFR-100{i}</TableCell>
                                    <TableCell className="px-6">
                                        <Badge className="bg-green-100 text-green-700 border-none">Success</Badge>
                                    </TableCell>
                                    <TableCell className="px-6 text-muted-foreground">₦{(45000 + i * 1000).toLocaleString()}</TableCell>
                                    <TableCell className="px-6 text-red-500">-5%</TableCell>
                                    <TableCell className="px-6 text-right font-black">
                                        ₦{(42750 + i * 950).toLocaleString()}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
