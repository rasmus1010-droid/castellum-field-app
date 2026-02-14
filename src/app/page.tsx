
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth, useFirestore } from '@/firebase';
import { signInAnonymously, updateProfile } from 'firebase/auth';
import { collection, query, where, getDocs, doc, setDoc } from 'firebase/firestore';
import Image from 'next/image';

export default function LandingPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const auth = useAuth();
  const db = useFirestore();

  const handleLogin = async (e?: React.FormEvent, overrideEmail?: string) => {
    if (e) e.preventDefault();
    const finalEmail = (overrideEmail || email).toLowerCase().trim();
    if (!finalEmail) return;
    
    setIsLoading(true);
    
    try {
      // 1. Sök efter Master-profilen i databasen
      const q = query(collection(db, 'users'), where('email', '==', finalEmail));
      const querySnapshot = await getDocs(q);
      
      let masterProfile: any = null;
      let masterProfileId: string = '';

      if (!querySnapshot.empty) {
        masterProfile = querySnapshot.docs[0].data();
        masterProfileId = querySnapshot.docs[0].id;
      } else {
        // BOOTSTRAP: Om ingen admin finns alls i databasen, tillåt admin@castellum.se med lösenord 123456
        if (finalEmail === 'admin@castellum.se' && (password === '123456' || overrideEmail)) {
          masterProfile = {
            id: 'admin_master',
            email: 'admin@castellum.se',
            password: '123456',
            role: 'Admin',
            name: 'Systemadministratör'
          };
          masterProfileId = 'admin_master';
          
          // Skapa master-profilen direkt om den saknas (bootstrap)
          await setDoc(doc(db, 'users', 'admin_master'), masterProfile);
        } else {
          alert("Användaren hittades inte. Om det är första gången du använder systemet, använd admin@castellum.se / 123456.");
          setIsLoading(false);
          return;
        }
      }

      // 2. Kontrollera lösenord (om det inte är en demo-inloggning)
      if (!overrideEmail && password !== masterProfile.password) {
        alert("Fel lösenord.");
        setIsLoading(false);
        return;
      }

      // 3. Logga in anonymt i Firebase Auth
      const userCredential = await signInAnonymously(auth);
      const uid = userCredential.user.uid;
      
      // 4. Skapa ett sessions-dokument vid användarens UID
      // Detta är kritiskt för att säkerhetsreglerna ska se din roll
      await setDoc(doc(db, 'users', uid), {
        role: masterProfile.role,
        name: masterProfile.name,
        email: masterProfile.email,
        masterId: masterProfileId,
        isSession: true,
        createdAt: new Date().toISOString()
      });

      // 5. Spara Master-ID i sessionens displayName för snabb åtkomst
      await updateProfile(userCredential.user, { 
        displayName: masterProfileId 
      });

      // 6. Navigera baserat på roll
      if (masterProfile.role === 'Admin') {
        router.push('/admin');
      } else {
        router.push('/dashboard');
      }
    } catch (error) {
      console.error("Inloggningsfel:", error);
      alert("Ett fel uppstod vid inloggning. Kontrollera nätverket och försök igen.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="container mx-auto py-8 px-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 flex-shrink-0 relative">
            <Image 
              src="/logga.png"
              alt="Castellum Logo" 
              width={32}
              height={32}
              className="object-contain"
            />
          </div>
          <span className="font-headline font-bold text-2xl text-primary tracking-tighter uppercase">DRIFTKARTAN</span>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4">
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl items-center">
          <div className="space-y-6">
            <h1 className="text-5xl font-headline font-bold text-foreground leading-tight">
              Teknisk precision i din <span className="text-primary">fastighetsdrift.</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Driftkartan är Castellums portal för teknisk dokumentation, interaktiva ritningar och utbildning för medarbetare.
            </p>
          </div>

          <Card className="shadow-xl border-none ring-1 ring-border bg-white">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl font-headline font-bold text-primary">Logga in</CardTitle>
              <CardDescription>
                Ange din e-post för att se dina tilldelade fastigheter.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={(e) => handleLogin(e)} className="space-y-4">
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
                    <button type="button" className="text-xs text-destructive hover:underline font-bold">Glömt?</button>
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
                  <span className="w-full border-t border-muted"></span>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-muted-foreground">Demo-åtkomst</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 w-full">
                <Button variant="outline" size="sm" onClick={() => handleLogin(undefined, 'user@castellum.se')} disabled={isLoading}>Drifttekniker</Button>
                <Button variant="outline" size="sm" onClick={() => handleLogin(undefined, 'admin@castellum.se')} disabled={isLoading}>Admin</Button>
              </div>
            </CardFooter>
          </Card>
        </div>
      </main>

      <footer className="py-8 border-t bg-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2024 Castellum Fastigheter AB. Driftkartan v1.0.1</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Support</a>
            <a href="#" className="hover:text-primary transition-colors">Instruktioner</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
