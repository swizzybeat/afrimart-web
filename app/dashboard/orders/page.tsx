'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from 'next/link';

export default function OrderHistoryPage() {
    const [orders, setOrders] = useState<any[]>([]);

    useEffect(() => {
        // Mock data for MVP - in real app, fetch from /orders
        setOrders([
            {
                id: 'ord-123',
                date: '2025-12-06',
                total: 16500,
                status: 'PAID_ESCROW',
                items: [{ name: 'Pro Gaming Headset', quantity: 1 }]
            },
            {
                id: 'ord-124',
                date: '2025-12-05',
                total: 5000,
                status: 'DELIVERED',
                items: [{ name: 'Wireless Mouse', quantity: 1 }]
            }
        ]);
    }, []);

    return (
        <div className="container py-10">
            <h1 className="text-3xl font-bold mb-6">My Orders</h1>
            <div className="space-y-4">
                {orders.map((order) => (
                    <Card key={order.id}>
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-center">
                                <CardTitle>Order #{order.id}</CardTitle>
                                <Badge variant={order.status === 'DELIVERED' ? 'default' : 'outline'}>
                                    {order.status.replace('_', ' ')}
                                </Badge>
                            </div>
                            <CardDescription>Placed on {order.date}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex justify-between items-center">
                                <div>
                                    {order.items.map((item: any, i: number) => (
                                        <p key={i} className="font-medium">{item.quantity}x {item.name}</p>
                                    ))}
                                </div>
                                <div className="text-right">
                                    <p className="font-bold">₦{order.total.toLocaleString()}</p>
                                    <Link href={`/dashboard/orders/${order.id}`}>
                                        <Button variant="link" className="px-0">View Details</Button>
                                    </Link>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
