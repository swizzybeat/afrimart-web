'use client';

import { MapContainer, TileLayer, CircleMarker, Popup, useMap, Marker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useState, useMemo } from 'react';
import { Search, MapPin, Navigation, Info, Star, ChevronRight, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { apiRequest } from '@/lib/api';
import { getDistance } from 'geolib';

// Fix for default Leaflet icon issue in Next.js
const defaultIcon = L.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

function MapAutoCenter({ center, zoom = 13 }: { center: [number, number], zoom?: number }) {
    const map = useMap();
    useEffect(() => {
        map.setView(center, zoom, { animate: true });
    }, [center, zoom, map]);
    return null;
}

interface Vendor {
    id: number;
    userId: number;
    storeName: string;
    businessAddress: string;
    latitude: number | null;
    longitude: number | null;
    averageRating: number;
    reviewCount: number;
    categories: string[];
}

interface MapProps {
    compact?: boolean;
}

export default function MapComponent({ compact = false }: MapProps) {
    const [isMounted, setIsMounted] = useState(false);
    const [vendors, setVendors] = useState<Vendor[]>([]);
    const [userLocation, setUserLocation] = useState<[number, number]>([6.5244, 3.3792]); // Default Lagos
    const [hasLocation, setHasLocation] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [radius, setRadius] = useState(10); // km
    const [selectedVendorId, setSelectedVendorId] = useState<number | null>(null);
    const [mapCenter, setMapCenter] = useState<[number, number]>([6.5244, 3.3792]);

    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            setIsMounted(true);
        }, 0);
        return () => clearTimeout(timeoutId);
    }, []);

    useEffect(() => {
        if (!isMounted) return;

        // Geolocation
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const loc: [number, number] = [pos.coords.latitude, pos.coords.longitude];
                    setUserLocation(loc);
                    setMapCenter(loc);
                    setHasLocation(true);
                },
                (err) => console.log('Geolocation denied', err)
            );
        }

        // Fetch Vendors
        apiRequest('/vendors')
            .then((res) => res.json())
            .then((data) => setVendors(data))
            .catch((err) => console.error('Failed to fetch vendors:', err));
    }, []);

    // Filtering logic
    const filteredVendors = useMemo(() => {
        return vendors.map(v => ({
            ...v,
            distance: (v.latitude && v.longitude)
                ? getDistance(
                    { latitude: userLocation[0], longitude: userLocation[1] },
                    { latitude: v.latitude, longitude: v.longitude }
                ) / 1000 // Convert meters to km
                : Infinity
        })).filter(v => {
            const matchesSearch = v.storeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                v.categories.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()));
            const matchesRadius = v.distance <= radius;
            return matchesSearch && matchesRadius;
        }).sort((a, b) => a.distance - b.distance);
    }, [vendors, userLocation, searchQuery, radius]);

    if (!isMounted) return <div className="h-full w-full bg-gray-100 animate-pulse" />;

    return (
        <div className={`h-full w-full flex flex-col md:flex-row bg-white overflow-hidden ${compact ? 'rounded-3xl border border-gray-100' : ''}`}>
            {/* Sidebar Control Panel */}
            <div className={`w-full ${compact ? 'md:w-[320px]' : 'md:w-[400px]'} border-r flex flex-col h-[50vh] md:h-full bg-white z-20 shadow-xl`}>
                <div className="p-6 space-y-6 border-b">
                    <div>
                        <h1 className="text-2xl font-black tracking-tighter text-gray-900 flex items-center gap-2 mb-1">
                            <MapPin className="text-green-600 h-6 w-6" /> NEARBY VENDORS
                        </h1>
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Afrimart Hyper-Local Discovery</p>
                    </div>

                    <div className="space-y-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            <Input
                                placeholder="Vendor or category..."
                                className="pl-10 h-11 bg-gray-50 border-gray-100 focus-visible:ring-green-600 rounded-xl"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-gray-400">
                                <span>Search Radius</span>
                                <span className="text-green-600 font-black">{radius} km</span>
                            </div>
                            <input
                                type="range"
                                min="1"
                                max="50"
                                value={radius}
                                onChange={(e) => setRadius(parseInt(e.target.value))}
                                className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-green-600"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto bg-gray-50/30 p-4 space-y-3">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">
                        Top Local Results ({filteredVendors.length})
                    </p>

                    {filteredVendors.map((v) => (
                        <div
                            key={v.id}
                            className={`p-4 rounded-2xl border transition-all cursor-pointer group ${selectedVendorId === v.id ? 'bg-white border-green-600 shadow-lg ring-1 ring-green-600' : 'bg-white border-transparent hover:border-gray-200'}`}
                            onClick={() => {
                                setSelectedVendorId(v.id);
                                if (v.latitude && v.longitude) setMapCenter([v.latitude, v.longitude]);
                            }}
                        >
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="font-bold text-gray-900 group-hover:text-green-700 transition-colors uppercase text-sm tracking-tight">{v.storeName}</h4>
                                <div className="flex items-center gap-1 bg-yellow-50 text-yellow-700 px-1.5 py-0.5 rounded text-[10px] font-black">
                                    <Star className="h-2 w-2 fill-current" /> {v.averageRating.toFixed(1)}
                                </div>
                            </div>

                            <p className="text-[10px] text-muted-foreground line-clamp-1 mb-3 flex items-center gap-1">
                                <Info className="h-3 w-3" /> {v.businessAddress}
                            </p>

                            <div className="flex flex-wrap gap-1 mb-4">
                                {v.categories.slice(0, 3).map((c, i) => (
                                    <span key={i} className="text-[9px] font-bold bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full uppercase">{c}</span>
                                ))}
                                {v.categories.length > 3 && <span className="text-[9px] font-bold text-gray-400">+{v.categories.length - 3}</span>}
                            </div>

                            <div className="flex items-center justify-between border-t pt-3">
                                <span className="flex items-center gap-1 text-[10px] font-black text-green-600">
                                    <Navigation className="h-3 w-3" /> {v.distance.toFixed(1)} KM AWAY
                                </span>
                                <ChevronRight className={`h-4 w-4 transition-transform ${selectedVendorId === v.id ? 'translate-x-1 text-green-600' : 'text-gray-300'}`} />
                            </div>
                        </div>
                    ))}

                    {filteredVendors.length === 0 && (
                        <div className="text-center py-12">
                            <div className="bg-gray-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Search className="text-gray-400" />
                            </div>
                            <p className="text-sm font-bold text-gray-900">No vendors found</p>
                            <p className="text-xs text-gray-500">Try expanding your radius or search term</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Map Area */}
            <div className="flex-1 relative">
                <MapContainer
                    center={userLocation}
                    zoom={13}
                    style={{ height: '100%', width: '100%' }}
                    scrollWheelZoom={true}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                    />
                    <MapAutoCenter center={mapCenter} />

                    {/* User Marker */}
                    {hasLocation && (
                        <CircleMarker
                            center={userLocation}
                            radius={10}
                            pathOptions={{ fillColor: '#3b82f6', fillOpacity: 0.8, color: 'white', weight: 4 }}
                        >
                            <Popup>You are here</Popup>
                        </CircleMarker>
                    )}

                    {/* Vendor Markers */}
                    {filteredVendors.map((v) => {
                        if (!v.latitude || !v.longitude) return null;

                        return (
                            <Marker
                                key={v.id}
                                position={[v.latitude, v.longitude]}
                                icon={defaultIcon}
                                eventHandlers={{
                                    click: () => setSelectedVendorId(v.id)
                                }}
                            >
                                <Popup className="custom-popup no-padding">
                                    <div className="min-w-[240px] p-0 overflow-hidden">
                                        <div className="bg-green-600 p-4 text-white">
                                            <h3 className="font-extrabold text-sm uppercase tracking-wider">{v.storeName}</h3>
                                            <div className="flex items-center gap-2 mt-1 opacity-90">
                                                <Star className="h-3 w-3 fill-current text-white" />
                                                <span className="text-[10px] font-bold">{v.averageRating.toFixed(1)} ({v.reviewCount} Reviews)</span>
                                            </div>
                                        </div>

                                        <div className="p-4 bg-white space-y-4">
                                            <div className="space-y-1">
                                                <p className="text-[9px] font-black text-gray-400 uppercase">Product Categories</p>
                                                <p className="text-xs font-bold text-gray-900">{v.categories.join(', ')}</p>
                                            </div>

                                            <div className="flex items-center justify-between text-xs font-bold">
                                                <span className="text-gray-500 flex items-center gap-1">
                                                    <Navigation className="h-3 w-3" /> {v.distance.toFixed(1)} km
                                                </span>
                                                <span className="text-green-600">Local Seller</span>
                                            </div>

                                            <Button
                                                className="w-full bg-gray-900 hover:bg-black text-white font-black text-[10px] uppercase rounded-xl h-9 shadow-lg shadow-gray-200"
                                                onClick={() => window.location.href = `/vendors/${v.userId}/storefront`}
                                            >
                                                Visit Storefront
                                            </Button>
                                        </div>
                                    </div>
                                </Popup>
                            </Marker>
                        );
                    })}
                </MapContainer>
            </div>
        </div>
    );
}
