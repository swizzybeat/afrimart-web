'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { apiRequest } from '@/lib/api';
import { Address, CheckoutPreview } from '@/lib/types';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, CreditCard, ShieldCheck, Truck, CheckCircle2, ChevronRight } from "lucide-react";
import { toast } from 'sonner';

export default function CheckoutPage() {
    const router = useRouter();
    const [preview, setPreview] = useState<CheckoutPreview | null>(null);
    const [addresses, setAddresses] = useState<Address[]>([]);
    const [selectedAddress, setSelectedAddress] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);
    const [success, setSuccess] = useState(false);

    const fetchData = useCallback(async () => {
        try {
            // Fetch Preview
            const prevRes = await apiRequest('/checkout/preview');
            if (prevRes.ok) setPreview(await prevRes.json());

            // Fetch Addresses
            const addrRes = await apiRequest('/addresses');
            if (addrRes.ok) {
                const data: Address[] = await addrRes.json();
                setAddresses(data);
                if (data.length > 0) setSelectedAddress(data.find((a) => a.isDefault)?.id || data[0].id);
            }
        } catch {
            toast.error("Failed to load checkout data");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handlePlaceOrder = async () => {
        if (!selectedAddress) {
            toast.error("Please select a delivery address");
            return;
        }

        setProcessing(true);
        try {
            const res = await apiRequest('/checkout', {
                method: 'POST',
                body: JSON.stringify({ address_id: selectedAddress })
            });

            if (res.ok) {
                setSuccess(true);
                toast.success("Order placed successfully!");
                setTimeout(() => router.push('/orders'), 3000);
            } else {
                const err = await res.json().catch(() => ({ detail: "Checkout failed" }));
                toast.error(err.detail);
            }
        } catch {
            toast.error("An error occurred during checkout");
        } finally {
            setProcessing(false);
        }
    };

    if (loading) return <div className="p-20 text-center">Preparing your delivery...</div>;

    if (success) {
        return (
            <div className="container py-24 text-center max-w-md space-y-8">
                <div className="mx-auto w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center animate-bounce">
                    <CheckCircle2 className="h-12 w-12" />
                </div>
                <div className="space-y-2">
                    <h2 className="text-4xl font-extrabold tracking-tight">Success!</h2>
                    <p className="text-muted-foreground">Your order has been placed and is being processed by the vendors.</p>
                </div>
                <div className="pt-4">
                    <Button variant="outline" className="rounded-full px-8 h-12" onClick={() => router.push('/orders')}>
                        View My Orders <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="container px-4 py-8 max-w-6xl">
            <h1 className="text-4xl font-extrabold tracking-tight mb-8">Secure Checkout</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Left Column: Address & Payment */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Address Selection */}
                    <Card className="border-none bg-white shadow-sm overflow-hidden rounded-3xl">
                        <CardHeader className="bg-gray-50/50 p-6">
                            <CardTitle className="flex items-center gap-2 text-xl">
                                <MapPin className="h-5 w-5 text-green-600" />
                                Delivery Address
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-6">
                            {addresses.length === 0 ? (
                                <div className="py-6 text-center text-muted-foreground border-2 border-dashed rounded-2xl">
                                    <p className="mb-4">No addresses found</p>
                                    <Button variant="outline" className="rounded-full">Add New Address</Button>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {addresses.map((addr: any) => (
                                        <div
                                            key={addr.id}
                                            className={`p-5 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-4 ${selectedAddress === addr.id ? 'border-green-600 bg-green-50/30' : 'border-gray-100'}`}
                                            onClick={() => setSelectedAddress(addr.id)}
                                        >
                                            <div className={`h-5 w-5 rounded-full border-2 mt-1 flex items-center justify-center ${selectedAddress === addr.id ? 'border-green-600' : 'border-gray-300'}`}>
                                                {selectedAddress === addr.id && <div className="h-2.5 w-2.5 bg-green-600 rounded-full"></div>}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between">
                                                    <p className="font-bold text-gray-900">{addr.addressLine}</p>
                                                    {addr.isDefault && <Badge variant="secondary" className="bg-green-100 text-green-700">Default</Badge>}
                                                </div>
                                                <p className="text-sm text-muted-foreground">{addr.city}, {addr.state} • {addr.postalCode}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Payment Simulation */}
                    <Card className="border-none bg-white shadow-sm overflow-hidden rounded-3xl">
                        <CardHeader className="bg-gray-50/50 p-6">
                            <CardTitle className="flex items-center gap-2 text-xl">
                                <CreditCard className="h-5 w-5 text-green-600" />
                                Payment Method
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-6">
                            <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100 flex items-start gap-3">
                                <ShieldCheck className="h-6 w-6 text-blue-600 shrink-0" />
                                <div>
                                    <p className="text-sm font-bold text-blue-900">Secure Bank-Verified Checkout</p>
                                    <p className="text-xs text-blue-700">Funds will be held in escrow until you confirm delivery satisfaction.</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column: Order Review */}
                <div className="space-y-6">
                    <Card className="border-none bg-gray-900 text-white shadow-2xl rounded-3xl overflow-hidden">
                        <CardHeader className="p-6 border-b border-white/10">
                            <CardTitle className="text-xl">Review Order</CardTitle>
                        </CardHeader>
                        <CardContent className="p-6 space-y-6">
                            <div className="space-y-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Subtotal</span>
                                    <span className="font-bold">₦{preview?.subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Delivery Fee</span>
                                    <span className="font-bold">₦{preview?.delivery_total.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Tax (7.5% VAT)</span>
                                    <span className="font-bold">₦{preview?.tax_total.toLocaleString()}</span>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-white/10">
                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="text-[10px] uppercase font-black tracking-widest text-green-400 mb-1">Final Amount</p>
                                        <p className="text-4xl font-extrabold">₦{preview?.grand_total.toLocaleString()}</p>
                                    </div>
                                </div>
                            </div>

                            <Button
                                className="w-full h-14 bg-green-600 hover:bg-green-700 text-white font-bold text-lg rounded-2xl shadow-xl transition-all disabled:opacity-50"
                                onClick={handlePlaceOrder}
                                disabled={processing || !selectedAddress}
                            >
                                {processing ? 'Processing...' : 'Pay & Place Order'}
                            </Button>

                            <div className="flex flex-col items-center gap-2 pt-2">
                                <p className="text-[10px] text-gray-500 flex items-center gap-1 uppercase tracking-tighter">
                                    <Truck className="h-3 w-3" /> Includes Shipping from {preview?.vendor_count} Vendors
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <p className="text-[10px] text-center text-muted-foreground px-4">
                        By placing this order, you agree to Afrimart's terms of service and our escrow-based buyer protection policy.
                    </p>
                </div>
            </div>
        </div>
    );
}
