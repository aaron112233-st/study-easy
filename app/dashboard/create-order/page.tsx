'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function CreateOrderPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [formData, setFormData] = useState({
    assignmentType: 'Essay',
    university: '',
    subject: '',
    pageCount: '',
    wordCount: '',
    deadline: '',
    instructions: '',
    file: null as File | null
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/login');
      return;
    }
    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    setFormData(prev => ({
      ...prev,
      university: parsedUser.university_name
    }));
  }, [router]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        file
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.subject || !formData.deadline) {
      setError('Please fill in all required fields');
      return;
    }

    if (formData.assignmentType !== 'Presentation' && !formData.pageCount && !formData.wordCount) {
      setError('Please provide either page count or word count');
      return;
    }

    setLoading(true);
    
    // Simulate order creation
    setTimeout(() => {
      // Create new order
      const newOrder = {
        id: Math.floor(Math.random() * 1000),
        user_id: user?.id,
        assignment_type: formData.assignmentType,
        subject: formData.subject,
        page_count: formData.pageCount ? parseInt(formData.pageCount) : null,
        word_count: formData.wordCount ? parseInt(formData.wordCount) : null,
        deadline: formData.deadline,
        instructions: formData.instructions,
        file_url: formData.file ? formData.file.name : null,
        status: 'pending',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      // Store in localStorage (in production, send to backend)
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      orders.push(newOrder);
      localStorage.setItem('orders', JSON.stringify(orders));

      setLoading(false);
      router.push('/dashboard');
    }, 1000);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-secondary flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">E</span>
            </div>
            <h1 className="text-xl font-semibold text-foreground">EssayPro</h1>
          </div>
          <Link href="/dashboard">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Create New Order</CardTitle>
            <CardDescription>
              Fill out the form below to create a new academic work order
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-3 bg-destructive/10 border border-destructive/30 rounded-lg text-sm text-destructive">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium">Assignment Type *</label>
                <select
                  name="assignmentType"
                  value={formData.assignmentType}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="Essay">Essay</option>
                  <option value="Course Work">Course Work</option>
                  <option value="Presentation">Presentation</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">University Name *</label>
                <Input
                  name="university"
                  value={formData.university}
                  disabled={true}
                  className="bg-muted"
                />
                <p className="text-xs text-muted-foreground">This is from your profile</p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Subject / Course Name *</label>
                <Input
                  name="subject"
                  placeholder="e.g., History of Central Asia"
                  value={formData.subject}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Page Count</label>
                  <Input
                    name="pageCount"
                    type="number"
                    placeholder="10"
                    value={formData.pageCount}
                    onChange={handleChange}
                    disabled={loading}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Word Count</label>
                  <Input
                    name="wordCount"
                    type="number"
                    placeholder="5000"
                    value={formData.wordCount}
                    onChange={handleChange}
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Deadline *</label>
                <Input
                  name="deadline"
                  type="datetime-local"
                  value={formData.deadline}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Instructions</label>
                <textarea
                  name="instructions"
                  placeholder="Any additional instructions or requirements for your work..."
                  value={formData.instructions}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary min-h-32 resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Upload File (optional)</label>
                <input
                  type="file"
                  onChange={handleFileChange}
                  disabled={loading}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {formData.file && (
                  <p className="text-xs text-muted-foreground">
                    Selected: {formData.file.name}
                  </p>
                )}
              </div>

              <Button type="submit" className="w-full" size="lg" disabled={loading}>
                {loading ? 'Creating Order...' : 'Submit Order'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
