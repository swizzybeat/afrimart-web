'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { apiRequest } from '@/lib/api';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Store, ShoppingBag, ArrowLeft, Loader2, Truck } from "lucide-react";
import Link from 'next/link';
import Image from 'next/image';
import { toast } from 'sonner';

export default function VendorStorefrontPage() {
    const { id } = useParams();
    const router = useRouter();
    const [vendor, setVendor] = useState<any>(null);
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStorefront = async () => {
            try {
                const vendorRes = await apiRequest(`/vendors/${id}`);
                if (vendorRes.ok) {
                    setVendor(await vendorRes.json());
                }
                const productsRes = await apiRequest(`/products?vendor_id=${id}`);
                if (productsRes.ok) {
                    setProducts(await productsRes.json());
                }
            } catch (err) {
                toast.error("Failed to load storefront");
            } finally {
                setLoading(false);
            }
        };
        fetchStorefront();
    }, [id]);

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

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-green-600" />
        </div>
    );

    if (!vendor) return (
        <div className="container py-20 text-center space-y-4">
            <h2 className="text-2xl font-bold">Vendor Not Found</h2>
            <Button onClick={() => router.push('/map')}>Return to Map</Button>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50/50">
            <section className="bg-white border-b">
                <div className="container px-4 py-8 max-w-7xl">
                    <Button variant="ghost" className="mb-6 hover:bg-transparent -ml-2 text-muted-foreground" onClick={() => router.back()}>
                        <ArrowLeft className="h-4 w-4 mr-2" /> Back
                    </Button>
                    <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                        <div className="h-24 w-24 bg-green-100 rounded-3xl flex items-center justify-center shrink-0 border-4 border-green-50 shadow-inner">
                            <Store className="h-10 w-10 text-green-600" />
                        </div>
                        <div className="flex-1 space-y-2">
                            <div className="flex flex-wrap items-center gap-3">
                                <h1 className="text-3xl md:text-4xl font-black tracking-tight text-gray-900 uppercase italic">
                                    {vendor.storeName || vendor.fullName}
                                </h1>
                                <Badge className="bg-green-100 text-green-700 border-none font-bold">Verified Vendor</Badge>
                            </div>
                            <div className="flex flex-wrap gap-4 text-sm font-medium text-muted-foreground">
                                <div className="flex items-center gap-1">
                                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                    <span className="text-gray-900 font-bold">{vendor.averageRating?.toFixed(1) || '5.0'}</span>
                                    <span>({vendor.reviewCount || 0} reviews)</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <MapPin className="h-4 w-4 text-green-600" />
                                    <span>{vendor.businessAddress}</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-3 w-full md:w-auto">
                            <Button className="flex-1 md:flex-none rounded-full bg-green-600 hover:bg-green-700 font-bold px-8">
                                Contact Vendor
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
            <main className="container px-4 py-12 max-w-7xl">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-xl font-black uppercase tracking-widest text-gray-400">Available Inventory ({products.length})</h2>
                </div>
                {products.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100">
                        <ShoppingBag className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                        <h3 className="font-bold text-gray-900">No products listed yet</h3>
                        <p className="text-sm text-gray-500">Check back later for new arrivals.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {products.map((item: any) => (
                            <Card key={item.id} className="group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-2xl bg-white">
                                <div className="relative aspect-square bg-gray-100 overflow-hidden">
                                    <Image src={JSON.parse(item.images)?.[0] || 'https://via.placeholder.com/400'} alt={item.baseProduct.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <CardContent className="p-4 space-y-3">
                                    <div className="space-y-1">
                                        <p className="text-xs font-semibold text-green-600 uppercase tracking-wider">{item.baseProduct.brand}</p>
                                        <Link href={`/products/${item.id}`} className="block">
                                            <h3 className="font-bold text-gray-900 line-clamp-1 group-hover:text-green-600 transition-colors uppercase">{item.baseProduct.name}</h3>
                                        </Link>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex flex-col">
                                            <span className="text-xl font-bold text-gray-900">₦{item.price.toLocaleString()}</span>
                                            <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-medium">
                                                <Truck className="h-3 w-3" /> {item.estimatedDeliveryDays} days
                                            </div>
                                        </div>
                                        <Button size="icon" className="rounded-full bg-green-600 hover:bg-green-700 shadow-md hover:scale-105 transition-all" onClick={() => addToCart(item.id)}>
                                            <ShoppingBag className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
