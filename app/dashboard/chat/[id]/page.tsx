'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ChatMessage {
  id: string;
  order_id: number;
  user_id: number;
  user_name: string;
  message: string;
  is_admin: boolean;
  created_at: string;
}

interface Order {
  id: number;
  subject: string;
  assignment_type: string;
  deadline: string;
  user_id: number;
}

export default function ChatPage() {
  const router = useRouter();
  const params = useParams();
  const orderId = parseInt(params.id as string);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [user, setUser] = useState<any>(null);
  const [order, setOrder] = useState<Order | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/login');
      return;
    }
    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);

    // Load order details from localStorage
    const storedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    const orderData = storedOrders.find(
      (o: any) => o.id === orderId && o.user_id === parsedUser.id
    );
    
    if (!orderData) {
      router.push('/dashboard');
      return;
    }
    setOrder(orderData);

    const allChats = JSON.parse(localStorage.getItem('chats') || '{}');
    const orderChats = allChats[orderId] || [];
    setMessages(orderChats);
  }, [orderId, router]);

  useEffect(() => {
    // Scroll to bottom when messages update
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newMessage.trim() || !user) return;

    const messageData: ChatMessage = {
      id: Date.now().toString(),
      order_id: orderId,
      user_id: user.id,
      user_name: user.username,
      message: newMessage,
      is_admin: false,
      created_at: new Date().toISOString()
    };

    const allChats = JSON.parse(localStorage.getItem('chats') || '{}');
    if (!allChats[orderId]) {
      allChats[orderId] = [];
    }
    allChats[orderId].push(messageData);
    localStorage.setItem('chats', JSON.stringify(allChats));

    setMessages([...messages, messageData]);
    setNewMessage('');

    // Simulate admin response after 2 seconds
    setLoading(true);
    setTimeout(() => {
      const adminResponse: ChatMessage = {
        id: Date.now().toString() + 'admin',
        order_id: orderId,
        user_id: 0,
        user_name: 'Admin',
        message: 'Thank you for your message. We will review it and get back to you soon.',
        is_admin: true,
        created_at: new Date().toISOString()
      };
      
      const updatedChats = JSON.parse(localStorage.getItem('chats') || '{}');
      updatedChats[orderId].push(adminResponse);
      localStorage.setItem('chats', JSON.stringify(updatedChats));

      setMessages(prev => [...prev, adminResponse]);
      setLoading(false);
    }, 2000);
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  if (!user || !order) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-secondary flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary flex flex-col">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <Link href="/dashboard" className="inline-flex items-center gap-2 text-primary hover:underline mb-2">
              <span>←</span> Back to Dashboard
            </Link>
            <div>
              <h1 className="text-xl font-semibold text-foreground">{order.subject}</h1>
              <p className="text-sm text-muted-foreground">{order.assignment_type}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col">
        <div className="flex-1 flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto space-y-4 mb-4 p-4 bg-card rounded-lg border border-border/50">
            {messages.length === 0 ? (
              <div className="flex items-center justify-center h-64 text-muted-foreground">
                <p>No messages yet. Start the conversation!</p>
              </div>
            ) : (
              <>
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.is_admin ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-xs px-4 py-2 rounded-lg ${
                        msg.is_admin
                          ? 'bg-muted text-foreground rounded-tl-none'
                          : 'bg-primary text-primary-foreground rounded-tr-none'
                      }`}
                    >
                      <p className="text-xs font-semibold mb-1">{msg.user_name}</p>
                      <p className="text-sm">{msg.message}</p>
                      <p className={`text-xs mt-1 ${
                        msg.is_admin
                          ? 'text-muted-foreground'
                          : 'text-primary-foreground/80'
                      }`}>
                        {formatTime(msg.created_at)}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          {/* Message Input */}
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <Input
              type="text"
              placeholder="Type your message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              disabled={loading}
              className="flex-1"
            />
            <Button type="submit" disabled={loading || !newMessage.trim()}>
              {loading ? 'Sending...' : 'Send'}
            </Button>
          </form>
        </div>
      </main>
    </div>
  );
}
