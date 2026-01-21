'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// Mock implementation since we don't have dynamic routes set up perfectly with params in this environment yet
export default function OrderDetailsPage({ params }: { params: { id: string } }) {
    const [status, setStatus] = useState('PAID_ESCROW');

    const handleReleaseFunds = () => {
        if (confirm("Are you sure you have received the item? This will release funds to the seller.")) {
            setStatus('COMPLETED');
            alert("Funds released to seller! Transaction complete.");
        }
    };

    const handleDispute = async () => {
        const reason = prompt("Please enter reason for dispute:");
        if (!reason) return;

        // Simulate AI Analysis call
        // const res = await fetch('http://localhost:3000/ai/dispute-analysis', ...);

        const isFake = reason.toLowerCase().includes('fake'); // Simple mock client-side check to simulate AI response variation

        if (isFake) {
            alert(`🤖 AI Analysis:\nHigh Severity Detected. Recommendation: Immediate Refund.\n\nDispute logged automatically.`);
            setStatus('REFUNDED');
        } else {
            alert(`🤖 AI Analysis:\nMedium Severity. Recommendation: Mediated Negotiation.\n\nSupport ticket #9921 created.`);
            setStatus('DISPUTED');
        }
    };

    return (
        <div className="container py-10 max-w-3xl">
            <h1 className="text-2xl font-bold mb-6">Order Details</h1>

            <Card className="mb-6">
                <CardHeader>
                    <div className="flex justify-between">
                        <CardTitle>Status</CardTitle>
                        <Badge className="text-lg">{status.replace('_', ' ')}</Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    {status === 'PAID_ESCROW' && (
                        <div className="bg-blue-50 text-blue-800 p-4 rounded-md mb-4 border border-blue-200">
                            Funds are currently held in **Escrow**. Seller has not yet been paid.
                        </div>
                    )}
                    {status === 'COMPLETED' && (
                        <div className="bg-green-50 text-green-800 p-4 rounded-md mb-4 border border-green-200">
                            Transaction completed successfully.
                        </div>
                    )}
                    {status === 'DISPUTED' && (
                        <div className="bg-red-50 text-red-800 p-4 rounded-md mb-4 border border-red-200">
                            This order is currently in dispute resolution.
                        </div>
                    )}

                    <div className="space-y-2">
                        <h3 className="font-semibold">Tracking</h3>
                        <div className="flex gap-4 text-sm">
                            <div className="text-gray-500">Logistics Status:</div>
                            <div>Out for Delivery</div>
                        </div>
                        <div className="flex gap-4 text-sm">
                            <div className="text-gray-500">Courier:</div>
                            <div>John Doe (0801-234-5678)</div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader><CardTitle>Items</CardTitle></CardHeader>
                <CardContent>
                    <div className="flex justify-between mb-2">
                        <span>1x Pro Gaming Headset</span>
                        <span>₦15,000</span>
                    </div>
                    <div className="flex justify-between mb-2">
                        <span>Delivery Fee</span>
                        <span>₦1,500</span>
                    </div>
                    <Separator className="my-2" />
                    <div className="flex justify-between font-bold">
                        <span>Total</span>
                        <span>₦16,500</span>
                    </div>
                </CardContent>
                <CardFooter className="flex gap-4 justify-end">
                    <Button variant="destructive" onClick={handleDispute} disabled={status !== 'PAID_ESCROW'}>
                        Report Issue
                    </Button>
                    <Button className="bg-green-600 hover:bg-green-700" onClick={handleReleaseFunds} disabled={status !== 'PAID_ESCROW'}>
                        Confirm Delivery & Release Funds
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
