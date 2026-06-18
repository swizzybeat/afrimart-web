'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { apiRequest } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Check, X, Star, ShoppingCart, Truck, Store } from "lucide-react";
import Image from 'next/image';
import { toast } from 'sonner';

function CompareContent() {
    const searchParams = useSearchParams();
    const ids = searchParams.get('ids')?.split(',') || [];
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            if (ids.length === 0) {
                setLoading(false);
                return;
            }
            try {
                const results = await Promise.all(
                    ids.map(id => apiRequest(`/products/${id}`).then(res => res.json()))
                );
                setProducts(results);
            } catch (err) {
                toast.error("Failed to load comparison data");
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const addToCart = async (id: number) => {
        const res = await apiRequest('/cart', {
            method: 'POST',
            body: JSON.stringify({ vendor_product_id: id, quantity: 1 })
        });
        if (res.ok) toast.success("Added to cart");
    };

    if (loading) return <div className="p-20 text-center">Comparing products...</div>;
    if (products.length === 0) return <div className="p-20 text-center text-muted-foreground">Select products to compare</div>;

    return (
        <div className="container py-12">
            <h1 className="text-4xl font-extrabold mb-8 tracking-tight">Compare Products</h1>

            <div className="overflow-x-auto rounded-2xl border bg-white shadow-xl">
                <Table className="min-w-[800px]">
                    <TableHeader className="bg-gray-50/50">
                        <TableRow>
                            <TableHead className="w-[200px] font-bold">Feature</TableHead>
                            {products.map(p => (
                                <TableHead key={p.id} className="min-w-[250px] p-6">
                                    <div className="flex flex-col gap-4">
                                        <div className="h-32 rounded-xl bg-gray-100 overflow-hidden relative">
                                            <Image
                                                src={JSON.parse(p.images)?.[0]}
                                                alt={p.baseProduct.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-green-600 uppercase mb-1">{p.baseProduct.brand}</p>
                                            <h3 className="font-bold text-lg line-clamp-1">{p.baseProduct.name}</h3>
                                            <p className="text-2xl font-black mt-2">₦{p.price.toLocaleString()}</p>
                                        </div>
                                        <Button className="bg-green-600 hover:bg-green-700 font-bold h-10 w-full rounded-full" onClick={() => addToCart(p.id)}>
                                            Add to Cart
                                        </Button>
                                    </div>
                                </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow>
                            <TableCell className="font-bold">Vendor</TableCell>
                            {products.map(p => (
                                <TableCell key={p.id} className="font-medium flex items-center gap-2">
                                    <Store className="h-4 w-4 text-muted-foreground" /> {p.vendor?.fullName || 'Certified Vendor'}
                                </TableCell>
                            ))}
                        </TableRow>
                        <TableRow>
                            <TableCell className="font-bold">Delivery Speed</TableCell>
                            {products.map(p => (
                                <TableCell key={p.id}>
                                    <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-none font-bold">
                                        <Truck className="h-3 w-3 mr-1" /> {p.estimatedDeliveryDays} days
                                    </Badge>
                                </TableCell>
                            ))}
                        </TableRow>
                        <TableRow>
                            <TableCell className="font-bold">Stock Status</TableCell>
                            {products.map(p => (
                                <TableCell key={p.id}>
                                    {p.stock > 0 ? (
                                        <span className="text-green-600 font-bold text-sm">In Stock ({p.stock})</span>
                                    ) : (
                                        <span className="text-red-500 font-bold text-sm">Out of Stock</span>
                                    )}
                                </TableCell>
                            ))}
                        </TableRow>
                        <TableRow>
                            <TableCell className="font-bold">Rating</TableCell>
                            {products.map(p => (
                                <TableCell key={p.id} className="font-bold">
                                    <div className="flex items-center text-yellow-500">
                                        <Star className="h-4 w-4 fill-current" />
                                        <span className="ml-1 text-gray-900">{p.rating || '4.2'}</span>
                                    </div>
                                </TableCell>
                            ))}
                        </TableRow>
                        {/* Dynamic Base Attributes */}
                        {Object.keys(JSON.parse(products[0].baseProduct.attributes || '{}')).map(attr => (
                            <TableRow key={attr}>
                                <TableCell className="font-bold capitalize">{attr}</TableCell>
                                {products.map(p => {
                                    const val = JSON.parse(p.baseProduct.attributes || '{}')[attr];
                                    return <TableCell key={p.id} className="text-muted-foreground">{val || '-'}</TableCell>;
                                })}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}

export default function ComparePage() {
    return (
        <Suspense fallback={<div className="p-20 text-center">Loading comparison...</div>}>
            <CompareContent />
        </Suspense>
    );
}
