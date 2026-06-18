'use client';

import { useState, useEffect } from 'react';
import { apiRequest } from '@/lib/api';
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit3, Trash2, Package, Search, ExternalLink } from 'lucide-react';
import { Input } from '@/components/ui/input';
import Image from 'next/image';
import { toast } from 'sonner';

export default function VendorProductsPage() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchMyProducts = async () => {
        try {
            const res = await apiRequest('/vendors/me/products');
            if (res.ok) setProducts(await res.json());
        } catch (err) {
            toast.error("Failed to load inventory");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMyProducts();
    }, []);

    if (loading) return <div className="p-20 text-center">Opening your warehouse...</div>;

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Inventory Management</h1>
                    <p className="text-muted-foreground">Manage your product listings and stock levels.</p>
                </div>
                <Button className="bg-green-600 hover:bg-green-700 h-11 px-6 rounded-xl font-bold">
                    <Plus className="mr-2 h-5 w-5" /> Add New Product
                </Button>
            </div>

            <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
                <CardHeader className="p-6 border-b flex flex-row items-center justify-between">
                    <CardTitle className="text-xl font-bold">Product List ({products.length})</CardTitle>
                    <div className="relative w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Filter products..." className="pl-10 h-10 rounded-full bg-gray-50 border-none" />
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader className="bg-gray-50/50">
                            <TableRow>
                                <TableHead className="w-[80px] px-6">Image</TableHead>
                                <TableHead className="px-6">Product Details</TableHead>
                                <TableHead className="px-6">Price</TableHead>
                                <TableHead className="px-6">Stock</TableHead>
                                <TableHead className="px-6 text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {products.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="py-20 text-center text-muted-foreground">
                                        No products listed yet. Start by adding your first item!
                                    </TableCell>
                                </TableRow>
                            ) : (
                                products.map((product) => (
                                    <TableRow key={product.id} className="hover:bg-gray-50/50 transition-colors">
                                        <TableCell className="px-6">
                                            <div className="h-12 w-12 bg-gray-100 rounded-lg overflow-hidden border relative">
                                                <Image
                                                    src={JSON.parse(product.images)?.[0]}
                                                    alt={product.baseProduct.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                        </TableCell>
                                        <TableCell className="px-6">
                                            <div>
                                                <p className="font-bold text-gray-900 uppercase">{product.baseProduct.name}</p>
                                                <p className="text-xs text-muted-foreground">{product.baseProduct.brand} • {product.baseProduct.category?.name || 'Uncategorized'}</p>
                                            </div>
                                        </TableCell>
                                        <TableCell className="px-6">
                                            <span className="font-bold">₦{product.price.toLocaleString()}</span>
                                        </TableCell>
                                        <TableCell className="px-6">
                                            <Badge variant={product.stock < 5 ? 'destructive' : 'secondary'} className="font-black h-6">
                                                {product.stock} Units
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="px-6 text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button size="icon" variant="ghost" className="h-9 w-9 text-blue-600 hover:bg-blue-50">
                                                    <Edit3 className="h-4 w-4" />
                                                </Button>
                                                <Button size="icon" variant="ghost" className="h-9 w-9 text-red-600 hover:bg-red-50">
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                                <Button size="icon" variant="ghost" className="h-9 w-9">
                                                    <ExternalLink className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
