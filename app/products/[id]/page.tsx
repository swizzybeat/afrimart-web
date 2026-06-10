'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { apiRequest } from '@/lib/api';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Star, Truck, ShieldCheck, MapPin, ShoppingCart, ArrowLeft, Info, Store } from "lucide-react";
import Image from 'next/image';
import { toast } from 'sonner';

export default function ProductDetailsPage() {
    const { id } = useParams();
    const router = useRouter();
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await apiRequest(`/products/${id}`);
                if (res.ok) {
                    const data = await res.json();
                    setProduct(data);
                }
            } catch (err) {
                toast.error("Failed to load product");
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleAddToCart = async () => {
        try {
            const res = await apiRequest('/cart', {
                method: 'POST',
                body: JSON.stringify({ vendor_product_id: parseInt(id as string), quantity })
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

    if (loading) return <div className="container py-20 text-center">Loading details...</div>;
    if (!product) return <div className="container py-20 text-center">Product not found</div>;

    const images = JSON.parse(product.images || '[]');
    const attributes = JSON.parse(product.baseProduct.attributes || '{}');

    return (
        <div className="container px-4 py-8 max-w-7xl">
            <Button
                variant="ghost"
                className="mb-6 hover:bg-transparent -ml-2 text-muted-foreground"
                onClick={() => router.back()}
            >
                <ArrowLeft className="h-4 w-4 mr-2" /> Back
            </Button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Visuals */}
                <div className="space-y-4">
                    <div className="aspect-square bg-gray-50 rounded-3xl overflow-hidden border border-gray-100 relative">
                        <Image
                            src={images[0] || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc'}
                            alt={product.baseProduct.name}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                            priority
                        />
                    </div>
                </div>

                {/* Info */}
                <div className="space-y-8">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none px-3">
                                In Stock: {product.stock}
                            </Badge>
                            <Badge variant="outline" className="border-gray-200">
                                {product.baseProduct.brand}
                            </Badge>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 uppercase">
                            {product.baseProduct.name}
                        </h1>
                        <div className="flex items-center gap-4 text-sm font-medium">
                            <div className="flex items-center text-yellow-500">
                                <Star className="h-4 w-4 fill-current" />
                                <span className="ml-1 text-gray-900">{product.rating || '4.5'}</span>
                            </div>
                            <span className="text-muted-foreground">|</span>
                            <span className="text-green-600">Local Pickup Ready</span>
                        </div>
                    </div>

                    <p className="text-3xl font-bold text-gray-900">
                        ₦{product.price.toLocaleString()}
                    </p>

                    <div className="space-y-4 pt-4 border-t">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center border rounded-full px-4 h-12 bg-gray-50">
                                <button className="px-2" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                                <span className="px-4 font-bold w-12 text-center">{quantity}</span>
                                <button className="px-2" onClick={() => setQuantity(quantity + 1)}>+</button>
                            </div>
                            <Button
                                className="flex-1 h-12 rounded-full bg-green-600 hover:bg-green-700 font-bold"
                                onClick={handleAddToCart}
                            >
                                <ShoppingCart className="h-4 w-4 mr-2" /> Add to Cart
                            </Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card className="border-none bg-gray-50 shadow-sm">
                            <CardContent className="p-4 flex items-start gap-3">
                                <Truck className="h-5 w-5 text-green-600" />
                                <div>
                                    <p className="text-sm font-bold">Local Delivery</p>
                                    <p className="text-xs text-muted-foreground">Estimated {product.estimatedDeliveryDays} days</p>
                                </div>
                            </CardContent>
                        </Card>
                        <Card className="border-none bg-gray-50 shadow-sm">
                            <CardContent className="p-4 flex items-start gap-3">
                                <ShieldCheck className="h-5 w-5 text-green-600" />
                                <div>
                                    <p className="text-sm font-bold">Escrow Protected</p>
                                    <p className="text-xs text-muted-foreground">Secure payment release</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <Tabs defaultValue="description" className="w-full">
                        <TabsList className="w-full justify-start bg-transparent border-b rounded-none h-auto p-0 gap-8">
                            <TabsTrigger value="description" className="rounded-none border-b-2 border-transparent data-[state=active]:border-green-600 data-[state=active]:bg-transparent pb-4 px-0 font-bold">Description</TabsTrigger>
                            <TabsTrigger value="specs" className="rounded-none border-b-2 border-transparent data-[state=active]:border-green-600 data-[state=active]:bg-transparent pb-4 px-0 font-bold">Specifications</TabsTrigger>
                            <TabsTrigger value="vendor" className="rounded-none border-b-2 border-transparent data-[state=active]:border-green-600 data-[state=active]:bg-transparent pb-4 px-0 font-bold">Vendor Info</TabsTrigger>
                        </TabsList>
                        <TabsContent value="description" className="pt-6">
                            <p className="text-muted-foreground leading-relaxed">{product.baseProduct.description}</p>
                        </TabsContent>
                        <TabsContent value="specs" className="pt-6">
                            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                                {Object.entries(attributes).map(([key, val]) => (
                                    <div key={key} className="flex flex-col p-3 bg-gray-50 rounded-lg">
                                        <dt className="text-muted-foreground capitalize">{key}</dt>
                                        <dd className="font-bold">{val as string}</dd>
                                    </div>
                                ))}
                            </dl>
                        </TabsContent>
                        <TabsContent value="vendor" className="pt-6">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                                    <Store className="h-6 w-6 text-green-600" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">{product.vendor?.fullName || 'Neighborhood Vendor'}</h3>
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                                            <MapPin className="h-3 w-3" /> Based in Lagos
                                        </p>
                                        <Button
                                            variant="link"
                                            size="sm"
                                            className="text-green-600 h-auto p-0 font-bold"
                                            onClick={() => router.push(`/map`)}
                                        >
                                            View on Map
                                        </Button>
                                    </div>
                                </div>
                            </div>
                            <p className="text-sm text-muted-foreground">Member since 2024. Reliable service guaranteed.</p>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </div>
    );
}
