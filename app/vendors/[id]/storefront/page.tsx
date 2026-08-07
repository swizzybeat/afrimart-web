'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { apiRequest } from '@/lib/api';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Store, MapPin, Star, ArrowLeft, ShoppingBasket } from "lucide-react";
import { toast } from 'sonner';
import Link from 'next/link';

interface PageProps {
    params: Promise<{ id: string }>;
}

export default function VendorStorefrontPage({ params }: PageProps) {
    const resolvedParams = use(params);
    const id = resolvedParams.id;
    const router = useRouter();
    const [vendor, setVendor] = useState<any>(null);
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStorefrontData = async () => {
            try {
                // Fetch vendor details
                const vendorRes = await apiRequest(`/vendors/${id}`);
                if (vendorRes.ok) {
                    const vendorData = await vendorRes.json();
                    setVendor(vendorData);
                }

                // Fetch products filtered by vendor ID
                const productsRes = await apiRequest(`/products?vendor_id=${id}`);
                if (productsRes.ok) {
                    const productsData = await productsRes.json();
                    setProducts(productsData);
                }
            } catch (err) {
                toast.error("Failed to load storefront data");
            } finally {
                setLoading(false);
            }
        };

        fetchStorefrontData();
    }, [id]);

    if (loading) return <div className="container py-20 text-center">Loading Storefront...</div>;
    if (!vendor) return <div className="container py-20 text-center">Storefront not found</div>;

    return (
        <div className="container px-4 py-8 max-w-7xl">
            <Button
                variant="ghost"
                className="mb-6 hover:bg-transparent -ml-2 text-muted-foreground"
                onClick={() => router.back()}
            >
                <ArrowLeft className="h-4 w-4 mr-2" /> Back
            </Button>

            {/* Storefront Header Card */}
            <Card className="border-none bg-gradient-to-r from-green-900 to-green-800 text-white rounded-3xl overflow-hidden shadow-xl mb-12 relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <CardContent className="p-8 md:p-12 relative z-10 flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
                    <div className="h-24 w-24 bg-white/10 rounded-full flex items-center justify-center border-2 border-white/20 shadow-inner">
                        <Store className="h-12 w-12 text-white" />
                    </div>
                    <div className="flex-1 space-y-4">
                        <div className="flex flex-col md:flex-row md:items-center gap-4">
                            <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight">{vendor.fullName || vendor.storeName || 'Vendor Storefront'}</h1>
                            <Badge className="bg-white/20 text-white hover:bg-white/30 border-none px-3 py-1 font-bold text-xs uppercase tracking-wider w-fit mx-auto md:mx-0">
                                Verified Seller
                            </Badge>
                        </div>
                        <p className="text-green-100 max-w-2xl text-base leading-relaxed">
                            {vendor.description || 'Welcome to my official storefront! Browse my selection of high-quality products, carefully curated and local delivery-ready.'}
                        </p>
                        <div className="flex flex-wrap justify-center md:justify-start gap-6 text-sm font-medium pt-2">
                            <div className="flex items-center text-yellow-400">
                                <Star className="h-4 w-4 fill-current mr-1" />
                                <span>4.8 Store Rating</span>
                            </div>
                            <span className="opacity-30">|</span>
                            <div className="flex items-center text-green-200">
                                <MapPin className="h-4 w-4 mr-1" />
                                <span>{vendor.address || 'Lagos, Nigeria'}</span>
                            </div>
                            <span className="opacity-30">|</span>
                            <div className="text-green-200">
                                <strong>{products.length}</strong> Products Listed
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Product Grid */}
            <div className="space-y-6">
                <div className="border-b pb-4 flex items-center justify-between">
                    <h2 className="text-2xl font-extrabold tracking-tight">Product Catalog</h2>
                    <p className="text-sm text-muted-foreground">{products.length} items available</p>
                </div>

                {products.length === 0 ? (
                    <div className="text-center py-20 bg-gray-50 rounded-3xl">
                        <ShoppingBasket className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                        <h3 className="font-bold text-lg">No products available yet</h3>
                        <p className="text-sm text-muted-foreground mt-1">This vendor hasn&apos;t listed any items for sale.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.map((product) => {
                            const images = JSON.parse(product.images || '[]');
                            return (
                                <Card key={product.id} className="border-none bg-white shadow-sm hover:shadow-lg transition-all rounded-2xl overflow-hidden group">
                                    <Link href={`/products/${product.id}`}>
                                        <div className="aspect-square bg-gray-50 overflow-hidden relative">
                                            <img
                                                src={images[0] || 'https://via.placeholder.com/300'}
                                                alt={product.baseProduct?.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            />
                                            {product.stock <= 0 && (
                                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                                    <span className="text-white font-bold uppercase tracking-wider text-xs">Out of Stock</span>
                                                </div>
                                            )}
                                        </div>
                                    </Link>
                                    <CardContent className="p-5 space-y-3">
                                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                                            <span className="font-medium">{product.baseProduct?.brand || 'Brand'}</span>
                                            <div className="flex items-center text-yellow-500 font-bold">
                                                <Star className="h-3 w-3 fill-current mr-0.5" />
                                                {product.rating || '4.5'}
                                            </div>
                                        </div>
                                        <Link href={`/products/${product.id}`} className="block">
                                            <h3 className="font-bold text-gray-900 group-hover:text-green-600 transition-colors line-clamp-1 uppercase">
                                                {product.baseProduct?.name}
                                            </h3>
                                        </Link>
                                        <div className="flex items-center justify-between pt-2">
                                            <p className="text-lg font-black text-gray-950">
                                                ₦{product.price.toLocaleString()}
                                            </p>
                                            <Link href={`/products/${product.id}`}>
                                                <Button size="sm" className="bg-green-600 hover:bg-green-700 font-semibold rounded-full h-8 px-4 text-xs">
                                                    View Details
                                                </Button>
                                            </Link>
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
