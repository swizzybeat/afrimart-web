'use client';

import { useState, useEffect } from 'react';
import { apiRequest } from '@/lib/api';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { MapPin, Clock, DollarSign, Navigation, Package } from 'lucide-react';
import { toast } from 'sonner';

export default function CourierJobsPage() {
    const [jobs, setJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [biddingJob, setBiddingJob] = useState<any | null>(null);
    const [bidAmount, setBidAmount] = useState('');
    const [bidEta, setBidEta] = useState('');

    const fetchJobs = async () => {
        try {
            const res = await apiRequest('/logistics/jobs');
            if (res.ok) setJobs(await res.json());
        } catch (err) {
            toast.error("Failed to load jobs");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const submitBid = async () => {
        if (!biddingJob) return;
        try {
            const res = await apiRequest(`/logistics/jobs/${biddingJob.id}/bid`, {
                method: 'POST',
                body: JSON.stringify({
                    amount: Number(bidAmount),
                    eta: Number(bidEta)
                })
            });

            if (res.ok) {
                toast.success("Bid submitted successfully!");
                setBiddingJob(null);
                setBidAmount('');
                setBidEta('');
            } else {
                toast.error("Failed to submit bid");
            }
        } catch (err) {
            toast.error("Something went wrong");
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Available Jobs</h1>
                <p className="text-muted-foreground">Find nearby delivery opportunities and submit your best offer.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {jobs.map((job) => (
                    <Card key={job.id} className="border-none shadow-sm hover:shadow-md transition-all rounded-3xl overflow-hidden group">
                        <div className="h-32 bg-gray-100 relative group-hover:bg-blue-50 transition-colors">
                            {/* Map Placeholder */}
                            <div className="absolute inset-0 flex items-center justify-center text-gray-300">
                                <Navigation className="h-10 w-10" />
                            </div>
                            <Badge className="absolute top-4 right-4 bg-white text-black font-bold shadow-sm">
                                ₦{Number(job.price).toLocaleString()} Offer
                            </Badge>
                        </div>
                        <CardContent className="p-6 space-y-4">
                            <div className="space-y-3">
                                <div className="flex items-start gap-3">
                                    <MapPin className="h-5 w-5 text-green-600 mt-0.5" />
                                    <div>
                                        <p className="text-xs font-bold text-muted-foreground uppercase">Pickup</p>
                                        <p className="text-sm font-medium">{job.order?.seller?.firstName || 'Vendor'} Store</p>
                                    </div>
                                </div>
                                <div className="w-0.5 h-4 bg-gray-200 ml-2.5 my-1" />
                                <div className="flex items-start gap-3">
                                    <MapPin className="h-5 w-5 text-red-600 mt-0.5" />
                                    <div>
                                        <p className="text-xs font-bold text-muted-foreground uppercase">Dropoff</p>
                                        <p className="text-sm font-medium line-clamp-1">{job.order?.deliveryAddress || 'Customer Address'}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-xs font-bold bg-gray-50 p-3 rounded-xl">
                                <Package className="h-4 w-4 text-gray-400" />
                                <span>{job.order?.items?.length || 1} Item(s)</span>
                                <span className="mx-2 text-gray-300">|</span>
                                <Clock className="h-4 w-4 text-gray-400" />
                                <span>Urgent</span>
                            </div>

                            <Button onClick={() => setBiddingJob(job)} className="w-full h-11 bg-blue-600 hover:bg-blue-700 font-bold rounded-xl">
                                Place Bid
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Dialog open={!!biddingJob} onOpenChange={(o: boolean) => !o && setBiddingJob(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Submit Bid Offer</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label>Your Price (₦)</Label>
                            <Input
                                type="number"
                                placeholder="e.g. 2500"
                                value={bidAmount}
                                onChange={(e) => setBidAmount(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Estimated Time (Minutes)</Label>
                            <Input
                                type="number"
                                placeholder="e.g. 45"
                                value={bidEta}
                                onChange={(e) => setBidEta(e.target.value)}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setBiddingJob(null)}>Cancel</Button>
                        <Button onClick={submitBid} className="bg-blue-600 font-bold">Submit Bid</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
