'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { apiRequest } from '@/lib/api';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Package, Truck, CheckCircle2, XCircle, Clock, Star, MessageSquare, ChevronRight } from "lucide-react";
import Image from 'next/image';
import { toast } from 'sonner';

export default function BuyerOrdersPage() {
    const router = useRouter();
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const res = await apiRequest('/users/me/orders');
            if (res.ok) setOrders(await res.json());
        } catch (err) {
            toast.error("Failed to load orders");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'PENDING': return <Clock className="h-4 w-4" />;
            case 'ACCEPTED': return <Package className="h-4 w-4" />;
            case 'IN_TRANSIT': return <Truck className="h-4 w-4" />;
            case 'DELIVERED': return <CheckCircle2 className="h-4 w-4" />;
            case 'CANCELLED': return <XCircle className="h-4 w-4" />;
            default: return <Package className="h-4 w-4" />;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'PENDING': return 'bg-yellow-100 text-yellow-700';
            case 'ACCEPTED': return 'bg-blue-100 text-blue-700';
            case 'IN_TRANSIT': return 'bg-purple-100 text-purple-700';
            case 'DELIVERED': return 'bg-green-100 text-green-700';
            case 'CANCELLED': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    if (loading) return <div className="p-20 text-center">Tracking your deliveries...</div>;

    return (
        <div className="container px-4 py-8 max-w-5xl">
            <h1 className="text-4xl font-extrabold tracking-tight mb-8">My Orders</h1>

            <Tabs defaultValue="all" className="space-y-8">
                <TabsList className="bg-transparent border-b rounded-none h-auto p-0 gap-6">
                    <TabsTrigger value="all" className="rounded-none border-b-2 border-transparent data-[state=active]:border-green-600 data-[state=active]:bg-transparent pb-4 px-0 font-bold">All Orders</TabsTrigger>
                    <TabsTrigger value="active" className="rounded-none border-b-2 border-transparent data-[state=active]:border-green-600 data-[state=active]:bg-transparent pb-4 px-0 font-bold">Active</TabsTrigger>
                    <TabsTrigger value="completed" className="rounded-none border-b-2 border-transparent data-[state=active]:border-green-600 data-[state=active]:bg-transparent pb-4 px-0 font-bold">Completed</TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="space-y-6">
                    {orders.length === 0 ? (
                        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed">
                            <Package className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                            <p className="text-lg font-medium text-muted-foreground">No orders yet</p>
                        </div>
                    ) : (
                        orders.map((order: any) => (
                            <Card key={order.id} className="border-none shadow-sm hover:shadow-md transition-shadow rounded-2xl overflow-hidden bg-white">
                                <CardHeader className="bg-gray-50/50 p-6 flex flex-row items-center justify-between border-b">
                                    <div className="flex items-center gap-4">
                                        <div className="space-y-1">
                                            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Order ID</p>
                                            <p className="font-mono font-bold text-lg">#AFR-{order.id.toString().padStart(6, '0')}</p>
                                        </div>
                                        <Badge className={`h-8 px-4 rounded-full font-bold uppercase tracking-tighter flex items-center gap-2 border-none ${getStatusColor(order.status)}`}>
                                            {getStatusIcon(order.status)} {order.status}
                                        </Badge>
                                    </div>
                                    <p className="text-xl font-black">₦{order.totalAmount.toLocaleString()}</p>
                                </CardHeader>
                                <CardContent className="p-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-4">
                                            {order.items.map((item: any) => (
                                                <div key={item.id} className="flex gap-4">
                                                    <div className="relative h-16 w-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                                        <Image
                                                            src={JSON.parse(item.vendorProduct.images)?.[0] || 'https://via.placeholder.com/64'}
                                                            alt={item.vendorProduct.baseProduct.name}
                                                            fill
                                                            className="object-cover"
                                                        />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-sm uppercase line-clamp-1">{item.vendorProduct.baseProduct.name}</p>
                                                        <p className="text-xs text-muted-foreground">Qty: {item.quantity} • ₦{item.priceAtOrder.toLocaleString()} ea</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="flex flex-col justify-between border-l md:pl-8">
                                            <div className="space-y-2">
                                                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Shipping To</p>
                                                <p className="text-sm font-medium">{order.deliveryAddress}</p>
                                            </div>
                                            <div className="flex gap-3 pt-6">
                                                {order.status === 'DELIVERED' ? (
                                                    <Button className="flex-1 bg-green-600 hover:bg-green-700 font-bold rounded-full h-10 shadow-md">
                                                        <Star className="h-4 w-4 mr-2" /> Review Items
                                                    </Button>
                                                ) : order.status === 'PENDING' || order.status === 'ACCEPTED' ? (
                                                    <Button variant="outline" className="flex-1 border-red-100 text-red-600 hover:bg-red-50 font-bold rounded-full h-10">
                                                        Cancel Order
                                                    </Button>
                                                ) : (
                                                    <Button
                                                        className="flex-1 bg-blue-600 hover:bg-blue-700 font-bold rounded-full h-10 shadow-md"
                                                        onClick={() => router.push(`/orders/${order.id}/track`)}
                                                    >
                                                        <Truck className="h-4 w-4 mr-2" /> Track Delivery
                                                    </Button>
                                                )}
                                                <Button size="icon" variant="ghost" className="rounded-full h-10 w-10 border">
                                                    <MessageSquare className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    )}
                </TabsContent>
            </Tabs>
        </div>
    );
}
