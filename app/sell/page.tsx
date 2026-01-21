
import { Button } from "@/components/ui/button";
import { CheckCircle2, DollarSign, Users, LucideRocket } from "lucide-react";
import Link from 'next/link';

export default function SellPage() {
    return (
        <div className="bg-white">
            {/* Hero */}
            <section className="py-20 bg-green-900 text-white">
                <div className="container px-4 text-center space-y-6">
                    <h1 className="text-4xl md:text-6xl font-bold">Start Selling on Afrimart</h1>
                    <p className="text-xl text-green-100 max-w-2xl mx-auto">Turn your local goods into a thriving business. Reach neighbors in minutes.</p>
                    <Button size="lg" className="bg-white text-green-900 hover:bg-gray-100 px-8 h-12 rounded-full font-bold">
                        Create Seller Account
                    </Button>
                </div>
            </section>

            {/* Benefits */}
            <section className="py-20 container px-4">
                <div className="grid md:grid-cols-3 gap-12">
                    <div className="text-center space-y-4">
                        <div className="mx-auto w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center">
                            <Users className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold">Local Audience</h3>
                        <p className="text-gray-600">Connect instantly with customers within 5km of your location.</p>
                    </div>
                    <div className="text-center space-y-4">
                        <div className="mx-auto w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center">
                            <DollarSign className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold">Secure Payments</h3>
                        <p className="text-gray-600">Escrow protection ensures you get paid for every delivery.</p>
                    </div>
                    <div className="text-center space-y-4">
                        <div className="mx-auto w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center">
                            <LucideRocket className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold">Superfast Setup</h3>
                        <p className="text-gray-600">List your first product in under 2 minutes. No technical skills needed.</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
