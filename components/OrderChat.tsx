
'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send } from 'lucide-react';
import { Message } from '@/lib/types';
import { API_BASE_URL } from '@/lib/api';

export default function OrderChat({ orderId }: { orderId: string }) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const scrollRef = useRef<HTMLDivElement>(null);

    const fetchMessages = useCallback(async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${API_BASE_URL}/messages/${orderId}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setMessages(data);
            }
        } catch (err) {
            console.error('Failed to fetch messages', err);
        }
    }, [orderId]);

    useEffect(() => {
        const init = () => fetchMessages(); init();
        const interval = setInterval(fetchMessages, 5000); // Polling every 5s
        return () => clearInterval(interval);
    }, [fetchMessages]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        try {
            const token = localStorage.getItem('token');

            await fetch(`${API_BASE_URL}/messages`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ orderId, content: newMessage })
            });

            setNewMessage('');
            const init = () => fetchMessages(); init();
        } catch (err) {
            console.error('Failed to send message', err);
        }
    };

    return (
        <div className="flex flex-col h-[400px] border rounded-lg bg-white shadow-sm">
            <div className="p-4 border-b bg-gray-50">
                <h3 className="font-semibold text-sm">Order Chat</h3>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 && <p className="text-center text-xs text-gray-400 mt-10">No messages yet. Start the conversation!</p>}

                {messages.map((msg) => {
                    return (
                        <div key={msg.id} className="flex flex-col gap-1 items-start">
                            <span className="text-xs text-gray-500 font-bold">{msg.sender?.fullName} <span className="font-normal text-[10px] text-gray-400">({msg.sender?.role})</span></span>
                            <div className="bg-gray-100 px-3 py-2 rounded-lg text-sm max-w-[80%]">
                                {msg.content}
                            </div>
                        </div>
                    );
                })}
            </div>

            <form onSubmit={handleSend} className="p-3 border-t flex gap-2">
                <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1"
                />
                <Button type="submit" size="icon" className="bg-green-600 hover:bg-green-700">
                    <Send className="h-4 w-4" />
                </Button>
            </form>
        </div>
    );
}
