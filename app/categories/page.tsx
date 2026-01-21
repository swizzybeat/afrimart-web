
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Construction } from "lucide-react";
import Link from 'next/link';

export default function CategoriesPage() {
    return (
        <div className="container py-20 px-4 md:px-6">
            <div className="space-y-4 mb-8">
                <h1 className="text-3xl font-bold">Categories</h1>
                <p className="text-gray-500">Browse products by category.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {[
                    { name: "Fresh Food", icon: "🥦", color: "bg-green-100 text-green-700" },
                    { name: "Electronics", icon: "📱", color: "bg-blue-100 text-blue-700" },
                    { name: "Fashion", icon: "👗", color: "bg-pink-100 text-pink-700" },
                    { name: "Home & Office", icon: "🛋️", color: "bg-orange-100 text-orange-700" },
                    { name: "Health", icon: "💊", color: "bg-red-100 text-red-700" },
                    { name: "Services", icon: "🔧", color: "bg-purple-100 text-purple-700" },
                ].map((cat, i) => (
                    <Link key={i} href={`/map?category=${cat.name}`}>
                        <Card className="group cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-none shadow-sm h-full">
                            <CardContent className="p-6 flex flex-col items-center justify-center space-y-4 h-full">
                                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl ${cat.color} group-hover:scale-110 transition-transform`}>
                                    {cat.icon}
                                </div>
                                <h3 className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors">{cat.name}</h3>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
}
