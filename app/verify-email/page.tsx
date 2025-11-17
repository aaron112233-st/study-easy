'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function VerifyEmailPage() {
  const router = useRouter();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [tempUser, setTempUser] = useState<any>(null);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const storedTempUser = localStorage.getItem('tempUser');
    if (!storedTempUser) {
      router.push('/signup');
      return;
    }
    const user = JSON.parse(storedTempUser);
    setTempUser(user);
    setEmail(user.email);
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!code.trim()) {
      setError('Please enter the verification code');
      return;
    }

    const storedCode = localStorage.getItem('verificationCode');
    if (code !== storedCode) {
      setError('Invalid verification code');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      if (tempUser) {
        const verifiedUser = {
          ...tempUser,
          verified: true
        };
        localStorage.setItem('user', JSON.stringify(verifiedUser));
        localStorage.removeItem('tempUser');
        localStorage.removeItem('verificationCode');
      }
      router.push('/dashboard');
      setLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary flex items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold">E</span>
            </div>
            <span className="font-semibold text-lg">EssayPro</span>
          </div>
          <CardTitle className="text-2xl">Verify Your Email</CardTitle>
          <CardDescription>
            We sent a verification code to {email}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-destructive/10 border border-destructive/30 rounded-lg text-sm text-destructive">
                {error}
              </div>
            )}

            <div className="p-4 bg-muted/50 rounded-lg border border-muted">
              <p className="text-xs text-muted-foreground mb-2">Demo: Check browser console for code</p>
              <p className="text-sm font-mono">{localStorage.getItem('verificationCode')}</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Verification Code *</label>
              <Input
                placeholder="Enter 6-digit code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                disabled={loading}
                maxLength={6}
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Verifying...' : 'Verify Email'}
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              Didn't receive the code?{' '}
              <button
                type="button"
                onClick={() => {
                  const newCode = Math.random().toString().slice(2, 8);
                  localStorage.setItem('verificationCode', newCode);
                  console.log('[v0] New verification code:', newCode);
                  setError('');
                  setCode('');
                }}
                className="text-primary hover:underline font-medium"
              >
                Resend
              </button>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
