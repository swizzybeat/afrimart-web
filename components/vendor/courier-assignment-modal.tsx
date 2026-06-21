'use client';

import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Timer, Star, Truck, ShieldCheck, Check } from "lucide-react";
import { apiRequest } from '@/lib/api';
import { toast } from 'sonner';
import { Bid } from '@/lib/types';
import { useCallback } from 'react';

interface CourierAssignmentModalProps {
    isOpen: boolean;
    onClose: () => void;
    orderId: string; // This might be jobId in the backend, but we'll resolve it
    jobId?: string; // If we have the job ID directly
    onAssign: () => void;
}

export function CourierAssignmentModal({ isOpen, onClose, jobId, onAssign }: CourierAssignmentModalProps) {
    const [bids, setBids] = useState<Bid[]>([]);
    const [loading, setLoading] = useState(true);
    const [assigning, setAssigning] = useState<string | null>(null);

    // If we only have orderId, we might need to fetch the job ID first or the backend handles it.
    // For now, let's assume we pass jobId if available, or fetch it.
    // In our schema, Order has One-to-One LogisticsJob.
    // The previous page likely has access to the logistics info.

    const fetchBids = useCallback(async () => {
        if (!jobId) return;
        setLoading(true);
        try {
            const res = await apiRequest(`/logistics/jobs/${jobId}/bids`);
            if (res.ok) {
                const data = await res.json();
                setBids(data);
            }
        } catch (err) {
            toast.error("Failed to load bids");
        } finally {
            setLoading(false);
        }
    }, [jobId]);

    useEffect(() => {
        if (isOpen && jobId) {
            fetchBids();
        }
    }, [isOpen, jobId, fetchBids]);

    const handleAssign = async (courierId: string) => {
        if (!jobId) return;
        setAssigning(courierId);
        try {
            const res = await apiRequest(`/logistics/jobs/${jobId}/assign`, {
                method: 'POST',
                body: JSON.stringify({ courierId })
            });

            if (res.ok) {
                toast.success("Courier assigned successfully!");
                onAssign();
                onClose();
            } else {
                toast.error("Failed to assign courier");
            }
        } catch (err) {
            toast.error("Something went wrong");
        } finally {
            setAssigning(null);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-xl p-0 overflow-hidden bg-gray-50/50">
                <DialogHeader className="p-6 bg-white border-b">
                    <DialogTitle className="text-xl font-bold">Select Delivery Partner</DialogTitle>
                    <DialogDescription>
                        Review competitive bids from verified couriers.
                    </DialogDescription>
                </DialogHeader>

                <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                    {loading ? (
                        <div className="text-center py-10">Loading bids...</div>
                    ) : bids.length === 0 ? (
                        <div className="text-center py-10">
                            <Truck className="h-10 w-10 mx-auto text-gray-300 mb-2" />
                            <p className="text-muted-foreground">No bids received yet.</p>
                        </div>
                    ) : (
                        bids.map((bid, index) => (
                            <div key={bid.id} className="group relative bg-white rounded-2xl p-4 shadow-sm border hover:border-green-500 transition-all">
                                {index === 0 && (
                                    <div className="absolute -top-3 right-4 bg-green-600 text-white text-[10px] font-black uppercase px-2 py-1 rounded-full shadow-sm">
                                        Best Match
                                    </div>
                                )}
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex gap-3">
                                        <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                                            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${bid.courierId}`} />
                                            <AvatarFallback>{bid.courier.fullName[0]}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <h4 className="font-bold text-gray-900">{bid.courier.fullName}</h4>
                                                <Badge variant="secondary" className="h-5 text-[10px] font-bold bg-blue-50 text-blue-700 hover:bg-blue-100 border-none">
                                                    {bid.courier.vehicleType || 'Motorbike'}
                                                </Badge>
                                            </div>
                                            <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                                                <span className="flex items-center gap-1 text-yellow-600 font-bold bg-yellow-50 px-1.5 py-0.5 rounded">
                                                    <Star className="h-3 w-3 fill-current" /> {bid.courier.rating.toFixed(1)}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <ShieldCheck className="h-3 w-3 text-green-600" /> Verified
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-2xl font-black text-gray-900">₦{Number(bid.bidAmount).toLocaleString()}</div>
                                        <div className="flex items-center justify-end gap-1 text-xs font-bold text-green-600">
                                            <Timer className="h-3 w-3" /> {bid.eta} mins away
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4 pt-4 border-t flex items-center justify-between">
                                    <div className="text-xs text-muted-foreground">
                                        Trust Score: <span className="font-bold text-gray-700">{100 + (bid.score * -1).toFixed(0)}/100</span>
                                    </div>
                                    <Button
                                        onClick={() => handleAssign(bid.courierId)}
                                        disabled={!!assigning}
                                        className="h-9 px-6 font-bold rounded-lg bg-gray-900 hover:bg-green-600 text-white transition-colors"
                                    >
                                        {assigning === bid.courierId ? 'Assigning...' : 'Accept Bid'}
                                    </Button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
