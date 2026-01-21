'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Truck, Map, DollarSign, Settings, Bell, ArrowLeft, User } from 'lucide-react';

export default function CourierLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    const navItems = [
        { label: 'Find Jobs', icon: Map, href: '/courier/jobs' },
        { label: 'My Deliveries', icon: Truck, href: '/courier/deliveries' },
        { label: 'Earnings', icon: DollarSign, href: '/courier/earnings' },
    ];

    return (
        <div className="flex min-h-screen bg-gray-50/50">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r hidden md:flex flex-col sticky top-16 h-[calc(100vh-4rem)]">
                <div className="p-6 border-b space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                            <Truck className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="font-bold text-gray-900 leading-tight">Courier Portal</p>
                            <p className="text-[10px] text-green-600 uppercase tracking-widest font-black flex items-center gap-1">
                                <span className="h-1.5 w-1.5 bg-green-500 rounded-full animate-pulse" /> Online
                            </p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    {navItems.map((item) => (
                        <Link key={item.href} href={item.href}>
                            <Button
                                variant={pathname === item.href ? 'secondary' : 'ghost'}
                                className={`w-full justify-start h-12 rounded-xl transition-all ${pathname === item.href ? 'bg-blue-50 text-blue-700 font-bold' : 'text-gray-500'}`}
                            >
                                <item.icon className={`mr-3 h-5 w-5 ${pathname === item.href ? 'text-blue-600' : ''}`} />
                                {item.label}
                            </Button>
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t space-y-2">
                    <Link href="/">
                        <Button variant="ghost" className="w-full justify-start text-xs text-muted-foreground hover:text-blue-600">
                            <ArrowLeft className="mr-2 h-3 w-3" /> Marketplace
                        </Button>
                    </Link>
                    <Link href="/dashboard/profile">
                        <Button variant="ghost" className="w-full justify-start text-xs text-muted-foreground">
                            <Settings className="mr-2 h-3 w-3" /> Profile Settings
                        </Button>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8">
                {children}
            </main>
        </div>
    );
}
