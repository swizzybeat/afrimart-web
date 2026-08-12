'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { TrendingUp, Package, ShoppingCart, ArrowRight, History } from 'lucide-react';

export default function SellerDashboard() {
    const [stats, setStats] = useState({ sales: 0, orders: 0, products: 0 });
    const [recentOrders, setRecentOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) return;

                const headers = { Authorization: `Bearer ${token}` };
                const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

                // Fetch Orders
                const ordersRes = await fetch(`${API_URL}/orders`, { headers });
                const orders = await ordersRes.json();

                // Fetch Products
                const productsRes = await fetch(`${API_URL}/products/my-products`, { headers });
                const products = await productsRes.json();

                const totalSales = orders.reduce((sum: number, order: any) => sum + Number(order.totalAmount), 0);

                setStats({
                    sales: totalSales,
                    orders: orders.length,
                    products: products.length
                });
                setRecentOrders(orders.slice(0, 5));
            } catch (err) {
                console.error('Failed to fetch dashboard data', err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
    );

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-4xl font-extrabold tracking-tight text-white drop-shadow-sm">Vendor Hub</h1>
                    <p className="text-indigo-100 mt-1">Real-time performance and sales tracking.</p>
                </div>
                <Button className="gradient-primary text-white border-none shadow-lg shadow-indigo-500/30 hover:scale-105 transition-transform">
                    <TrendingUp className="mr-2 h-4 w-4" /> View AI Insights
                </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="glass-dark border-none overflow-hidden relative group">
                    <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:scale-110 transition-transform">
                        <TrendingUp className="h-24 w-24 text-white" />
                    </div>
                    <CardHeader className="pb-2">
                        <CardDescription className="text-indigo-200">Total Revenue</CardDescription>
                        <CardTitle className="text-3xl font-bold text-white">₦{stats.sales.toLocaleString()}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-xs text-indigo-300 flex items-center gap-1">
                            <span className="text-emerald-400 font-bold">+12%</span> vs last month
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-dark border-none relative group">
                    <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:scale-110 transition-transform">
                        <ShoppingCart className="h-24 w-24 text-white" />
                    </div>
                    <CardHeader className="pb-2">
                        <CardDescription className="text-indigo-200">Active Orders</CardDescription>
                        <CardTitle className="text-3xl font-bold text-white">{stats.orders}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-xs text-indigo-300">Awaiting processing</div>
                    </CardContent>
                </Card>

                <Card className="glass-dark border-none relative group">
                    <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:scale-110 transition-transform">
                        <Package className="h-24 w-24 text-white" />
                    </div>
                    <CardHeader className="pb-2">
                        <CardDescription className="text-indigo-200">Your Products</CardDescription>
                        <CardTitle className="text-3xl font-bold text-white">{stats.products}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-xs text-indigo-300">Listed on marketplace</div>
                    </CardContent>
                </Card>
            </div>

            {/* Quick Actions */}
            <div className="bg-indigo-600/20 p-4 rounded-xl border border-indigo-500/30 flex flex-wrap gap-4 items-center justify-between">
                <div className="flex items-center gap-3 text-white">
                    <Package className="h-5 w-5 text-indigo-300" />
                    <span className="font-medium text-sm">Need to list more items?</span>
                </div>
                <a href="/dashboard/seller/products/create">
                    <Button variant="secondary" className="bg-indigo-100 text-indigo-900 hover:bg-white">
                        + Create New Listing
                    </Button>
                </a>
            </div>

            {/* Recent Orders Table */}
            <Card className="glass-dark border-none border border-white/5">
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle className="text-xl text-white">Recent Transactions</CardTitle>
                        <CardDescription className="text-indigo-200">Latest 5 orders across your store.</CardDescription>
                    </div>
                    <Button variant="ghost" className="text-indigo-200 hover:text-white hover:bg-white/5">
                        <History className="h-4 w-4 mr-2" /> Full History
                    </Button>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border border-white/10">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-indigo-200 uppercase bg-white/5">
                                <tr>
                                    <th className="px-6 py-4 font-medium">Order Reference</th>
                                    <th className="px-6 py-4 font-medium">Value</th>
                                    <th className="px-6 py-4 font-medium text-center">Lifecycle Status</th>
                                    <th className="px-6 py-4 font-medium text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/10 text-white">
                                {recentOrders.map((order) => (
                                    <tr key={order.id} className="hover:bg-white/5 transition-colors group">
                                        <td className="px-6 py-4 font-mono text-xs opacity-70">#{order.id.split('-')[0]}</td>
                                        <td className="px-6 py-4 font-bold">₦{Number(order.totalAmount).toLocaleString()}</td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider ${order.status === 'CREATED' ? 'bg-amber-500/20 text-amber-500 border border-amber-500/30' :
                                                    order.status === 'PAID_ESCROW' ? 'bg-blue-500/20 text-blue-500 border border-blue-500/30' :
                                                        'bg-emerald-500/20 text-emerald-500 border border-emerald-500/30'
                                                }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity text-indigo-300">
                                                Manage <ArrowRight className="ml-2 h-3 w-3" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                                {recentOrders.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-12 text-center text-indigo-300 italic opacity-50">
                                            No recent activity detected.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
