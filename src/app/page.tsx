
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth, useFirestore } from '@/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

export default function LandingPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const auth = useAuth();
  const db = useFirestore();
  const { toast } = useToast();

  const handleLogin = async (e?: React.FormEvent, overrideEmail?: string) => {
    if (e) e.preventDefault();
    const finalEmail = (overrideEmail || email).toLowerCase().trim();
    const finalPassword = overrideEmail ? 'password' : password;
    
    if (!finalEmail || !finalPassword) return;
    
    setIsLoading(true);
    
    try {
      if (!db) throw new Error("Databasen är inte tillgänglig.");

      // Steg 1: Tvinga persistent session så UID förblir stabilt över flikar/omladdningar
      await setPersistence(auth, browserLocalPersistence);

      let userCredential;
      try {
        // Försök logga in befintlig användare
        userCredential = await signInWithEmailAndPassword(auth, finalEmail, finalPassword);
      } catch (authError: any) {
        // Om användaren inte finns, skapa kontot automatiskt (för demo-smidighet)
        if (authError.code === 'auth/user-not-found' || authError.code === 'auth/invalid-credential') {
          userCredential = await createUserWithEmailAndPassword(auth, finalEmail, finalPassword);
        } else {
          throw authError;
        }
      }

      const uid = userCredential.user.uid;
      console.log("Inloggad UID:", uid); // Logga för att bekräfta stabilitet

      // Bestäm roll baserat på e-post
      const isAdmin = finalEmail === 'admin@castellum.se' || finalEmail.includes('rasmus.persson');
      const role = isAdmin ? 'Admin' : 'User';

      // Uppdatera profil i Firestore utan att skriva över befintliga fält (som assignedProperties)
      await setDoc(doc(db, 'users', uid), {
        email: finalEmail,
        role: role,
        name: finalEmail.split('@')[0],
        isSession: false,
        masterId: uid,
        updatedAt: new Date().toISOString()
      }, { merge: true });

      // Skicka användaren till rätt dashboard
      router.push(role === 'Admin' ? '/admin' : '/dashboard');
      
    } catch (error: any) {
      console.error("Inloggningsfel:", error);
      toast({
        title: "Inloggning misslyckades",
        description: error.message || "Kontrollera dina uppgifter och försök igen.",
        variant: "destructive"
      });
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
              Driftkartan är Castellums portal för teknisk dokumentation, interaktiva ritningar och utbildning.
            </p>
          </div>

          <Card className="shadow-xl border-none ring-1 ring-border bg-white">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl font-headline font-bold text-[#12332e]">Logga in</CardTitle>
              <CardDescription>
                Använd din Castellum-e-post för att fortsätta.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={(e) => handleLogin(e)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[#12332e] font-semibold">E-post</Label>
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
                  <Label htmlFor="password" className="text-[#12332e] font-semibold">Lösenord</Label>
                  <Input 
                    id="password" 
                    type="password" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button type="submit" className="w-full bg-[#12332e] hover:bg-[#12332e]/90" disabled={isLoading}>
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Logga in"}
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
                  <span className="bg-white px-2 text-muted-foreground">Snabbval för demo</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 w-full">
                <Button variant="outline" size="sm" onClick={() => handleLogin(undefined, 'user@castellum.se')} disabled={isLoading}>Tekniker</Button>
                <Button variant="outline" size="sm" onClick={() => handleLogin(undefined, 'rasmus.persson@castellum.se')} disabled={isLoading}>Rasmus (Admin)</Button>
              </div>
            </CardFooter>
          </Card>
        </div>
      </main>

      <footer className="py-8 border-t bg-white mt-auto">
        <div className="container mx-auto px-4 text-sm text-muted-foreground text-center">
          <p>© 2024 Castellum Fastigheter AB. Driftkartan v1.0.4</p>
        </div>
      </footer>
    </div>
  );
}
