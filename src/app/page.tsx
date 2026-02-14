"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

export default function LandingPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const auth = useAuth();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();

  useEffect(() => {
    if (!isUserLoading && user) {
      const checkRole = async () => {
        if (!db) return;
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const role = docSnap.data().role;
          router.push(role === 'Admin' ? '/admin' : '/dashboard');
        } else {
          router.push('/dashboard');
        }
      };
      checkRole();
    }
  }, [user, isUserLoading, db, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalEmail = email.toLowerCase().trim();
    const finalPassword = password;
    
    if (!finalEmail || !finalPassword) return;
    
    setIsLoading(true);
    
    try {
      let userCredential;
      try {
        // Försök logga in befintlig användare för att behålla samma UID
        userCredential = await signInWithEmailAndPassword(auth, finalEmail, finalPassword);
      } catch (signInError: any) {
        // Om användaren inte finns, skapa kontot (första gången för nya tekniker)
        if (signInError.code === 'auth/user-not-found' || signInError.code === 'auth/invalid-credential') {
          userCredential = await createUserWithEmailAndPassword(auth, finalEmail, finalPassword);
        } else {
          throw signInError;
        }
      }

      if (db) {
        const uid = userCredential.user.uid;
        // Enkel logik för att avgöra admin-status för test-konton
        const isAdmin = finalEmail === 'admin@castellum.se' || finalEmail.includes('rasmus.persson');
        
        await setDoc(doc(db, 'users', uid), {
          email: finalEmail,
          role: isAdmin ? 'Admin' : 'User',
          name: finalEmail.split('@')[0],
          masterId: uid,
          updatedAt: new Date().toISOString()
        }, { merge: true });
      }

    } catch (error: any) {
      console.error("Inloggningsfel:", error);
      toast({
        title: "Inloggning misslyckades",
        description: "Kontrollera dina uppgifter och försök igen.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isUserLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="container mx-auto py-8 px-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 flex-shrink-0 relative">
            <Image src="/logga.png" alt="Castellum Logo" width={32} height={32} className="object-contain" priority />
          </div>
          <span className="font-headline font-bold text-2xl text-[#12332e] tracking-tighter uppercase">DRIFTKARTAN</span>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4">
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl items-center">
          <div className="space-y-6">
            <h1 className="text-5xl font-headline font-bold text-foreground leading-tight">
              Teknisk precision i din <span className="text-[#12332e]">fastighetsdrift.</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Portal för teknisk dokumentation, interaktiva ritningar och utbildning för Castellums medarbetare.
            </p>
          </div>

          <Card className="shadow-xl border-none ring-1 ring-border bg-white">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl font-headline font-bold text-[#12332e]">Logga in</CardTitle>
              <CardDescription>Använd din Castellum-e-post för att få åtkomst.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">E-post</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="namn@castellum.se" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Lösenord</Label>
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="******"
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-[#12332e]" disabled={isLoading}>
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Logga in"}
                  {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
