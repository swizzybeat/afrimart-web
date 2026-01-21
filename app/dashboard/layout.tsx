'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const [role, setRole] = useState<string | null>(null);

    useEffect(() => {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            try {
                const user = JSON.parse(userStr);
                setRole(user.role);
            } catch (e) {
                console.error('Failed to parse user role', e);
            }
        }
    }, []);

    const isVendor = role === 'VENDOR';
    const isCourier = role === 'COURIER';

    return (
        <div className="flex min-h-screen bg-gray-50/50">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r hidden md:flex flex-col sticky top-16 h-[calc(100vh-4rem)]">
                <div className="p-6 border-b">
                    <h1 className="text-xl font-extrabold text-gray-900 tracking-tight">
                        {isVendor ? 'Vendor Hub' : isCourier ? 'Courier Run' : 'Settings'}
                    </h1>
                </div>
                <nav className="p-4 space-y-2">
                    {isVendor && (
                        <Link href="/vendor/dashboard">
                            <Button variant="ghost" className="w-full justify-start font-bold">Manage Store</Button>
                        </Link>
                    )}
                    {isCourier && (
                        <Link href="/courier/deliveries">
                            <Button variant="ghost" className="w-full justify-start font-bold">My Runs</Button>
                        </Link>
                    )}
                    {/* Common Links for All Roles */}
                    <div className="pt-4 mt-4 border-t">
                        <Link href="/dashboard/profile">
                            <Button variant="ghost" className={`w-full justify-start ${pathname === '/dashboard/profile' ? 'bg-green-50 text-green-700' : ''}`}>Account Profile</Button>
                        </Link>
                        <Link href="/orders">
                            <Button variant="ghost" className={`w-full justify-start ${pathname === '/orders' ? 'bg-green-50 text-green-700' : ''}`}>Purchase History</Button>
                        </Link>
                        <Link href="/messages">
                            <Button variant="ghost" className="w-full justify-start">Messaging</Button>
                        </Link>
                    </div>
                    {/* Common Links for All Roles */}
                    <div className="pt-4 mt-4 border-t">
                        <Link href="/messages">
                            <Button variant="ghost" className="w-full justify-start">Messages</Button>
                        </Link>
                        <Link href="/dashboard/profile">
                            <Button variant="ghost" className="w-full justify-start">Profile settings</Button>
                        </Link>
                    </div>

                    <div className="pt-4 mt-4 border-t">
                        <Link href="/map">
                            <Button variant="outline" className="w-full">Back to Marketplace</Button>
                        </Link>
                    </div>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8">
                {children}
            </main>
        </div>
    );
}
