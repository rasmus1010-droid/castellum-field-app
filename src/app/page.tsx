
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Building2, ShieldCheck, KeyRound, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function LandingPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate auth delay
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
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center">
            <span className="text-white font-bold text-2xl">C</span>
          </div>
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
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-sm border">
                <Building2 className="text-accent h-6 w-6 mb-2" />
                <h3 className="font-bold text-primary">Interaktiva ritningar</h3>
                <p className="text-xs text-muted-foreground">Se tekniska installationer direkt på planritningen.</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border">
                <ShieldCheck className="text-accent h-6 w-6 mb-2" />
                <h3 className="font-bold text-primary">Säker hantering</h3>
                <p className="text-xs text-muted-foreground">Endast behörig personal har åtkomst till känslig data.</p>
              </div>
            </div>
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
                  <Label htmlFor="email">E-post</Label>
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
                    <Label htmlFor="password">Lösenord</Label>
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
        <div className="container mx-auto px-4 flex flex-col md:row justify-between items-center gap-4 text-sm text-muted-foreground">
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
