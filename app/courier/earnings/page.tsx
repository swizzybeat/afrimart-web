'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DollarSign, Truck, Map, Calendar, Download, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CourierEarningsPage() {
    const stats = {
        totalEarned: 154000,
        deliveriesCompleted: 62,
        pendingPayout: 12500,
        averagePerJob: 2480
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Logistics Earnings</h1>
                    <p className="text-muted-foreground">Monitor your delivery payouts and performance.</p>
                </div>
                <Button className="h-11 rounded-xl font-bold bg-blue-600 hover:bg-blue-700 shadow-lg">
                    <Wallet className="mr-2 h-4 w-4" /> Withdraw Balance
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Payouts', value: `₦${stats.totalEarned.toLocaleString()}`, icon: DollarSign, bg: 'bg-green-100', color: 'text-green-600' },
                    { label: 'Jobs Done', value: stats.deliveriesCompleted, icon: Truck, bg: 'bg-blue-100', color: 'text-blue-600' },
                    { label: 'Pending Payout', value: `₦${stats.pendingPayout.toLocaleString()}`, icon: Calendar, bg: 'bg-yellow-100', color: 'text-yellow-600' },
                    { label: 'Avg / Job', value: `₦${stats.averagePerJob.toLocaleString()}`, icon: Map, bg: 'bg-purple-100', color: 'text-purple-600' },
                ].map((stat, i) => (
                    <Card key={i} className="border-none shadow-sm rounded-2xl bg-white overflow-hidden">
                        <CardContent className="p-6">
                            <div className={`p-2 w-fit rounded-lg ${stat.bg} ${stat.color} mb-4`}>
                                <stat.icon className="h-5 w-5" />
                            </div>
                            <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">{stat.label}</p>
                            <p className="text-2xl font-black text-gray-900 mt-1">{stat.value}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
                <CardHeader className="p-6 border-b flex flex-row items-center justify-between">
                    <CardTitle className="text-xl font-bold">Delivery History</CardTitle>
                    <Button variant="ghost" size="sm" className="text-muted-foreground font-bold">
                        <Download className="mr-2 h-3 w-3" /> Report
                    </Button>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader className="bg-gray-50/50">
                            <TableRow>
                                <TableHead className="px-6">Date</TableHead>
                                <TableHead className="px-6">Order ID</TableHead>
                                <TableHead className="px-6">Status</TableHead>
                                <TableHead className="px-6 text-right">Earning</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
                                    <TableCell className="px-6 text-sm text-muted-foreground">Jan {10 - i}, 2026</TableCell>
                                    <TableCell className="px-6 font-bold text-gray-900">#AFR-102{i}</TableCell>
                                    <TableCell className="px-6">
                                        <Badge className="bg-green-100 text-green-700 border-none px-3 font-bold">Paid</Badge>
                                    </TableCell>
                                    <TableCell className="px-6 text-right font-black text-gray-900">₦2,500</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
