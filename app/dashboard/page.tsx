'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Package, ShoppingBag } from "lucide-react";
import Link from 'next/link';
import { User, Order } from '@/lib/types';

export default function DashboardPage() {
    const [user, setUser] = useState<Partial<User> | null>(null);
    const [orders, setOrders] = useState<Partial<Order>[]>([]);

    useEffect(() => {
        // Fetch user data from local storage
        const storedUser = localStorage.getItem('user');
        const token = localStorage.getItem('token');

        if (storedUser) {
            try {
                const parsed = JSON.parse(storedUser);
                const initUser = () => setUser(parsed);
                initUser();
            } catch (e) {
                console.error('Failed to parse user', e);
            }
        } else {
            // Default mock user if none logged in (or redirect)
            const initGuest = () => setUser({ fullName: 'Guest User', email: 'guest@afrimart.com', role: 'BUYER' });
            initGuest();
        }

        if (token) {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
            fetch(`${API_URL}/orders`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
                .then(res => res.json())
                .then(data => {
                    // Map backend order structure to UI if necessary, or use directly
                    // Assuming backend returns array of orders
                    if (Array.isArray(data)) {
                        setOrders(data);
                    }
                })
                .catch(err => console.error('Failed to fetch orders:', err));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/auth/login';
    };

    return (
        <div className="flex min-h-[calc(100vh-4rem)] bg-gray-50/50">
            {/* Sidebar (Desktop) */}

            {/* Main Content */}
            <main className="flex-1 p-6 lg:p-10">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.fullName?.split(' ')[0] || 'User'}!</h1>
                        <p className="text-gray-500 mt-1">Here&apos;s what&apos;s happening with your account.</p>
                    </div>
                    <div className="flex gap-4">
                        <Link href="/map">
                            <Button>Continue Shopping</Button>
                        </Link>
                        <Button variant="outline" onClick={handleLogout}>Log out</Button>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
                            <span className="text-2xl">💰</span>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">₦45,231.89</div>
                            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Orders</CardTitle>
                            <Package className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{orders.filter(o => o.status !== 'DELIVERED').length}</div>
                            <p className="text-xs text-muted-foreground">Arriving soon</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Completed</CardTitle>
                            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{orders.filter(o => o.status === 'DELIVERED').length}</div>
                            <p className="text-xs text-muted-foreground">Lifetime orders</p>
                        </CardContent>
                    </Card>
                </div>

                <Tabs defaultValue="orders" className="space-y-4">
                    <TabsList>
                        <TabsTrigger value="orders">Recent Orders</TabsTrigger>
                        <TabsTrigger value="saved">Saved Items</TabsTrigger>
                    </TabsList>
                    <TabsContent value="orders" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Recent Transactions</CardTitle>
                                <CardDescription>You have {orders.length} orders in progress.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-8">
                                    {orders.length === 0 ? (
                                        <p className="text-gray-500">No recent orders found.</p>
                                    ) : (
                                        orders.map((order, i) => (
                                            <div key={i} className="flex items-center">
                                                <div className="h-9 w-9 rounded-full bg-green-100 flex items-center justify-center text-green-700 mr-4">
                                                    <Package className="h-5 w-5" />
                                                </div>
                                                <div className="space-y-1 flex-1">
                                                    <p className="text-sm font-medium leading-none">
                                                        {Array.isArray(order.items) && order.items[0]
                                                            ? order.items[0].name
                                                            : 'Order #' + order.id}
                                                    </p>
                                                    <p className="text-sm text-muted-foreground">
                                                        {order.createdAt ? `Placed on ${new Date(order.createdAt).toLocaleDateString()}` : 'Date unknown'}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    <Badge variant={order.status === 'DELIVERED' ? 'secondary' : order.status === 'SHIPPED' ? 'default' : 'outline'} className={order.status === 'SHIPPED' ? 'bg-blue-500 hover:bg-blue-600' : ''}>
                                                        {order.status}
                                                    </Badge>
                                                    <div className="font-medium">₦{Number(order.total || 0).toLocaleString()}</div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="saved">
                        <div className="p-12 text-center text-gray-500">
                            No saved items yet. Go explore the map!
                        </div>
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    );
}
