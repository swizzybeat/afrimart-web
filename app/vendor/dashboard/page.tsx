'use client';

import { useState, useEffect } from 'react';
import { apiRequest } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DollarSign, ShoppingCart, Package, Users, TrendingUp, ArrowUpRight } from 'lucide-react';
import dynamic from 'next/dynamic';

const ResponsiveContainer = dynamic(() => import('recharts').then(mod => mod.ResponsiveContainer), { ssr: false });
const LineChart = dynamic(() => import('recharts').then(mod => mod.LineChart), { ssr: false });
const Line = dynamic(() => import('recharts').then(mod => mod.Line), { ssr: false });
const XAxis = dynamic(() => import('recharts').then(mod => mod.XAxis), { ssr: false });
const YAxis = dynamic(() => import('recharts').then(mod => mod.YAxis), { ssr: false });
const CartesianGrid = dynamic(() => import('recharts').then(mod => mod.CartesianGrid), { ssr: false });
const Tooltip = dynamic(() => import('recharts').then(mod => mod.Tooltip), { ssr: false });

export default function VendorDashboardPage() {
    const [stats, setStats] = useState({
        revenue: 2450000,
        orders: 48,
        products: 12,
        rating: 4.8
    });

    const data = [
        { name: 'Mon', rev: 40000 },
        { name: 'Tue', rev: 30000 },
        { name: 'Wed', rev: 20000 },
        { name: 'Thu', rev: 27800 },
        { name: 'Fri', rev: 18900 },
        { name: 'Sat', rev: 23900 },
        { name: 'Sun', rev: 34900 },
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Business Overview</h1>
                    <p className="text-muted-foreground">Welcome back! Here's what's happening with your store.</p>
                </div>
                <Badge variant="outline" className="w-fit bg-green-50 text-green-700 border-green-200 px-4 py-1 text-sm font-bold rounded-lg uppercase tracking-tight">
                    Premium Seller Status
                </Badge>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Revenue', value: `₦${stats.revenue.toLocaleString()}`, icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100' },
                    { label: 'Active Orders', value: stats.orders, icon: ShoppingCart, color: 'text-blue-600', bg: 'bg-blue-100' },
                    { label: 'Total Products', value: stats.products, icon: Package, color: 'text-purple-600', bg: 'bg-purple-100' },
                    { label: 'Avg Rating', value: stats.rating, icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-100' },
                ].map((stat, i) => (
                    <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow rounded-2xl overflow-hidden group">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                                    <stat.icon className="h-6 w-6" />
                                </div>
                                <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <div className="mt-4 space-y-1">
                                <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                                <p className="text-3xl font-black">{stat.value}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Chart & Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2 border-none shadow-sm rounded-3xl overflow-hidden bg-white">
                    <CardHeader className="p-6 border-b">
                        <CardTitle className="text-xl font-bold">Revenue Trends</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ea3ac', fontSize: 12 }} dy={10} />
                                    <YAxis hide />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                        labelStyle={{ fontWeight: 'bold' }}
                                    />
                                    <Line type="monotone" dataKey="rev" stroke="#16a34a" strokeWidth={4} dot={{ r: 6, fill: '#16a34a', strokeWidth: 0 }} activeDot={{ r: 8 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-900 to-purple-900 text-white">
                    <CardHeader className="p-6 border-b border-white/10">
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center">
                                <TrendingUp className="h-4 w-4 text-white" />
                            </div>
                            <CardTitle className="text-xl font-bold">AI Business Insights</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6">
                        <div className="space-y-6">
                            <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/5">
                                <div className="flex justify-between items-start mb-2">
                                    <Badge className="bg-green-500 hover:bg-green-600 border-none font-bold">Pricing Opp</Badge>
                                    <span className="text-white/60 text-xs">Just now</span>
                                </div>
                                <p className="text-sm font-medium leading-relaxed">
                                    Demand for <strong>Vintage Kente</strong> is up 12%. Considering raising price by <span className="text-green-300 font-bold">5%</span> to maximize margin.
                                </p>
                            </div>

                            <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/5">
                                <div className="flex justify-between items-start mb-2">
                                    <Badge className="bg-orange-500 hover:bg-orange-600 border-none font-bold">Inventory Alert</Badge>
                                    <span className="text-white/60 text-xs">2h ago</span>
                                </div>
                                <p className="text-sm font-medium leading-relaxed">
                                    <strong>Shea Butter (500g)</strong> is selling fast. You'll stock out in <span className="text-orange-300 font-bold">3 days</span> at current rate. Restock soon!
                                </p>
                            </div>

                            <Button className="w-full bg-white text-indigo-900 hover:bg-indigo-50 font-bold rounded-xl h-12">
                                View All Recommendations
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
