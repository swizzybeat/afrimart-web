'use client';

import { useState, useEffect } from 'react';
import { apiRequest } from '@/lib/api';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Package, Navigation, CheckCircle2, Phone, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function CourierDeliveriesPage() {
    const [available, setAvailable] = useState<any[]>([]);
    const [active, setActive] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchDeliveries = async () => {
        try {
            const availRes = await apiRequest('/couriers/available-deliveries');
            if (availRes.ok) setAvailable(await availRes.json());

            const activeRes = await apiRequest('/couriers/me/deliveries');
            if (activeRes.ok) setActive(await activeRes.json());
        } catch (err) {
            toast.error("Failed to load deliveries");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDeliveries();
    }, []);

    const acceptJob = async (id: number) => {
        try {
            const res = await apiRequest(`/couriers/deliveries/${id}/accept`, { method: 'POST' });
            if (res.ok) {
                toast.success("Job accepted!");
                fetchDeliveries();
            }
        } catch (err) {
            toast.error("Failed to accept job");
        }
    };

    const updateStatus = async (id: number, status: string) => {
        try {
            const res = await apiRequest(`/couriers/deliveries/${id}/status`, {
                method: 'PATCH',
                body: JSON.stringify({ status, tracking_notes: `Status changed to ${status}` })
            });
            if (res.ok) {
                toast.success(`Marked as ${status.toLowerCase()}`);
                fetchDeliveries();
            }
        } catch (err) {
            toast.error("Update failed");
        }
    };

    if (loading) return <div className="p-20 text-center">Checking for new jobs...</div>;

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Delivery Tasks</h1>
                    <p className="text-muted-foreground">Accept and manage your current delivery runs.</p>
                </div>
            </div>

            <Tabs defaultValue="active" className="space-y-6">
                <TabsList className="bg-transparent border-b rounded-none h-auto p-0 gap-6">
                    <TabsTrigger value="active" className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600 data-[state=active]:bg-transparent pb-4 px-0 font-bold">Active Tracks ({active.length})</TabsTrigger>
                    <TabsTrigger value="available" className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600 data-[state=active]:bg-transparent pb-4 px-0 font-bold">Available Market ({available.length})</TabsTrigger>
                </TabsList>

                <TabsContent value="active" className="space-y-6">
                    {active.length === 0 ? (
                        <div className="text-center py-20 bg-white rounded-3xl border border-dashed">
                            <Package className="h-12 w-12 text-gray-200 mx-auto mb-4" />
                            <p className="text-muted-foreground">No active deliveries. Check the market!</p>
                        </div>
                    ) : (
                        active.map((delivery) => (
                            <Card key={delivery.id} className="border-none shadow-md rounded-2xl overflow-hidden bg-white">
                                <CardContent className="p-0">
                                    <div className="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x">
                                        <div className="flex-1 p-6 space-y-6">
                                            <div className="flex justify-between">
                                                <Badge className="bg-blue-100 text-blue-700 font-bold px-3 border-none">{delivery.status}</Badge>
                                                <p className="font-mono text-xs text-gray-400">#DLV-{delivery.id}</p>
                                            </div>

                                            <div className="grid grid-cols-1 gap-6">
                                                <div className="flex gap-4">
                                                    <div className="h-11 w-1 px-1 bg-green-500 rounded-full" />
                                                    <div>
                                                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Pickup (Vendor)</p>
                                                        <p className="font-bold text-sm">Afrimart Partner Store</p>
                                                        <p className="text-xs text-muted-foreground">Lekki Phase 1, Lagos</p>
                                                    </div>
                                                </div>
                                                <div className="flex gap-4">
                                                    <div className="h-11 w-1 px-1 bg-orange-500 rounded-full" />
                                                    <div>
                                                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Drop-off (Buyer)</p>
                                                        <p className="font-bold text-sm">{delivery.order?.deliveryAddress}</p>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex gap-2">
                                                {delivery.status === 'ACCEPTED' && (
                                                    <Button className="flex-1 bg-blue-600 hover:bg-blue-700 h-11 rounded-xl font-bold" onClick={() => updateStatus(delivery.id, 'PICKED_UP')}>
                                                        Mark as Picked Up
                                                    </Button>
                                                )}
                                                {delivery.status === 'PICKED_UP' && (
                                                    <Button className="flex-1 bg-green-600 hover:bg-green-700 h-11 rounded-xl font-bold" onClick={() => updateStatus(delivery.id, 'DELIVERED')}>
                                                        Confirm Delivered
                                                    </Button>
                                                )}
                                                <Button size="icon" variant="outline" className="h-11 w-11 rounded-xl border-gray-100">
                                                    <Phone className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                        <div className="w-full md:w-64 bg-gray-50/50 p-6 flex flex-col justify-between">
                                            <div className="space-y-4">
                                                <div>
                                                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Fee Earned</p>
                                                    <p className="text-2xl font-black">₦2,500</p>
                                                </div>
                                                <Badge variant="outline" className="bg-white border-blue-100 text-blue-700 font-bold">
                                                    Escrow Verified
                                                </Badge>
                                            </div>
                                            <Button variant="ghost" className="w-full justify-start text-xs hover:bg-white" onClick={() => window.open(`https://maps.google.com?q=${delivery.order?.deliveryAddress}`)}>
                                                <Navigation className="mr-2 h-3 w-3" /> Get Directions
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    )}
                </TabsContent>

                <TabsContent value="available" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {available.map((job) => (
                        <Card key={job.id} className="border-none shadow-sm hover:shadow-md transition-shadow bg-white rounded-2xl overflow-hidden">
                            <CardHeader className="bg-gray-50/50 p-4 border-b">
                                <div className="flex justify-between items-center">
                                    <p className="text-sm font-black text-gray-900">₦2,500 Earning</p>
                                    <span className="text-[10px] font-mono font-bold text-gray-400">#JOB-{job.id}</span>
                                </div>
                            </CardHeader>
                            <CardContent className="p-4 space-y-4">
                                <div className="space-y-3">
                                    <div className="flex items-start gap-2">
                                        <MapPin className="h-4 w-4 text-green-600 mt-0.5" />
                                        <div className="text-xs">
                                            <p className="font-bold">Lekki 1 → Ajah</p>
                                            <p className="text-muted-foreground">Approx. 4.2km</p>
                                        </div>
                                    </div>
                                </div>
                                <Button className="w-full bg-blue-600 hover:bg-blue-700 font-bold rounded-xl h-10" onClick={() => acceptJob(job.id)}>
                                    Accept Delivery Job
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </TabsContent>
            </Tabs>
        </div>
    );
}
