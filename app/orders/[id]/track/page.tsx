'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { apiRequest } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Package, Truck, CheckCircle2, Clock, MapPin, Calendar, Info } from "lucide-react";
import { toast } from 'sonner';

export default function OrderTrackingPage() {
    const params = useParams();
    const router = useRouter();
    const [order, setOrder] = useState<any>(null);
    const [tracking, setTracking] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchTrackingData = async () => {
        try {
            const [orderRes, trackingRes] = await Promise.all([
                apiRequest(`/orders/${params.id}`),
                apiRequest(`/orders/${params.id}/tracking`)
            ]);

            if (orderRes.ok) setOrder(await orderRes.json());
            if (trackingRes.ok) setTracking(await trackingRes.json());
        } catch (err) {
            toast.error("Failed to load tracking data");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (params.id) fetchTrackingData();
    }, [params.id]);

    const getStatusStep = (status: string) => {
        const steps = ['PENDING', 'ACCEPTED', 'READY_FOR_PICKUP', 'IN_TRANSIT', 'DELIVERED'];
        return steps.indexOf(status);
    };

    if (loading) return <div className="p-20 text-center animate-pulse">Scanning logistics network...</div>;
    if (!order) return <div className="p-20 text-center">Order not found.</div>;

    const currentStep = getStatusStep(order.status);

    return (
        <div className="container px-4 py-8 max-w-4xl mx-auto space-y-8">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" className="rounded-full border" onClick={() => router.back()}>
                    <ChevronLeft className="h-5 w-5" />
                </Button>
                <div>
                    <h1 className="text-3xl font-black tracking-tight">Track Delivery</h1>
                    <p className="text-muted-foreground font-medium">Order #AFR-{order.id.toString().padStart(6, '0')}</p>
                </div>
            </div>

            {/* Visual Progress Bar */}
            <Card className="border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden">
                <CardContent className="p-10">
                    <div className="relative flex justify-between items-center mb-12">
                        {/* Connecting Line */}
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-100 -z-10 rounded-full" />
                        <div
                            className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-green-500 transition-all duration-1000 -z-10 rounded-full"
                            style={{ width: `${(currentStep / 4) * 100}%` }}
                        />

                        {[
                            { label: 'Placed', icon: Calendar, status: 'PENDING' },
                            { label: 'Accepted', icon: Package, status: 'ACCEPTED' },
                            { label: 'Prepared', icon: Clock, status: 'READY_FOR_PICKUP' },
                            { label: 'Shipped', icon: Truck, status: 'IN_TRANSIT' },
                            { label: 'Delivered', icon: CheckCircle2, status: 'DELIVERED' }
                        ].map((step, idx) => {
                            const isCompleted = idx <= currentStep;
                            const isCurrent = idx === currentStep;
                            return (
                                <div key={idx} className="flex flex-col items-center gap-3">
                                    <div className={`h-12 w-12 rounded-full flex items-center justify-center transition-all duration-500 border-4 ${isCompleted ? 'bg-green-600 border-green-100 text-white shadow-lg shadow-green-200' : 'bg-white border-gray-50 text-gray-300'
                                        }`}>
                                        <step.icon className={`h-5 w-5 ${isCurrent ? 'animate-bounce' : ''}`} />
                                    </div>
                                    <span className={`text-[10px] font-black uppercase tracking-widest ${isCompleted ? 'text-green-700' : 'text-gray-300'}`}>
                                        {step.label}
                                    </span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-gray-50">
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <MapPin className="h-5 w-5 text-green-600" />
                                <div>
                                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Delivery Address</p>
                                    <p className="font-bold text-sm">{order.deliveryAddress}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Package className="h-5 w-5 text-blue-600" />
                                <div>
                                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Courier Partner</p>
                                    <p className="font-bold text-sm">{order.courier?.fullName || 'Assigning soon...'}</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gray-50/50 p-6 rounded-3xl border border-gray-100">
                            <div className="flex items-start gap-3">
                                <Info className="h-5 w-5 text-orange-500 mt-1" />
                                <div>
                                    <p className="font-bold text-sm mb-1">Current Status</p>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        Your order is currently <strong>{order.status.replace(/_/g, ' ')}</strong>.
                                        {order.status === 'PENDING' && " We're waiting for the vendor to confirm your items."}
                                        {order.status === 'ACCEPTED' && " Great news! The vendor has started preparing your order."}
                                        {order.status === 'IN_TRANSIT' && " It's on the way! Your courier is moving to your location."}
                                        {order.status === 'DELIVERED' && " Package dropped off! Please confirm receipt if everything is perfect."}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Timeline Events */}
            <div className="space-y-6">
                <h2 className="text-xl font-bold px-4">Journey Log</h2>
                <div className="space-y-4">
                    {tracking.length === 0 ? (
                        <p className="text-center text-muted-foreground py-10 font-medium">Logistics updates will appear here.</p>
                    ) : (
                        tracking.map((event, i) => (
                            <div key={event.id} className="relative pl-10">
                                {/* Vertical line */}
                                {i !== tracking.length - 1 && (
                                    <div className="absolute left-[1.125rem] top-8 w-0.5 h-full bg-gray-100" />
                                )}
                                <div className="absolute left-0 top-1 h-9 w-9 rounded-full bg-white border-2 border-green-600 flex items-center justify-center">
                                    <div className="h-2 w-2 rounded-full bg-green-600 animate-pulse" />
                                </div>
                                <div className="space-y-1">
                                    <div className="flex items-center justify-between">
                                        <p className="font-black text-sm uppercase tracking-tight">{event.status.replace(/_/g, ' ')}</p>
                                        <p className="text-[10px] font-bold text-muted-foreground">{new Date(event.timestamp).toLocaleString()}</p>
                                    </div>
                                    <p className="text-sm text-muted-foreground font-medium">{event.notes || "Status updated automatically."}</p>
                                    {event.latitude && (
                                        <p className="text-[10px] flex items-center gap-1 text-blue-500 font-bold">
                                            <MapPin className="h-3 w-3" /> Location Tagged: {event.latitude.toFixed(4)}, {event.longitude.toFixed(4)}
                                        </p>
                                    )}
                                </div>
                            </div>
                        )).reverse()
                    )}
                </div>
            </div>
        </div>
    );
}
