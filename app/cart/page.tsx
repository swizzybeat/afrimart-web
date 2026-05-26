'use client';

import { useState, useEffect } from 'react';
import { apiRequest } from '@/lib/api';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingBasket, Trash2, Plus, Minus, ArrowRight, Wallet } from "lucide-react";
import Link from 'next/link';
import { toast } from 'sonner';

interface BaseProduct {
    name: string;
}

interface Vendor {
    fullName: string;
}

interface VendorProduct {
    id: number;
    baseProduct: BaseProduct;
    images: string;
    vendor: Vendor;
}

interface CartItem {
    id: number;
    vendorProduct: VendorProduct;
    quantity: number;
    priceAtAdd: number;
}

interface Cart {
    items: CartItem[];
    totalItems: number;
    totalPrice: number;
}

export default function CartPage() {
    const [cart, setCart] = useState<Cart | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchCart = async () => {
        try {
            const res = await apiRequest('/cart');
            if (res.ok) {
                const data = await res.json();
                setCart(data);
            }
        } catch (err) {
            toast.error("Failed to load cart");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const updateQuantity = async (itemId: number, newQty: number) => {
        if (newQty < 1) return;
        try {
            const res = await apiRequest(`/cart/${itemId}`, {
                method: 'PUT',
                body: JSON.stringify({ quantity: newQty })
            });
            if (res.ok) {
                fetchCart();
            } else {
                const err = await res.json();
                toast.error(err.detail || "Quantity update failed");
            }
        } catch (err) {
            toast.error("An error occurred");
        }
    };

    const removeItem = async (itemId: number) => {
        try {
            const res = await apiRequest(`/cart/${itemId}`, { method: 'DELETE' });
            if (res.ok) {
                fetchCart();
                toast.success("Item removed");
            }
        } catch (err) {
            toast.error("Failed to remove item");
        }
    };

    const clearCart = async () => {
        if (!confirm("Clear your entire cart?")) return;
        try {
            const res = await apiRequest('/cart', { method: 'DELETE' });
            if (res.ok) {
                fetchCart();
                toast.success("Cart cleared");
            }
        } catch (err) {
            toast.error("Failed to clear cart");
        }
    };

    if (loading) return <div className="p-20 text-center">Loading your collection...</div>;

    if (!cart || cart.items.length === 0) {
        return (
            <div className="container py-24 text-center max-w-md">
                <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                    <ShoppingBasket className="h-10 w-10 text-gray-400" />
                </div>
                <h2 className="text-3xl font-bold mb-4">Your cart is empty</h2>
                <p className="text-muted-foreground mb-8">Looks like you haven't added anything yet. Discover something amazing in the marketplace!</p>
                <Link href="/products">
                    <Button className="bg-green-600 hover:bg-green-700 h-12 px-8 rounded-full font-bold">
                        Browse Products
                    </Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container px-4 py-8 max-w-6xl">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-4xl font-extrabold tracking-tight">Shopping Cart</h1>
                <Button variant="ghost" className="text-red-500 hover:text-red-600 font-semibold" onClick={clearCart}>
                    <Trash2 className="h-4 w-4 mr-2" /> Clear All
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Items List */}
                <div className="lg:col-span-2 space-y-6">
                    {cart.items.map((item: CartItem) => (
                        <Card key={item.id} className="border-none bg-white shadow-sm overflow-hidden hover:shadow-md transition-shadow rounded-2xl">
                            <CardContent className="p-6">
                                <div className="flex gap-6">
                                    <div className="h-24 w-24 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                                        <img
                                            src={JSON.parse(item.vendorProduct.images)?.[0]}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="font-bold text-lg line-clamp-1 uppercase underline decoration-green-600/30">
                                                    {item.vendorProduct.baseProduct.name}
                                                </h3>
                                                <p className="text-sm text-muted-foreground mt-1">Vendor: {item.vendorProduct.vendor?.fullName || 'Fast Seller'}</p>
                                            </div>
                                            <p className="font-black text-xl">₦{(item.priceAtAdd * item.quantity).toLocaleString()}</p>
                                        </div>

                                        <div className="flex items-center justify-between mt-6">
                                            <div className="flex items-center border rounded-full px-3 h-9 bg-gray-50 scale-90 -ml-2">
                                                <button className="px-2" onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus className="h-3 w-3" /></button>
                                                <span className="px-3 font-bold w-10 text-center text-sm">{item.quantity}</span>
                                                <button className="px-2" onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus className="h-3 w-3" /></button>
                                            </div>
                                            <button
                                                className="text-gray-400 hover:text-red-500 transition-colors"
                                                onClick={() => removeItem(item.id)}
                                            >
                                                <Trash2 className="h-5 w-5" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Summary */}
                <div className="space-y-6">
                    <Card className="border-none bg-green-900 text-white shadow-2xl rounded-3xl overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                        <CardHeader className="relative z-10 border-b border-white/10 pb-6">
                            <CardTitle className="text-xl flex items-center justify-between">
                                Order Summary
                                <Wallet className="h-5 w-5 opacity-50" />
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="relative z-10 p-6 space-y-6">
                            <div className="space-y-3">
                                <div className="flex justify-between text-green-100">
                                    <span>Subtotal ({cart.totalItems} items)</span>
                                    <span className="font-bold">₦{cart.totalPrice.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-green-100">
                                    <span>Delivery Fee</span>
                                    <span className="text-xs uppercase font-bold tracking-widest opacity-80">Calculated at next step</span>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-white/10 flex justify-between items-end">
                                <div>
                                    <p className="text-xs text-green-300 uppercase font-black tracking-widest mb-1">Total Amount</p>
                                    <p className="text-4xl font-extrabold">₦{cart.totalPrice.toLocaleString()}</p>
                                </div>
                            </div>

                            <Link href="/checkout" className="block pt-4">
                                <Button className="w-full h-14 bg-white text-green-900 hover:bg-neutral-100 font-bold text-lg rounded-2xl shadow-xl transition-all hover:scale-[1.02]">
                                    Checkout <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>

                    <div className="p-4 bg-gray-50 rounded-2xl space-y-3">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Accepted Payments</p>
                        <div className="flex gap-2">
                            {['💳 Card', '🏦 Bank', '📱 USSD'].map(m => (
                                <Badge key={m} variant="secondary" className="bg-white border-none shadow-sm h-7">{m}</Badge>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
