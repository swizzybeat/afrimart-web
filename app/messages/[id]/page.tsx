'use client';
import { useEffect, useState, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Send, ArrowLeft, Loader2, User, MessageSquare } from "lucide-react";
import { toast } from 'sonner';

interface Message {
    id: string;
    content: string;
    senderId: string;
    createdAt: string;
    sender: {
        fullName: string;
        role: string;
    };
}

export default function ChatPage() {
    const params = useParams();
    const router = useRouter();
    const scrollRef = useRef<HTMLDivElement>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);
    const [currentUser, setCurrentUser] = useState<any>(null);

    const orderId = params.id as string;

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            router.push('/auth/login');
            return;
        }

        // Decode token roughly (or fetch profile) to get current userId
        try {
            // This is a naive decode, in real app use proper library or fetch /profile
            const payload = JSON.parse(atob(token.split('.')[1]));
            setCurrentUser(payload);
        } catch (e) {
            console.error('Initial token decode failed', e);
        }

        const fetchMessages = async () => {
            try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/messages/${orderId}`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (!res.ok) throw new Error('Failed to load chat');
                const data = await res.json();
                setMessages(data);
            } catch (err) {
                console.error(err);
                toast.error('Could not load conversation');
            } finally {
                setLoading(false);
            }
        };

        fetchMessages();
        // Poll every 5s for new messages (Simple real-time simulation)
        const interval = setInterval(fetchMessages, 5000);
        return () => clearInterval(interval);

    }, [orderId, router]);

    useEffect(() => {
        // Auto-scroll to bottom
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!newMessage.trim()) return;

        setSending(true);
        const token = localStorage.getItem('token');
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/messages`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    orderId,
                    content: newMessage
                })
            });

            if (!res.ok) throw new Error('Failed to send');

            const savedMessage = await res.json();
            setMessages(prev => [...prev, savedMessage]);
            setNewMessage('');
        } catch (err) {
            toast.error('Failed to send message');
        } finally {
            setSending(false);
        }
    };

    if (loading) return (
        <div className="flex h-screen items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-green-600" />
        </div>
    );

    return (
        <div className="container max-w-4xl py-6 px-4 md:px-6 h-[calc(100vh-4rem)] flex flex-col">
            <div className="flex items-center gap-4 mb-6">
                <Button variant="ghost" size="icon" onClick={() => router.back()}>
                    <ArrowLeft className="h-5 w-5" />
                </Button>
                <div>
                    <h1 className="text-xl font-bold">Order Discussion</h1>
                    <p className="text-sm text-gray-500">Order #{orderId.slice(0, 8)}</p>
                </div>
            </div>

            <Card className="flex-1 flex flex-col overflow-hidden bg-gray-50 dark:bg-gray-900 border-none shadow-sm">
                {/* Chat Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
                    {messages.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-gray-400">
                            <MessageSquare className="h-12 w-12 mb-2 opacity-50" />
                            <p>No messages yet. Say hello!</p>
                        </div>
                    ) : (
                        messages.map((msg) => {
                            const isMe = currentUser?.sub === msg.senderId || currentUser?.userId === msg.senderId;
                            return (
                                <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`flex gap-2 max-w-[80%] ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                                        <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${isMe ? 'bg-green-100 text-green-700' : 'bg-white border text-gray-700'}`}>
                                            <User className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <div className={`p-4 rounded-2xl shadow-sm border ${isMe
                                                ? 'bg-green-600 text-white border-green-600 rounded-tr-none'
                                                : 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 rounded-tl-none'
                                                }`}>
                                                <p className="text-sm">{msg.content}</p>
                                            </div>
                                            <p className={`text-[10px] text-gray-400 mt-1 ${isMe ? 'text-right' : 'text-left'}`}>
                                                {msg.sender.fullName} • {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white dark:bg-gray-950 border-t flex gap-2">
                    <Input
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1"
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <Button onClick={handleSend} disabled={sending || !newMessage.trim()} className="bg-green-600 hover:bg-green-700 text-white">
                        {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                    </Button>
                </div>
            </Card>
        </div>
    );
}
