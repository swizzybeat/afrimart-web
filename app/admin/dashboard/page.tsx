'use client';

import { useState, useEffect } from 'react';
import { apiRequest } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from '@/components/ui/button';
import {
    Users, Briefcase, Truck, Activity, ShieldAlert,
    BarChart3, Settings, CheckCircle, XCircle
} from 'lucide-react';
import { toast } from 'sonner';

export default function AdminDashboardPage() {
    const [analytics, setAnalytics] = useState<any>(null);
    const [pendingVendors, setPendingVendors] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAdminData = async () => {
            try {
                const analyticsRes = await apiRequest('/admin/analytics');
                if (analyticsRes.ok) setAnalytics(await analyticsRes.json());

                const vendorRes = await apiRequest('/admin/vendors/pending');
                if (vendorRes.ok) setPendingVendors(await vendorRes.json());
            } catch (err) {
                toast.error("Admin verification failed");
            } finally {
                setLoading(false);
            }
        };
        fetchAdminData();
    }, []);

    const handleApproveVendor = async (userId: number, approved: boolean) => {
        const status = approved ? 'APPROVED' : 'REJECTED';
        try {
            const res = await apiRequest(`/admin/vendors/${userId}/approve`, {
                method: 'PUT',
                body: JSON.stringify({ status })
            });
            if (res.ok) {
                toast.success(`Vendor ${status.toLowerCase()}!`);
                setPendingVendors(prev => prev.filter(v => v.userId !== userId));
            }
        } catch (err) {
            toast.error("Action failed");
        }
    };

    if (loading) return <div className="p-20 text-center">Loading platform control center...</div>;

    return (
        <div className="container px-4 py-8 max-w-7xl space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight">Platform Console</h1>
                    <p className="text-muted-foreground font-medium">Monitoring Afrimart health and governance.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="rounded-xl font-bold h-11 border-gray-200">
                        <Activity className="mr-2 h-4 w-4" /> System Logs
                    </Button>
                    <Button className="rounded-xl font-bold h-11 bg-gray-900 hover:bg-black text-white px-6">
                        <Settings className="mr-2 h-4 w-4" /> Config
                    </Button>
                </div>
            </div>

            {/* Platform Analytics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Platform Revenue', value: `₦${analytics?.totalRevenue.toLocaleString() || '0'}`, icon: BarChart3, color: 'text-green-600', bg: 'bg-green-100' },
                    { label: 'Active Users', value: analytics?.activeUsers || '0', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
                    { label: 'Approved Vendors', value: analytics?.vendorCount || '0', icon: Briefcase, color: 'text-purple-600', bg: 'bg-purple-100' },
                    { label: 'Verified Couriers', value: analytics?.courierCount || '0', icon: Truck, color: 'text-orange-600', bg: 'bg-orange-100' },
                ].map((stat, i) => (
                    <Card key={i} className="border-none shadow-sm rounded-3xl overflow-hidden bg-white hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                                    <stat.icon className="h-6 w-6" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{stat.label}</p>
                                    <p className="text-2xl font-black text-gray-900">{stat.value}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Tabs defaultValue="approvals" className="space-y-8">
                <TabsList className="bg-transparent border-b rounded-none h-auto p-0 gap-8">
                    <TabsTrigger value="approvals" className="rounded-none border-b-2 border-transparent data-[state=active]:border-black data-[state=active]:bg-transparent pb-4 px-0 font-bold">Onboarding Queue</TabsTrigger>
                    <TabsTrigger value="moderation" className="rounded-none border-b-2 border-transparent data-[state=active]:border-black data-[state=active]:bg-transparent pb-4 px-0 font-bold">User Moderation</TabsTrigger>
                    <TabsTrigger value="catalog" className="rounded-none border-b-2 border-transparent data-[state=active]:border-black data-[state=active]:bg-transparent pb-4 px-0 font-bold">Product Catalog</TabsTrigger>
                    <TabsTrigger value="disputes" className="rounded-none border-b-2 border-transparent data-[state=active]:border-black data-[state=active]:bg-transparent pb-4 px-0 font-bold">Disputes</TabsTrigger>
                </TabsList>

                <TabsContent value="approvals" className="space-y-6">
                    <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
                        <CardHeader className="p-6 border-b">
                            <CardTitle className="text-xl font-bold flex items-center gap-2">
                                <ShieldAlert className="h-5 w-5 text-orange-500" /> Pending Applications
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <Table>
                                <TableHeader className="bg-gray-50/50">
                                    <TableRow>
                                        <TableHead className="px-6">User / Business</TableHead>
                                        <TableHead className="px-6">Type</TableHead>
                                        <TableHead className="px-6">Application Date</TableHead>
                                        <TableHead className="px-6 text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {pendingVendors.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={4} className="py-20 text-center text-muted-foreground">
                                                All clear! No pending applications.
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        pendingVendors.map((vendor) => (
                                            <TableRow key={vendor.id}>
                                                <TableCell className="px-6">
                                                    <div>
                                                        <p className="font-bold text-gray-900 uppercase">{vendor.businessName || 'Unnamed'}</p>
                                                        <p className="text-xs text-muted-foreground">User ID: #{vendor.userId}</p>
                                                    </div>
                                                </TableCell>
                                                <TableCell className="px-6">
                                                    <Badge className="bg-purple-100 text-purple-700 font-bold">VENDOR</Badge>
                                                </TableCell>
                                                <TableCell className="px-6 text-sm">Today</TableCell>
                                                <TableCell className="px-6 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Button size="sm" className="bg-green-600 hover:bg-green-700 font-bold rounded-lg px-4" onClick={() => handleApproveVendor(vendor.userId, true)}>
                                                            <CheckCircle className="h-4 w-4 mr-1" /> Approve
                                                        </Button>
                                                        <Button size="sm" variant="ghost" className="text-red-600 hover:bg-red-50 font-bold text-xs" onClick={() => handleApproveVendor(vendor.userId, false)}>
                                                            <XCircle className="h-4 w-4 mr-1" /> Reject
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
                </TabsContent>

                {/* Additional tabs like moderation, catalog, disputes can be expanded here */}
                <TabsContent value="moderation" className="space-y-6">
                    <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
                        <CardHeader className="p-6 border-b">
                            <CardTitle className="text-xl font-bold">User Ecosystem</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <Table>
                                <TableHeader className="bg-gray-50/50">
                                    <TableRow>
                                        <TableHead className="px-6">User</TableHead>
                                        <TableHead className="px-6">Role</TableHead>
                                        <TableHead className="px-6">Status</TableHead>
                                        <TableHead className="px-6 text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {/* This would be populated from a new /admin/users endpoint */}
                                    {[
                                        { id: 1, name: 'John Doe', role: 'BUYER', active: true },
                                        { id: 2, name: 'Sarah Tech', role: 'VENDOR', active: true },
                                        { id: 3, name: 'Flash Delivery', role: 'COURIER', active: false },
                                    ].map((user) => (
                                        <TableRow key={user.id}>
                                            <TableCell className="px-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-8 w-8 bg-gray-100 rounded-full" />
                                                    <p className="font-bold text-sm">{user.name}</p>
                                                </div>
                                            </TableCell>
                                            <TableCell className="px-6">
                                                <Badge variant="outline" className="font-bold border-gray-200">{user.role}</Badge>
                                            </TableCell>
                                            <TableCell className="px-6">
                                                {user.active ? (
                                                    <span className="flex items-center gap-1.5 text-xs font-bold text-green-600">
                                                        <div className="h-1.5 w-1.5 rounded-full bg-green-600" /> Active
                                                    </span>
                                                ) : (
                                                    <span className="flex items-center gap-1.5 text-xs font-bold text-red-600">
                                                        <div className="h-1.5 w-1.5 rounded-full bg-red-600" /> Suspended
                                                    </span>
                                                )}
                                            </TableCell>
                                            <TableCell className="px-6 text-right">
                                                <Button size="sm" variant="ghost" className={`font-bold text-xs ${user.active ? 'text-red-600' : 'text-green-600'}`}>
                                                    {user.active ? 'Disable Account' : 'Enable Account'}
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
