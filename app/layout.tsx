import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from 'next/link';
import { Toaster } from 'sonner';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Afrimart - Hyperlocal Marketplace",
  description: "Connect with vendors in your neighborhood.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} antialiased min-h-screen flex flex-col font-sans`}
      >
        <Navbar />

        <main className="flex-1">
          {children}
        </main>

        <footer className="border-t bg-gray-50 dark:bg-gray-950 py-12 text-sm text-gray-500">
          <div className="container px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h3 className="font-bold text-gray-900 dark:text-gray-100">Afrimart</h3>
              <p>Empowering local commerce across Africa through technology and trust.</p>
            </div>
            <div className="space-y-4">
              <h3 className="font-bold text-gray-900 dark:text-gray-100">Marketplace</h3>
              <ul className="space-y-2">
                <li><Link href="/map" className="hover:text-green-600">Browse Map</Link></li>
                <li><Link href="/categories" className="hover:text-green-600">Categories</Link></li>
                <li><Link href="/sell" className="hover:text-green-600">Sell on Afrimart</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-bold text-gray-900 dark:text-gray-100">Support</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-green-600">Help Center</Link></li>
                <li><Link href="#" className="hover:text-green-600">Safety & Escrow</Link></li>
                <li><Link href="#" className="hover:text-green-600">Contact Us</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-bold text-gray-900 dark:text-gray-100">Legal</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-green-600">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-green-600">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="container px-4 mt-8 pt-8 border-t text-center">
            <p>&copy; {new Date().getFullYear()} Afrimart Inc. All rights reserved.</p>
          </div>
        </footer>
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
