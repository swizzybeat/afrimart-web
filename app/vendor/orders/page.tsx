'use client';

import { useState, useEffect } from 'react';
import { apiRequest } from '@/lib/api';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Package, Truck, CheckCircle2, Clock, AlertCircle, MapPin, User, ChevronRight } from "lucide-react";
import { toast } from 'sonner';
import { CourierAssignmentModal } from '@/components/vendor/courier-assignment-modal';

export default function VendorOrdersPage() {
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [assigningJobId, setAssigningJobId] = useState<string | null>(null);

    const fetchOrders = async () => {
        try {
            const res = await apiRequest('/vendors/me/orders');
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

    const updateStatus = async (orderId: number, status: string) => {
        try {
            const res = await apiRequest(`/vendors/orders/${orderId}/status`, {
                method: 'PATCH',
                body: JSON.stringify({ status })
            });
            if (res.ok) {
                toast.success(`Order ${status.toLowerCase()}!`);
                fetchOrders();
            }
        } catch (err) {
            toast.error("Status update failed");
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'PENDING': return 'bg-yellow-100 text-yellow-700';
            case 'ACCEPTED': return 'bg-blue-100 text-blue-700';
            case 'READY_FOR_PICKUP': return 'bg-purple-100 text-purple-700';
            case 'DELIVERED': return 'bg-green-100 text-green-700';
            case 'CANCELLED': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    if (loading) return <div className="p-20 text-center">Loading your queue...</div>;

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Order Fulfillment</h1>
                <p className="text-muted-foreground">Manage incoming orders and delivery assignments.</p>
            </div>

            <Tabs defaultValue="pending" className="space-y-6">
                <TabsList className="bg-transparent border-b rounded-none h-auto p-0 gap-6">
                    <TabsTrigger value="pending" className="rounded-none border-b-2 border-transparent data-[state=active]:border-green-600 data-[state=active]:bg-transparent pb-4 px-0 font-bold">Pending Approval</TabsTrigger>
                    <TabsTrigger value="processing" className="rounded-none border-b-2 border-transparent data-[state=active]:border-green-600 data-[state=active]:bg-transparent pb-4 px-0 font-bold">Processing</TabsTrigger>
                    <TabsTrigger value="completed" className="rounded-none border-b-2 border-transparent data-[state=active]:border-green-600 data-[state=active]:bg-transparent pb-4 px-0 font-bold">History</TabsTrigger>
                </TabsList>

                <TabsContent value="pending" className="space-y-6">
                    {orders.filter(o => o.status === 'PENDING').length === 0 ? (
                        <div className="text-center py-20 bg-white rounded-3xl border border-dashed">
                            <Clock className="h-12 w-12 text-gray-200 mx-auto mb-4" />
                            <p className="text-muted-foreground">No new orders waiting for approval</p>
                        </div>
                    ) : (
                        orders.filter(o => o.status === 'PENDING').map((order) => (
                            <Card key={order.id} className="border-none shadow-sm rounded-2xl overflow-hidden bg-white">
                                <CardContent className="p-0">
                                    <div className="flex flex-col md:flex-row">
                                        <div className="flex-1 p-6 space-y-4">
                                            <div className="flex items-center justify-between">
                                                <Badge className="bg-yellow-100 text-yellow-700 uppercase font-black text-[10px] tracking-widest border-none">Action Required</Badge>
                                                <p className="font-mono font-bold text-gray-400">#AFR-{order.id}</p>
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-lg mb-1">{order.items.length} Items • ₦{order.totalAmount.toLocaleString()}</h3>
                                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                    <MapPin className="h-3 w-3" /> {order.deliveryAddress}
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <Button className="h-10 px-6 bg-green-600 hover:bg-green-700 font-bold rounded-xl" onClick={() => updateStatus(order.id, 'ACCEPTED')}>
                                                    Accept & Process
                                                </Button>
                                                <Button variant="ghost" className="h-10 px-6 text-red-600 hover:bg-red-50 font-bold rounded-xl" onClick={() => updateStatus(order.id, 'CANCELLED')}>
                                                    Reject
                                                </Button>
                                            </div>
                                        </div>
                                        <div className="w-full md:w-64 bg-gray-50 p-6 flex flex-col justify-center border-l">
                                            <p className="text-xs font-bold text-muted-foreground uppercase mb-2">Buyer</p>
                                            <div className="flex items-center gap-2">
                                                <div className="h-8 w-8 bg-gray-200 rounded-full" />
                                                <p className="font-bold text-sm">Customer #{order.buyerId}</p>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    )}
                </TabsContent>

                <TabsContent value="processing" className="space-y-6">
                    {orders.filter(o => ['ACCEPTED', 'READY_FOR_PICKUP', 'IN_TRANSIT'].includes(o.status)).map((order) => (
                        <Card key={order.id} className="border-none shadow-sm rounded-2xl bg-white overflow-hidden">
                            <div className={`h-1 w-full ${getStatusColor(order.status).split(' ')[0]}`} />
                            <CardContent className="p-6">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3">
                                            <Badge className={`${getStatusColor(order.status)} border-none font-bold uppercase`}>{order.status}</Badge>
                                            <span className="font-mono text-sm text-gray-400 font-bold">#AFR-{order.id}</span>
                                        </div>
                                        <h3 className="font-bold">₦{Number(order.totalAmount).toLocaleString()} • {order.items?.[0]?.product?.title || 'Unknown Item'} + others</h3>
                                    </div>

                                    <div className="flex gap-3">
                                        {order.status === 'ACCEPTED' && (
                                            <Button className="bg-purple-600 hover:bg-purple-700 font-bold rounded-xl h-10 px-6" onClick={() => updateStatus(order.id, 'READY_FOR_PICKUP')}>
                                                Mark Ready for Pickup
                                            </Button>
                                        )}
                                        {order.status === 'READY_FOR_PICKUP' && (
                                            <Button
                                                className="bg-blue-600 hover:bg-blue-700 font-bold rounded-xl h-10 px-6"
                                                onClick={() => order.logisticsJob?.id && setAssigningJobId(order.logisticsJob.id)}
                                            >
                                                Assign Courier <ChevronRight className="ml-2 h-4 w-4" />
                                            </Button>
                                        )}
                                        {order.status === 'IN_TRANSIT' && (
                                            <div className="flex items-center gap-2 text-blue-600 font-bold text-sm">
                                                <Truck className="h-4 w-4 animate-pulse" /> Out for Delivery
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </TabsContent>
            </Tabs>

            <CourierAssignmentModal
                isOpen={!!assigningJobId}
                onClose={() => setAssigningJobId(null)}
                orderId="" // Not strictly needed if we have jobId
                jobId={assigningJobId || ''}
                onAssign={() => {
                    fetchOrders();
                    setAssigningJobId(null);
                }}
            />
        </div>
    );
}
