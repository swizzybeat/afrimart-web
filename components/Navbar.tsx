'use client';

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { ShoppingCart, MapPin, User, Menu, MessageSquare, LogOut, Home, Grid, Briefcase } from "lucide-react";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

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
        }
    };

    useEffect(() => {
        // Run check on mount
        checkAuth();
    }, []);

    useEffect(() => {
        // Listen for custom auth events to update state instantly
        const handleAuthChange = () => checkAuth();
        window.addEventListener('auth-change', handleAuthChange);

        return () => window.removeEventListener('auth-change', handleAuthChange);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.dispatchEvent(new Event('auth-change')); // Notify self
        router.push('/auth/login');
    };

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
                    <Link href="/map" className="transition-colors hover:text-green-600 flex items-center gap-2">
                        <MapPin className="h-4 w-4" /> Near Me
                    </Link>
                    <Link href="/categories" className="transition-colors hover:text-green-600">
                        Categories
                    </Link>
                    {(!userRole || userRole === 'BUYER') && (
                        <Link href="/sell" className="transition-colors hover:text-green-600">
                            Become a Seller
                        </Link>
                    )}
                    {isLoggedIn && (
                        <Link href="/messages" className="transition-colors hover:text-green-600 flex items-center gap-2">
                            <MessageSquare className="h-4 w-4" /> Messages
                        </Link>
                    )}
                </nav>

                <div className="flex items-center gap-4">
                    <Link href="/cart">
                        <Button variant="ghost" size="icon" className="relative group">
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

                            <Link href={
                                userRole === 'VENDOR' ? '/vendor/dashboard' :
                                    userRole === 'COURIER' ? '/courier/deliveries' :
                                        userRole === 'ADMIN' ? '/admin/dashboard' :
                                            '/dashboard'
                            }>
                                <Button variant="ghost" size="icon" className="group rounded-xl border border-transparent hover:border-gray-100">
                                    <User className="h-5 w-5 transition-transform group-hover:scale-110" />
                                    <span className="sr-only">Account</span>
                                </Button>
                            </Link>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleLogout}
                                className="text-red-600 hover:text-red-700 hover:bg-neutral-100 hidden sm:flex font-semibold"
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

                    {/* Mobile Menu Button */}
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open Menu">
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="w-[300px] p-0">
                            <SheetHeader className="p-6 border-b text-left">
                                <SheetTitle className="flex items-center gap-2">
                                    <div className="h-8 w-8 bg-green-600 rounded-lg flex items-center justify-center">
                                        <span className="text-white font-bold text-lg">A</span>
                                    </div>
                                    <span className="font-bold text-xl tracking-tight">Afrimart</span>
                                </SheetTitle>
                            </SheetHeader>
                            <div className="flex flex-col py-6">
                                <Link href="/" className="px-6 py-4 flex items-center gap-4 hover:bg-gray-50 transition-colors font-bold text-gray-900">
                                    <Home className="h-5 w-5 text-green-600" /> Home
                                </Link>
                                <Link href="/map" className="px-6 py-4 flex items-center gap-4 hover:bg-gray-50 transition-colors font-bold text-gray-900">
                                    <MapPin className="h-5 w-5 text-green-600" /> Near Me
                                </Link>
                                <Link href="/categories" className="px-6 py-4 flex items-center gap-4 hover:bg-gray-50 transition-colors font-bold text-gray-900">
                                    <Grid className="h-5 w-5 text-green-600" /> Categories
                                </Link>
                                {(!userRole || userRole === 'BUYER') && (
                                    <Link href="/sell" className="px-6 py-4 flex items-center gap-4 hover:bg-gray-50 transition-colors font-bold text-gray-900">
                                        <Briefcase className="h-5 w-5 text-green-600" /> Become a Seller
                                    </Link>
                                )}
                                {isLoggedIn && (
                                    <>
                                        <div className="my-2 border-t border-gray-100"></div>
                                        <Link href="/messages" className="px-6 py-4 flex items-center gap-4 hover:bg-gray-50 transition-colors font-bold text-gray-900">
                                            <MessageSquare className="h-5 w-5 text-green-600" /> Messages
                                        </Link>
                                        <Link href={
                                            userRole === 'VENDOR' ? '/vendor/dashboard' :
                                                userRole === 'COURIER' ? '/courier/deliveries' :
                                                    userRole === 'ADMIN' ? '/admin/dashboard' :
                                                        '/dashboard'
                                        } className="px-6 py-4 flex items-center gap-4 hover:bg-gray-50 transition-colors font-bold text-gray-900">
                                            <User className="h-5 w-5 text-green-600" /> My Account
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="px-6 py-4 flex items-center gap-4 hover:bg-gray-50 transition-colors font-bold text-red-600 text-left w-full"
                                        >
                                            <LogOut className="h-5 w-5" /> Logout
                                        </button>
                                    </>
                                )}
                                {!isLoggedIn && (
                                    <div className="px-6 mt-6 space-y-3">
                                        <Link href="/auth/login" className="block">
                                            <Button variant="outline" className="w-full rounded-xl h-12 font-bold border-2">Sign In</Button>
                                        </Link>
                                        <Link href="/auth/register" className="block">
                                            <Button className="w-full rounded-xl h-12 font-bold bg-green-600 hover:bg-green-700">Join Afrimart</Button>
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
