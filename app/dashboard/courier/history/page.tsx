'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Calendar, DollarSign } from 'lucide-react';

export default function CourierHistoryPage() {
    const [jobs, setJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            const token = localStorage.getItem('token');
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
            try {
                const res = await fetch(`${API_URL}/logistics/history`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (res.ok) {
                    const data = await res.json();
                    setJobs(data);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, []);

    if (loading) return <div className="p-8">Loading history...</div>;

    const totalEarnings = jobs.reduce((sum, job) => sum + Number(job.price || 0), 0);

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Delivery History</h1>
                <div className="bg-green-100 px-4 py-2 rounded-lg">
                    <span className="text-sm text-green-700 font-semibold uppercase tracking-wide">Total Earnings</span>
                    <div className="text-2xl font-bold text-green-800 flex items-center">
                        <DollarSign className="h-5 w-5 mr-1" />
                        {totalEarnings.toLocaleString()}
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                {jobs.map((job) => (
                    <Card key={job.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                            <div className="flex flex-col md:flex-row justify-between gap-4">
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2">
                                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                                            COMPLETED
                                        </Badge>
                                        <span className="text-sm text-gray-500 font-mono">#{job.id.slice(0, 8)}</span>
                                    </div>

                                    <div className="space-y-1">
                                        <div className="flex items-center text-sm text-gray-600">
                                            <MapPin className="h-4 w-4 mr-2 text-green-500" />
                                            <span>From: {job.pickupLat?.toFixed(4)}, {job.pickupLng?.toFixed(4)}</span>
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600">
                                            <MapPin className="h-4 w-4 mr-2 text-red-500" />
                                            <span>To: {job.dropoffLat?.toFixed(4)}, {job.dropoffLng?.toFixed(4)}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col justify-between items-end">
                                    <div className="text-xl font-bold text-green-700">
                                        ₦{Number(job.price).toLocaleString()}
                                    </div>
                                    <div className="flex items-center text-sm text-gray-400">
                                        <Calendar className="h-4 w-4 mr-1" />
                                        {new Date(job.updatedAt).toLocaleDateString()}
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}

                {jobs.length === 0 && (
                    <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                        <p className="text-gray-500">No completed deliveries yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
