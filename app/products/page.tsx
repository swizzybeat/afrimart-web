'use client';

import { useState, useEffect, useCallback } from 'react';
import { apiRequest } from '@/lib/api';
import { VendorProduct } from '@/lib/types';
import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Star, Truck, ShoppingCart, MapPin } from "lucide-react";
import Link from 'next/link';
import { toast } from 'sonner';

export default function ProductListingPage() {
    const [products, setProducts] = useState<VendorProduct[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    const fetchProducts = useCallback(async (query = '') => {
        setLoading(true);
        try {
            const res = await apiRequest(`/products?q=${query}`);
            if (res.ok) {
                const data = await res.json();
                setProducts(data);
            }
        } catch (err) {
            console.error(err);
            toast.error("Failed to load products");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const addToCart = async (productId: number) => {
        try {
            const res = await apiRequest('/cart', {
                method: 'POST',
                body: JSON.stringify({ vendor_product_id: productId, quantity: 1 })
            });
            if (res.ok) {
                toast.success("Added to cart!");
            } else {
                toast.error("Failed to add to cart");
            }
        } catch (err) {
            toast.error("An error occurred");
        }
    };

    return (
        <div className="container px-4 py-8">
            {/* Header & Search */}
            <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Marketplace</h1>
                    <p className="text-muted-foreground mt-1">Discover quality products near you</p>
                </div>
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search products, brands..."
                        className="pl-10 h-11 rounded-full border-gray-200"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && fetchProducts(search)}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Filters Sidebar */}
                <aside className="hidden lg:block space-y-6">
                    <div>
                        <h3 className="font-semibold mb-4 flex items-center gap-2">
                            <Filter className="h-4 w-4" /> Filters
                        </h3>
                        {/* Add Categories/Price Filters here */}
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <p className="text-sm font-medium">Availability</p>
                                <label className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <input type="checkbox" className="rounded border-gray-300" />
                                    Same-day Delivery
                                </label>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <div className="lg:col-span-3">
                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[1, 2, 3, 4, 5, 6].map(i => (
                                <div key={i} className="h-64 bg-gray-100 animate-pulse rounded-xl" />
                            ))}
                        </div>
                    ) : products.length === 0 ? (
                        <div className="text-center py-20">
                            <p className="text-lg text-muted-foreground">No products found for "{search}"</p>
                            <Button variant="link" onClick={() => fetchProducts('')}>Clear search</Button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {products.map((item: VendorProduct) => (
                                <Card key={item.id} className="group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-2xl bg-white dark:bg-gray-800">
                                    <div className="relative aspect-square bg-gray-100 overflow-hidden">
                                        <Image
                                            src={JSON.parse(item.images)?.[0] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c'}
                                            alt={item.baseProduct.name}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <Badge className="absolute top-3 left-3 bg-white/90 text-black hover:bg-white border-none flex items-center gap-1">
                                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" /> {item.rating || 'N/A'}
                                        </Badge>
                                    </div>
                                    <CardContent className="p-4 space-y-3">
                                        <div className="space-y-1">
                                            <p className="text-xs font-semibold text-green-600 uppercase tracking-wider">{item.baseProduct.brand}</p>
                                            <Link href={`/products/${item.id}`} className="block">
                                                <h3 className="font-bold text-gray-900 dark:text-gray-100 line-clamp-1 group-hover:text-green-600 transition-colors uppercase">
                                                    {item.baseProduct.name}
                                                </h3>
                                            </Link>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex flex-col">
                                                <span className="text-xl font-bold text-gray-900 dark:text-gray-100">
                                                    ₦{item.price.toLocaleString()}
                                                </span>
                                                <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-medium">
                                                    <Truck className="h-3 w-3" /> {item.estimatedDeliveryDays} days
                                                </div>
                                            </div>
                                            <Button
                                                size="icon"
                                                className="rounded-full bg-green-600 hover:bg-green-700 shadow-md hover:scale-105 transition-all"
                                                onClick={() => addToCart(item.id)}
                                            >
                                                <ShoppingCart className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
