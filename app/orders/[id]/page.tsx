'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Package, Truck, MapPin, Phone, CheckCircle, MessageSquare } from 'lucide-react';
import OrderChat from '@/components/OrderChat';
import dynamic from 'next/dynamic';

// Dynamic import for map to avoid SSR issues
const MapContainer = dynamic(() => import('react-leaflet').then(mod => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then(mod => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then(mod => mod.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then(mod => mod.Popup), { ssr: false });

import 'leaflet/dist/leaflet.css';
import { Icon } from 'leaflet';

// Fix leafet icon
const icon = new Icon({
    iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
});

export default function OrderTrackingPage() {
    const params = useParams();
    const [order, setOrder] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [confirming, setConfirming] = useState(false);

    const fetchOrder = async () => {
        try {
            const token = localStorage.getItem('token');
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

            const res = await fetch(`${API_URL}/orders/${params.id}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (res.ok) {
                const data = await res.json();
                setOrder(data);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrder();
        const interval = setInterval(fetchOrder, 10000); // Poll every 10s for real-time updates
        return () => clearInterval(interval);
    }, [params.id]);

    const handleConfirm = async () => {
        if (!confirm('Are you sure the item is in good condition? This will release funds to the seller.')) return;
        setConfirming(true);
        try {
            const token = localStorage.getItem('token');
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

            const res = await fetch(`${API_URL}/orders/${params.id}/confirm`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (res.ok) {
                alert('Receipt confirmed! Funds released.');
                fetchOrder();
            } else {
                alert('Failed to confirm receipt.');
            }
        } catch (err) {
            console.error(err);
            alert('Error confirming receipt');
        } finally {
            setConfirming(false);
        }
    };

    if (loading) return <div className="p-8 text-center bg-gray-50 min-h-screen">Loading order details...</div>;
    if (!order) return <div className="p-8 text-center bg-gray-50 min-h-screen">Order not found.</div>;

    // Logistics Job Coordinates (Mocked if missing)
    const pickup = { lat: order.logisticsJob?.pickupLat || 6.6018, lng: order.logisticsJob?.pickupLng || 3.3515 };
    const dropoff = { lat: order.logisticsJob?.dropoffLat || 6.6000, lng: order.logisticsJob?.dropoffLng || 3.3500 };
    // Simulate progression if no live driver
    const driver = { lat: (pickup.lat + dropoff.lat) / 2, lng: (pickup.lng + dropoff.lng) / 2 };

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4">
            <div className="max-w-6xl mx-auto space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Order Tracking</h1>
                        <p className="text-gray-500">#{order.id}</p>
                    </div>
                    <div className="flex gap-2">
                        <Badge className={order.status === 'COMPLETED' ? 'bg-green-600' : order.status === 'DELIVERED' ? 'bg-blue-600' : 'bg-gray-600'}>
                            {order.status}
                        </Badge>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {/* Left Column: Items & Chat */}
                    <div className="space-y-6 md:col-span-1">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-sm font-medium">Order Items</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-4">
                                    {order.items.map((item: any) => (
                                        <li key={item.id} className="flex items-center gap-3">
                                            <div className="h-10 w-10 bg-gray-100 rounded flex items-center justify-center">
                                                <Package className="h-5 w-5 text-gray-500" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium line-clamp-1">{item.product.title}</p>
                                                <p className="text-xs text-gray-500">x{item.quantity} • ₦{Number(item.price).toLocaleString()}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-4 pt-4 border-t flex justify-between font-bold">
                                    <span>Total</span>
                                    <span>₦{Number(order.totalAmount).toLocaleString()}</span>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Order Chat */}
                        <OrderChat orderId={order.id} />
                    </div>

                    {/* Right Column: Map & Status */}
                    <div className="md:col-span-2 space-y-6">
                        {/* Status Steps */}
                        <Card>
                            <CardContent className="pt-6">
                                <div className="flex justify-between items-center text-sm">
                                    {/* 1. Ordered */}
                                    <div className="text-center">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 bg-green-600 text-white`}>1</div>
                                        <span>Ordered</span>
                                    </div>
                                    <div className="h-1 flex-1 bg-green-200 mx-2"></div>

                                    {/* 2. Paid */}
                                    <div className="text-center">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${['PAID_ESCROW', 'IN_TRANSIT', 'DELIVERED', 'COMPLETED'].includes(order.status) ? 'bg-green-600 text-white' : 'bg-gray-200'}`}>2</div>
                                        <span>Paid</span>
                                    </div>
                                    <div className="h-1 flex-1 bg-green-200 mx-2">
                                        <div className={`h-full bg-green-200 ${['IN_TRANSIT', 'DELIVERED', 'COMPLETED'].includes(order.status) ? 'w-full' : 'w-0'}`}></div>
                                    </div>

                                    {/* 3. Shipped */}
                                    <div className="text-center">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${['IN_TRANSIT', 'DELIVERED', 'COMPLETED'].includes(order.status) ? 'bg-green-600 text-white' : 'bg-gray-200'}`}>3</div>
                                        <span>Shipped</span>
                                    </div>
                                    <div className="h-1 flex-1 bg-green-200 mx-2">
                                        <div className={`h-full bg-green-200 ${['DELIVERED', 'COMPLETED'].includes(order.status) ? 'w-full' : 'w-0'}`}></div>
                                    </div>

                                    {/* 4. Delivered */}
                                    <div className="text-center">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${['DELIVERED', 'COMPLETED'].includes(order.status) ? 'bg-green-600 text-white' : 'bg-gray-200'}`}>4</div>
                                        <span>Delivered</span>
                                    </div>
                                </div>

                                {/* Confirmation Action */}
                                {order.status === 'DELIVERED' && !order.buyerConfirmed && (
                                    <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex flex-col md:flex-row items-center justify-between gap-4">
                                        <div className="flex items-center gap-3">
                                            <CheckCircle className="h-6 w-6 text-yellow-600" />
                                            <div>
                                                <h4 className="font-bold text-yellow-900">Confirm Receipt</h4>
                                                <p className="text-sm text-yellow-700">Please confirm you received the item in good condition as shown in the picture to release funds to seller.</p>
                                            </div>
                                        </div>
                                        <Button onClick={handleConfirm} disabled={confirming} className="bg-green-600 hover:bg-green-700 whitespace-nowrap">
                                            {confirming ? 'Confirming...' : 'Yes, I Received It'}
                                        </Button>
                                    </div>
                                )}
                                {order.status === 'COMPLETED' && (
                                    <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded text-green-800 text-center font-medium">
                                        Order Completed & Funds Released! 🎉
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Live Map */}
                        <Card className="overflow-hidden">
                            <CardHeader className="bg-gray-50 border-b pb-3">
                                <CardTitle className="text-base flex items-center">
                                    <Truck className="h-4 w-4 mr-2" /> Live Delivery Tracking
                                </CardTitle>
                            </CardHeader>
                            <div className="h-64 bg-gray-100 relative z-0">
                                <MapContainer center={[driver.lat, driver.lng]} zoom={13} style={{ height: '100%', width: '100%' }}>
                                    <TileLayer
                                        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                                    />
                                    <Marker position={[pickup.lat, pickup.lng]} icon={icon}>
                                        <Popup>Seller Location</Popup>
                                    </Marker>
                                    <Marker position={[driver.lat, driver.lng]} icon={icon}>
                                        <Popup>Courier (On the way)</Popup>
                                    </Marker>
                                    <Marker position={[dropoff.lat, dropoff.lng]} icon={icon}>
                                        <Popup>Your Location</Popup>
                                    </Marker>
                                </MapContainer>
                            </div>
                            <CardContent className="pt-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                            <Truck className="h-5 w-5 text-blue-600" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm">Courier: Musa P.</p>
                                            <p className="text-xs text-gray-500">Bike • LAG-123-XY</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm">
                                        <Phone className="h-4 w-4 mr-2" /> Call
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
