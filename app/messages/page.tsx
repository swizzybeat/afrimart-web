'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageSquare, ShoppingBag, Loader2 } from "lucide-react";
import { toast } from 'sonner';

export default function MessagesPage() {
    const router = useRouter();
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                toast.error('Please login to view messages');
                router.push('/auth/login');
                return;
            }

            try {
                // Fetch orders as they act as conversation threads
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/orders`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (!res.ok) throw new Error('Failed to fetch conversations');
                const data = await res.json();
                setOrders(data);
            } catch (err) {
                console.error(err);
                toast.error('Could not load messages');
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [router]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <Loader2 className="h-8 w-8 animate-spin text-green-600" />
            </div>
        );
    }

    return (
        <div className="container py-10 px-4 md:px-6">
            <h1 className="text-3xl font-bold mb-8">Messages</h1>

            {orders.length === 0 ? (
                <div className="text-center py-20 bg-gray-50 rounded-lg">
                    <MessageSquare className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">No messages yet</h3>
                    <p className="text-gray-500 mt-2">Start a conversation by placing an order.</p>
                </div>
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {orders.map((order) => (
                        <Card
                            key={order.id}
                            className="cursor-pointer hover:shadow-md transition-shadow group"
                            onClick={() => router.push(`/messages/${order.id}`)}
                        >
                            <CardContent className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="p-2 bg-green-100 rounded-full text-green-700">
                                        <ShoppingBag className="h-5 w-5" />
                                    </div>
                                    <span className="text-xs font-mono text-gray-500">#{order.id.slice(0, 8)}</span>
                                </div>
                                <h3 className="font-semibold text-lg mb-1 group-hover:text-green-600 transition-colors">
                                    Order for {order.items?.[0]?.product?.title || 'Items'}
                                </h3>
                                <p className="text-sm text-gray-500 line-clamp-2">
                                    Click to chat with {order.sellerId ? 'Seller' : 'Buyer'} regarding this order.
                                </p>
                                <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
                                    <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                                    <span className={`px-2 py-1 rounded-full ${order.status === 'COMPLETED' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                        }`}>
                                        {order.status}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
