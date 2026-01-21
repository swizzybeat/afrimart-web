'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { MapPin, Upload, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

export default function CreateProductPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        category: 'Fresh Food',
        image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2574&auto=format&fit=crop', // Default placeholder
        latitude: 6.6018, // Default Ikeja
        longitude: 3.3515,
    });

    const handleChange = (e: any) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        setLoading(true);

        try {
            const token = localStorage.getItem('token');
            if (!token) throw new Error('Not authenticated');

            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

            const res = await fetch(`${API_URL}/products`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    ...formData,
                    price: parseFloat(formData.price),
                    latitude: parseFloat(formData.latitude.toString()),
                    longitude: parseFloat(formData.longitude.toString()),
                })
            });

            if (!res.ok) throw new Error('Failed to create product');

            toast.success('Product created successfully!');
            router.push('/dashboard/seller/products');
        } catch (err: any) {
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto py-8">
            <Link href="/dashboard/seller/products" className="text-sm text-gray-500 hover:text-gray-900 flex items-center mb-6">
                <ArrowLeft className="h-4 w-4 mr-1" /> Back to Products
            </Link>

            <Card>
                <CardHeader>
                    <CardTitle>Add New Product</CardTitle>
                    <CardDescription>List a new item for sale on the marketplace.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="title">Product Title</Label>
                            <Input id="title" name="title" required placeholder="e.g., Fresh Tomatoes (Basket)" value={formData.title} onChange={handleChange} />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="price">Price (₦)</Label>
                                <Input id="price" name="price" type="number" required placeholder="5000" value={formData.price} onChange={handleChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="category">Category</Label>
                                <select
                                    id="category"
                                    name="category"
                                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                    value={formData.category}
                                    onChange={handleChange}
                                >
                                    <option>Fresh Food</option>
                                    <option>Electronics</option>
                                    <option>Fashion</option>
                                    <option>Home & Office</option>
                                    <option>Health</option>
                                    <option>Services</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <textarea
                                id="description"
                                name="description"
                                className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                required
                                placeholder="Describe your product..."
                                value={formData.description}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="image">Image URL</Label>
                            <div className="flex gap-2">
                                <Input id="image" name="image" required placeholder="https://..." value={formData.image} onChange={handleChange} />
                                <Button type="button" variant="outline" size="icon">
                                    <Upload className="h-4 w-4" />
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground">For MVP, paste a direct image link. Upload coming soon.</p>
                        </div>

                        <div className="border-t pt-4">
                            <h3 className="text-sm font-medium mb-4 flex items-center">
                                <MapPin className="h-4 w-4 mr-2" />
                                Location (For Map Discovery)
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="latitude">Latitude</Label>
                                    <Input id="latitude" name="latitude" type="number" step="any" required value={formData.latitude} onChange={handleChange} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="longitude">Longitude</Label>
                                    <Input id="longitude" name="longitude" type="number" step="any" required value={formData.longitude} onChange={handleChange} />
                                </div>
                            </div>
                            <p className="text-xs text-muted-foreground mt-2">Defaults to Ikeja, Lagos. You can find coordinates on Google Maps.</p>
                        </div>

                        <Button type="submit" className="w-full bg-green-600 hover:bg-green-700" disabled={loading}>
                            {loading ? 'Creating...' : 'Create Product'}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
