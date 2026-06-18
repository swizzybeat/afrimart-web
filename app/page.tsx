'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowRight, MapPin, ShoppingBag, Truck, ShieldCheck, Zap, Search } from "lucide-react";
import dynamic from "next/dynamic";

const MapComponent = dynamic(() => import("@/components/Map"), {
  ssr: false,
  loading: () => <div className="h-[500px] w-full bg-gray-50 flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-gray-200">
    <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin mb-4"></div>
    <p className="text-gray-500 font-bold text-xs uppercase tracking-widest">Initializing Hyperlocal Map...</p>
  </div>
});

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] font-sans">
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 lg:py-40 bg-gradient-to-br from-green-50 via-white to-green-50/30 dark:from-green-950 dark:via-gray-900 dark:to-gray-900 relative overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-300/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="container px-4 md:px-6 relative z-10">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-8 text-center lg:text-left">
              <div className="space-y-4">
                <Badge variant="outline" className="w-fit mx-auto lg:mx-0 border-green-200 bg-green-50 text-green-700 hover:bg-green-100 hover:text-green-800 transition-colors px-3 py-1 text-sm font-medium tracking-wide rounded-full">
                  🌍 Africa's Premier Hyperlocal Marketplace
                </Badge>
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl text-gray-900 dark:text-white leading-[1.1]">
                  Commerce <br className="hidden lg:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">
                    Reimagined.
                  </span>
                </h1>
                <p className="mx-auto lg:mx-0 max-w-[600px] text-gray-600 md:text-xl dark:text-gray-300 leading-relaxed">
                  Discover vendors in your neighborhood. Buy securely with escrow. Get it delivered in minutes, not days.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 w-full justify-center lg:justify-start">
                <Link href="/map">
                  <Button size="lg" className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-semibold px-8 h-14 rounded-full shadow-lg hover:shadow-green-500/25 transition-all text-base" aria-label="Explore the hyperlocal map">
                    <MapPin className="mr-2 h-5 w-5" /> Explore Map
                  </Button>
                </Link>
                <Link href="/sell">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto h-14 rounded-full border-2 border-gray-200 hover:border-gray-900 hover:bg-transparent text-gray-900 dark:border-gray-700 dark:hover:border-white dark:text-gray-200 font-semibold text-base transition-all" aria-label="Start selling on Afrimart">
                    Start Selling
                  </Button>
                </Link>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                Try "Jollof Rice in Ikeja" or "Laptops in Yaba"
              </p>
            </div>

            {/* Hero Visual - Simulated App Interface */}
            <div className="lg:block relative animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 hidden">
              <div className="relative rounded-2xl bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/20 shadow-2xl p-6 rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="absolute inset-0 bg-gradient-to-tr from-green-500/10 to-transparent rounded-2xl"></div>
                <div className="relative grid gap-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-red-400"></div>
                      <div className="h-3 w-3 rounded-full bg-yellow-400"></div>
                      <div className="h-3 w-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="h-2 w-20 bg-gray-200 rounded-full"></div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700">
                        <div className="h-24 w-full bg-gray-100 dark:bg-gray-700 rounded-md mb-2"></div>
                        <div className="h-3 w-3/4 bg-gray-200 dark:bg-gray-600 rounded mb-1"></div>
                        <div className="h-3 w-1/2 bg-green-100 dark:bg-green-900 rounded"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props Section */}
      <section className="w-full py-16 bg-white dark:bg-gray-950 border-y border-gray-100 dark:border-gray-900">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center space-y-3 p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 hover:bg-green-50 dark:hover:bg-green-900/10 transition-colors">
              <div className="p-3 bg-green-100 text-green-700 rounded-full mb-2">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold">Escrow Protection</h3>
              <p className="text-gray-500 dark:text-gray-400 max-w-xs">Funds are held safely until you confirm satisfaction with your delivery.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3 p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 hover:bg-green-50 dark:hover:bg-green-900/10 transition-colors">
              <div className="p-3 bg-blue-100 text-blue-700 rounded-full mb-2">
                <Zap className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold">Hyperlocal Speed</h3>
              <p className="text-gray-500 dark:text-gray-400 max-w-xs">Connect with vendors minutes away. Same-hour delivery is now reality.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3 p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 hover:bg-green-50 dark:hover:bg-green-900/10 transition-colors">
              <div className="p-3 bg-purple-100 text-purple-700 rounded-full mb-2">
                <Truck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold">Smart Logistics</h3>
              <p className="text-gray-500 dark:text-gray-400 max-w-xs">Integrated delivery partners to handle pickup and drop-off seamlessly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Browse on Map Section */}
      <section className="w-full py-24 bg-white dark:bg-gray-950">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl space-y-4">
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                Interactive Discovery
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-gray-900 dark:text-white leading-none">
                BROWSE YOUR <span className="text-green-600">NEIGHBORHOOD</span>
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-lg font-medium leading-relaxed">
                Find the freshest products and most reliable services just around the corner. Precise location tracking ensures you see exactly what's available now.
              </p>
            </div>
            <Link href="/map">
              <Button variant="outline" className="rounded-full border-2 border-gray-100 hover:border-green-600 hover:text-green-600 transition-all font-bold px-8 py-6">
                View Fullscreen Map <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>

          <div className="relative rounded-[2.5rem] overflow-hidden border-8 border-gray-50 dark:border-gray-900 shadow-2xl h-[600px] bg-gray-50">
            <MapComponent compact={true} />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-12 p-8 bg-gray-50/50 dark:bg-gray-900/50 rounded-3xl border border-gray-100 dark:border-gray-800">
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-black text-green-600">500+</span>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Local Vendors</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-black text-green-600">15 min</span>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Avg. Delivery</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-black text-green-600">100%</span>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Escrow Safe</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-black text-green-600">24/7</span>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Live Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="w-full py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12 space-y-4 md:space-y-0">
            <div className="space-y-1 text-center md:text-left">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Shop by Category</h2>
              <p className="text-gray-500 dark:text-gray-400">Curated collections just for you.</p>
            </div>
            <Link href="/categories" className="text-green-600 font-semibold hover:text-green-700 flex items-center group">
              View all categories <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { name: "Fresh Food", icon: "🥦", color: "bg-green-100 text-green-700" },
              { name: "Electronics", icon: "📱", color: "bg-blue-100 text-blue-700" },
              { name: "Fashion", icon: "👗", color: "bg-pink-100 text-pink-700" },
              { name: "Home & Office", icon: "🛋️", color: "bg-orange-100 text-orange-700" },
              { name: "Health", icon: "💊", color: "bg-red-100 text-red-700" },
              { name: "Services", icon: "🔧", color: "bg-purple-100 text-purple-700" },
            ].map((cat, i) => (
              <Card key={i} className="group cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-none shadow-sm dark:bg-gray-800">
                <CardContent className="p-6 flex flex-col items-center justify-center space-y-4">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl ${cat.color} group-hover:scale-110 transition-transform`}>
                    {cat.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 group-hover:text-green-600 transition-colors">{cat.name}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-24 bg-green-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container px-4 md:px-6 relative z-10 text-center max-w-3xl mx-auto space-y-8">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Ready to transform how you buy & sell?</h2>
          <p className="text-green-100 text-lg md:text-xl">Join thousands of vendors and shoppers in the fastest growing hyperlocal marketplace.</p>
          <Button size="lg" className="bg-white text-green-900 hover:bg-gray-100 hover:scale-105 transition-all font-bold text-lg px-8 py-6 rounded-full shadow-2xl">
            Get Started Now
          </Button>
        </div>
      </section>
    </div>
  );
}
