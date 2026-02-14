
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
import { collection, query, where, getDocs, doc, setDoc } from 'firebase/firestore';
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
    if (!finalEmail) return;
    
    // Använd standardlösenord om det är demo-knapparna, annars det angivna
    const finalPassword = overrideEmail ? 'password' : password;
    
    setIsLoading(true);
    
    try {
      if (!db) throw new Error("Databasen är inte tillgänglig.");

      // 1. Kontrollera om användaren finns i vårt Firestore-register
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('email', '==', finalEmail));
      const querySnapshot = await getDocs(q);
      
      const masterDoc = querySnapshot.docs.find(d => !d.data().isSession);

      if (!masterDoc && finalEmail !== 'admin@castellum.se') {
        throw new Error("Användaren hittades inte i registret. Kontakta admin.");
      }

      const masterProfile = masterDoc ? masterDoc.data() : {
        id: 'admin_master',
        email: 'admin@castellum.se',
        password: 'password',
        role: 'Admin',
        name: 'Systemadministratör'
      };

      // 2. Validera lösenordet mot registret
      if (finalPassword !== masterProfile.password) {
        throw new Error("Fel lösenord.");
      }

      // 3. Aktivera persistent inloggning (Samma UID varje gång)
      await setPersistence(auth, browserLocalPersistence);

      // 4. Logga in eller skapa Auth-konto för att få ett stabilt UID
      let userCredential;
      try {
        userCredential = await signInWithEmailAndPassword(auth, finalEmail, finalPassword);
        console.log("Stabilt inloggad med UID:", userCredential.user.uid);
      } catch (authError: any) {
        if (authError.code === 'auth/user-not-found') {
          // Om användaren finns i registret men inte i Auth, skapa Auth-kontot nu
          userCredential = await createUserWithEmailAndPassword(auth, finalEmail, finalPassword);
          console.log("Nytt Auth-konto skapat med stabilt UID:", userCredential.user.uid);
        } else {
          throw authError;
        }
      }

      const uid = userCredential.user.uid;

      // 5. Uppdatera sessionen i Firestore kopplat till det STABILA UID:t
      await setDoc(doc(db, 'users', uid), {
        role: masterProfile.role,
        name: masterProfile.name,
        email: masterProfile.email,
        masterId: masterDoc ? masterDoc.id : 'admin_master',
        isSession: true,
        updatedAt: new Date().toISOString()
      }, { merge: true });

      // 6. Omdirigera
      router.push(masterProfile.role === 'Admin' ? '/admin' : '/dashboard');
    } catch (error: any) {
      console.error("Inloggningsfel:", error);
      toast({
        title: "Inloggning misslyckades",
        description: error.message || "Ett oväntat fel uppstod.",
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
                  <Label htmlFor="password" className="text-primary font-semibold">Lösenord</Label>
                  <Input 
                    id="password" 
                    type="password" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isLoading}>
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
        </div>
      </footer>
    </div>
  );
}
