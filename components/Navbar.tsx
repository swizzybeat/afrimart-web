'use client';

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { ShoppingCart, MapPin, User, Menu, MessageSquare, LogOut, X } from "lucide-react";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";

export default function Navbar() {
    const router = useRouter();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userRole, setUserRole] = useState<string | null>(null);

    const checkAuth = () => {
        const token = localStorage.getItem('token');
        const userStr = localStorage.getItem('user');
        setIsLoggedIn(!!token);
        if (userStr) {
            try {
                const user = JSON.parse(userStr);
                setUserRole(user.role);
            } catch (e) {
                console.error(e);
            }
        } else {
            setUserRole(null);
        }
    };

    useEffect(() => {
        checkAuth();

        // Listen for custom auth events to update state instantly
        const handleAuthChange = () => checkAuth();
        window.addEventListener('auth-change', handleAuthChange);

        return () => window.removeEventListener('auth-change', handleAuthChange);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        // Clear cookies
        document.cookie = "role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC";
        document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC";
        window.dispatchEvent(new Event('auth-change')); // Notify self
        router.push('/auth/login');
    };

    const navLinks = [
        { href: '/map', label: 'Near Me', icon: MapPin },
        { href: '/categories', label: 'Categories' },
        { href: '/sell', label: 'Become a Seller', buyerOnly: true },
        { href: '/messages', label: 'Messages', icon: MessageSquare, authOnly: true },
    ];

    const accountLink = userRole === 'VENDOR' ? '/vendor/dashboard' :
        userRole === 'COURIER' ? '/courier/deliveries' :
            userRole === 'ADMIN' ? '/admin/dashboard' :
                '/dashboard';

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-gray-950/95 dark:backdrop-blur dark:supports-[backdrop-filter]:bg-gray-950/60">
            <div className="container flex h-16 items-center justify-between px-4">
                <Link href="/" className="mr-6 flex items-center space-x-2">
                    <div className="h-8 w-8 bg-green-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-lg">A</span>
                    </div>
                    <span className="hidden font-bold sm:inline-block text-xl tracking-tight text-gray-900 dark:text-white">
                        Afrimart
                    </span>
                </Link>

                <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                    {navLinks.map((link) => {
                        if (link.buyerOnly && userRole && userRole !== 'BUYER') return null;
                        if (link.authOnly && !isLoggedIn) return null;
                        return (
                            <Link key={link.href} href={link.href} className="transition-colors hover:text-green-600 flex items-center gap-2">
                                {link.icon && <link.icon className="h-4 w-4" />} {link.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="flex items-center gap-4">
                    <Link href="/cart">
                        <Button variant="ghost" size="icon" className="relative group" aria-label="View Cart">
                            <ShoppingCart className="h-5 w-5 transition-transform group-hover:scale-110" />
                            <span className="sr-only">Cart</span>
                        </Button>
                    </Link>

                    {isLoggedIn ? (
                        <div className="flex items-center gap-2">
                            <div className="hidden lg:flex flex-col items-end mr-2">
                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Authorized as</span>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase ${userRole === 'VENDOR' ? 'bg-green-100 text-green-700' :
                                    userRole === 'COURIER' ? 'bg-purple-100 text-purple-700' :
                                        userRole === 'ADMIN' ? 'bg-red-100 text-red-700' :
                                            'bg-blue-100 text-blue-700'
                                    }`}>
                                    {userRole}
                                </span>
                            </div>

                            <Link href={accountLink}>
                                <Button variant="ghost" size="icon" className="group rounded-xl border border-transparent hover:border-gray-100" aria-label="User Account">
                                    <User className="h-5 w-5 transition-transform group-hover:scale-110" />
                                    <span className="sr-only">Account</span>
                                </Button>
                            </Link>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleLogout}
                                className="text-red-600 hover:text-red-700 hover:bg-neutral-100 hidden sm:flex font-semibold"
                                aria-label="Logout"
                            >
                                <LogOut className="h-4 w-4 mr-2" /> Logout
                            </Button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Link href="/auth/login">
                                <Button variant="ghost" size="sm" className="hidden sm:flex font-semibold">
                                    Sign In
                                </Button>
                            </Link>
                            <Link href="/auth/register">
                                <Button size="sm" className="bg-green-600 hover:bg-green-700 hidden sm:flex shadow-md">
                                    Join
                                </Button>
                            </Link>
                        </div>
                    )}

                    {/* Mobile Menu */}
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open Menu">
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                            <SheetHeader>
                                <SheetTitle className="text-left text-2xl font-black">Afrimart</SheetTitle>
                            </SheetHeader>
                            <div className="flex flex-col gap-4 mt-8">
                                {navLinks.map((link) => {
                                    if (link.buyerOnly && userRole && userRole !== 'BUYER') return null;
                                    if (link.authOnly && !isLoggedIn) return null;
                                    return (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            className="text-lg font-semibold hover:text-green-600 transition-colors flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50"
                                        >
                                            {link.icon && <link.icon className="h-5 w-5" />} {link.label}
                                        </Link>
                                    );
                                })}
                                <hr className="my-2" />
                                {isLoggedIn ? (
                                    <>
                                        <Link
                                            href={accountLink}
                                            className="text-lg font-semibold hover:text-green-600 transition-colors flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50"
                                        >
                                            <User className="h-5 w-5" /> My Account
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="text-lg font-semibold text-red-600 hover:text-red-700 transition-colors flex items-center gap-3 p-2 rounded-lg hover:bg-red-50"
                                        >
                                            <LogOut className="h-5 w-5" /> Logout
                                        </button>
                                    </>
                                ) : (
                                    <div className="grid grid-cols-2 gap-4 mt-4">
                                        <Link href="/auth/login" className="w-full">
                                            <Button variant="outline" className="w-full font-bold">Sign In</Button>
                                        </Link>
                                        <Link href="/auth/register" className="w-full">
                                            <Button className="w-full bg-green-600 font-bold">Join</Button>
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
