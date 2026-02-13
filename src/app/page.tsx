
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const CastellumLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 80" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M54.4 72.2c-15.5 0-28.7-4.1-37.1-10.8V49c8.1 6.3 19.8 10.1 32.8 10.1 18.2 0 31.7-7.4 31.7-18.4 0-10.7-13.3-17.9-31.1-17.9-13.4 0-25.4 4.1-33.4 10.8V11.2C25.5 4.3 39 0 55.1 0c26.9 0 44.9 12.8 44.9 31.1 0 21-21.7 32.3-45.6 32.3-1.6 0-3.1 0-4.6-.1 1.6 4.3 8.3 8.9 19.9 8.9h27.3v10H54.4z" />
    <path d="M17.3 54c6.9 5.2 17.5 8.5 29.3 8.5 14.5 0 25-5.3 25-13.3 0-7.7-9.5-12.8-22.3-12.8-9.6 0-18.4 2.8-24.5 7.4V31.5c6.1-4.6 14.9-7.4 24.5-7.4 12.8 0 22.3 5.1 22.3 12.8 0 8-10.5 13.3-25 13.3-11.8 0-22.4-3.3-29.3-8.5V54z" opacity="0.8" />
    <path d="M17.3 41c6.9 5.2 17.5 8.5 29.3 8.5 14.5 0 25-5.3 25-13.3 0-7.7-9.5-12.8-22.3-12.8-9.6 0-18.4 2.8-24.5 7.4V18.5c6.1-4.6 14.9-7.4 24.5-7.4 12.8 0 22.3 5.1 22.3 12.8 0 8-10.5 13.3-25 13.3-11.8 0-22.4-3.3-29.3-8.5V41z" opacity="0.6" />
    <path d="M17.3 28c6.9 5.2 17.5 8.5 29.3 8.5 14.5 0 25-5.3 25-13.3 0-7.7-9.5-12.8-22.3-12.8-9.6 0-18.4 2.8-24.5 7.4V5.5c6.1-4.6 14.9-7.4 24.5-7.4 12.8 0 22.3 5.1 22.3 12.8 0 8-10.5 13.3-25 13.3-11.8 0-22.4-3.3-29.3-8.5V28z" opacity="0.4" />
  </svg>
);

export default function LandingPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      if (email.includes('admin')) {
        router.push('/admin');
      } else {
        router.push('/dashboard');
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="container mx-auto py-8 px-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <CastellumLogo className="w-12 h-10 text-primary" />
          <span className="font-headline font-bold text-2xl text-primary tracking-tighter">DRIFTKARTAN</span>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4">
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl items-center">
          <div className="space-y-6">
            <h1 className="text-5xl font-headline font-bold text-primary leading-tight">
              Teknisk precision i din <span className="text-accent">fastighetsdrift.</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Driftkartan är Castellums portal för teknisk dokumentation, interaktiva ritningar och utbildning för drifttekniker.
            </p>
          </div>

          <Card className="shadow-xl border-none ring-1 ring-border">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl font-headline font-bold text-primary">Logga in</CardTitle>
              <CardDescription>
                Ange dina inloggningsuppgifter för att fortsätta.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-primary font-semibold">E-post</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="namn@castellum.se" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-primary font-semibold">Lösenord</Label>
                    <a href="#" className="text-xs text-accent hover:underline">Glömt lösenord?</a>
                  </div>
                  <Input 
                    id="password" 
                    type="password" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isLoading}>
                  {isLoading ? "Loggar in..." : "Logga in"}
                  {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
                </Button>
              </form>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4 pt-0">
              <div className="relative w-full">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t"></span>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">Demo-åtkomst</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 w-full">
                <Button variant="outline" size="sm" onClick={() => { setEmail('user@castellum.se'); setPassword('demo'); }}>Drifttekniker</Button>
                <Button variant="outline" size="sm" onClick={() => { setEmail('admin@castellum.se'); setPassword('demo'); }}>Admin</Button>
              </div>
            </CardFooter>
          </Card>
        </div>
      </main>

      <footer className="py-8 border-t bg-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2024 Castellum Fastigheter AB. Driftkartan v1.0.0</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Integritetspolicy</a>
            <a href="#" className="hover:text-primary transition-colors">Support</a>
            <a href="#" className="hover:text-primary transition-colors">Instruktioner</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
