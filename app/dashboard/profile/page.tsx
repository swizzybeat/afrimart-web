'use client';

import { useState, useEffect } from 'react';
import { apiRequest, getCurrentUser } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Briefcase, Truck, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

export default function ProfilePage() {
    const [user, setUser] = useState<any>({
        fullName: '',
        email: '',
        phone: '',
        role: 'BUYER',
        businessName: '',
        businessCategory: '',
        latitude: '',
        longitude: ''
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await apiRequest('/users/profile');
                if (res.ok) {
                    const data = await res.json();
                    setUser({
                        ...data,
                        phone: data.phone || '',
                        businessName: data.businessName || '',
                        businessCategory: data.businessCategory || '',
                        latitude: data.latitude || '',
                        longitude: data.longitude || '',
                    });
                }
            } catch (err) {
                toast.error("Failed to load profile");
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        setSaving(true);
        try {
            const res = await apiRequest('/users/profile', {
                method: 'PUT',
                body: JSON.stringify(user)
            });

            if (res.ok) {
                toast.success('Profile updated successfully!');
            } else {
                toast.error('Failed to update profile.');
            }
        } catch (err) {
            toast.error('Error saving profile');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="p-20 text-center">Loading settings...</div>;

    const isBusiness = user.role === 'VENDOR' || user.role === 'COURIER';

    return (
        <div className="max-w-2xl mx-auto py-10 px-4">
            <div className="mb-8 flex items-center justify-between">
                <Link href="/" className="text-sm text-muted-foreground flex items-center hover:text-green-600 transition-colors">
                    <ArrowLeft className="h-4 w-4 mr-1" /> Marketplace
                </Link>
                <h1 className="text-3xl font-extrabold tracking-tight">Account Settings</h1>
            </div>

            <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
                <CardHeader className="bg-gray-50/50 p-6 border-b">
                    <CardTitle className="flex items-center gap-2 text-xl font-bold">
                        <User className="h-5 w-5 text-green-600" />
                        Identity Details
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="fullName" className="font-bold">Full Name</Label>
                                <Input
                                    id="fullName"
                                    className="h-11 rounded-xl"
                                    value={user.fullName}
                                    onChange={(e) => setUser({ ...user, fullName: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phone" className="font-bold">Phone Number</Label>
                                <Input
                                    id="phone"
                                    className="h-11 rounded-xl"
                                    value={user.phone}
                                    onChange={(e) => setUser({ ...user, phone: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email" className="font-bold">Primary Email</Label>
                            <Input
                                id="email"
                                type="email"
                                value={user.email}
                                disabled
                                className="h-11 rounded-xl bg-gray-50 cursor-not-allowed border-none text-gray-500"
                            />
                            <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest px-1">Email is permanent</p>
                        </div>

                        {isBusiness && (
                            <div className="pt-6 border-t mt-6">
                                <h3 className="font-black text-xs uppercase tracking-[0.2em] text-green-600 mb-6 flex items-center gap-2">
                                        {user.role === 'COURIER' ? <Truck className="h-4 w-4" /> : <Briefcase className="h-4 w-4" />}
                                        {user.role === 'VENDOR' ? 'Store Configuration' : 'Fleet Information'}
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                    <div className="space-y-2">
                                        <Label className="font-bold">{user.role === 'COURIER' ? 'Vehicle Model' : 'Business Entity Name'}</Label>
                                        <Input
                                            className="h-11 rounded-xl"
                                            value={user.businessName}
                                            onChange={(e) => setUser({ ...user, businessName: e.target.value })}
                                            placeholder={user.role === 'COURIER' ? 'Honda CB 125' : 'Afrimart Store #1'}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="font-bold">{user.role === 'COURIER' ? 'License / Plate' : 'Primary Category'}</Label>
                                        <Input
                                            className="h-11 rounded-xl"
                                            value={user.businessCategory}
                                            onChange={(e) => setUser({ ...user, businessCategory: e.target.value })}
                                            placeholder={user.role === 'COURIER' ? 'ABC-123-XY' : 'Grocery'}
                                        />
                                    </div>
                                </div>
                                <div className="bg-gray-50 p-6 rounded-2xl border-none">
                                    <p className="text-xs font-bold mb-4 uppercase text-gray-400">Geolocation (Map Coordinates)</p>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label className="text-xs">Latitude</Label>
                                            <Input
                                                className="h-10 rounded-lg"
                                                value={user.latitude}
                                                onChange={(e) => setUser({ ...user, latitude: e.target.value })}
                                                type="number"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="text-xs">Longitude</Label>
                                            <Input
                                                className="h-10 rounded-lg"
                                                value={user.longitude}
                                                onChange={(e) => setUser({ ...user, longitude: e.target.value })}
                                                type="number"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <Button type="submit" className="w-full h-12 rounded-xl bg-green-600 hover:bg-green-700 font-bold text-lg shadow-lg shadow-green-600/20" disabled={saving}>
                            {saving ? 'Synchronizing...' : 'Update Settings'}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
