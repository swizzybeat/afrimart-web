'use client';

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { ShoppingCart, MapPin, User, Menu, MessageSquare, LogOut, X } from "lucide-react";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";

export default function Navbar() {
    const router = useRouter();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userRole, setUserRole] = useState<string | null>(null);
    const [isOpen, setIsOpen] = useState(false);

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
        checkAuth();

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

                    {/* Mobile Menu */}
                    <Sheet open={isOpen} onOpenChange={setIsOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open Menu">
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                            <SheetHeader className="text-left">
                                <SheetTitle className="flex items-center gap-2">
                                    <div className="h-8 w-8 bg-green-600 rounded-lg flex items-center justify-center">
                                        <span className="text-white font-bold text-lg">A</span>
                                    </div>
                                    Afrimart
                                </SheetTitle>
                            </SheetHeader>
                            <div className="flex flex-col gap-4 py-8">
                                <Link
                                    href="/map"
                                    className="text-lg font-semibold flex items-center gap-2 hover:text-green-600"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <MapPin className="h-5 w-5" /> Near Me
                                </Link>
                                <Link
                                    href="/categories"
                                    className="text-lg font-semibold hover:text-green-600"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Categories
                                </Link>
                                {(!userRole || userRole === 'BUYER') && (
                                    <Link
                                        href="/sell"
                                        className="text-lg font-semibold hover:text-green-600"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        Become a Seller
                                    </Link>
                                )}
                                {isLoggedIn && (
                                    <Link
                                        href="/messages"
                                        className="text-lg font-semibold flex items-center gap-2 hover:text-green-600"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        <MessageSquare className="h-5 w-5" /> Messages
                                    </Link>
                                )}
                                <hr className="my-2" />
                                {isLoggedIn ? (
                                    <>
                                        <Link
                                            href={
                                                userRole === 'VENDOR' ? '/vendor/dashboard' :
                                                    userRole === 'COURIER' ? '/courier/deliveries' :
                                                        userRole === 'ADMIN' ? '/admin/dashboard' :
                                                            '/dashboard'
                                            }
                                            className="text-lg font-semibold flex items-center gap-2 hover:text-green-600"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            <User className="h-5 w-5" /> Account Dashboard
                                        </Link>
                                        <Button
                                            variant="ghost"
                                            className="justify-start px-0 text-lg font-semibold text-red-600 hover:text-red-700 hover:bg-transparent"
                                            onClick={() => {
                                                handleLogout();
                                                setIsOpen(false);
                                            }}
                                        >
                                            <LogOut className="h-5 w-5 mr-2" /> Logout
                                        </Button>
                                    </>
                                ) : (
                                    <div className="flex flex-col gap-2 pt-2">
                                        <Link href="/auth/login" onClick={() => setIsOpen(false)}>
                                            <Button variant="outline" className="w-full font-bold h-12 rounded-xl">Sign In</Button>
                                        </Link>
                                        <Link href="/auth/register" onClick={() => setIsOpen(false)}>
                                            <Button className="w-full bg-green-600 hover:bg-green-700 font-bold h-12 rounded-xl">Join Afrimart</Button>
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
