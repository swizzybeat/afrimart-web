'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function CreditPage() {
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const checkEligibility = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:3000/credit/score', {
                headers: { 'Authorization': `Bearer \${token}` }
            });
            const data = await res.json();
            setResult(data);
        } catch (err) {
            alert('Failed to calculate score');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl">
            <h1 className="text-2xl font-bold mb-6">Vendor Micro-Credit</h1>

            <div className="bg-white p-8 rounded-lg shadow mb-8">
                <h2 className="text-xl font-semibold mb-4">Instant Capital for Your Business</h2>
                <p className="text-gray-600 mb-6">
                    Afrimart uses AI to analyze your sales history and offer instant collateral-free loans to boost your inventory.
                </p>

                {!result ? (
                    <Button onClick={checkEligibility} disabled={loading} className="bg-green-600 hover:bg-green-500 py-6 text-lg w-full md:w-auto px-8">
                        {loading ? 'Analyzing AI Score...' : 'Check Eligibility Now'}
                    </Button>
                ) : (
                    <div className="animate-in fade-in zoom-in duration-500">
                        <div className={`p-6 rounded-lg border-2 \${result.eligible ? 'border-green-500 bg-green-50' : 'border-red-200 bg-red-50'}`}>
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-bold">Credit Score Analysis</h3>
                                <span className="text-3xl font-black">{result.score}/850</span>
                            </div>

                            <div className="space-y-2 mb-6">
                                {result.factors.map((factor: string, i: number) => (
                                    <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                                        <span className="text-green-500">✓</span> {factor}
                                    </div>
                                ))}
                            </div>

                            {result.eligible ? (
                                <div>
                                    <p className="text-lg font-medium text-gray-900 mb-2">🎉 You are eligible for:</p>
                                    <p className="text-4xl font-bold text-green-700 mb-6">₦{result.limit.toLocaleString()}</p>
                                    <Button className="w-full bg-blue-600 hover:bg-blue-500">Accept Offer</Button>
                                </div>
                            ) : (
                                <div>
                                    <p className="text-red-700 font-medium">You are not yet eligible.</p>
                                    <p className="text-sm text-gray-600 mt-2">Keep selling to increase your score!</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
