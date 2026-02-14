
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
import { doc, getDoc, collection, query, where, getDocs, setDoc } from 'firebase/firestore';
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
        
        let role = 'User';
        if (docSnap.exists()) {
          role = docSnap.data().role || 'User';
        }
        
        router.push(role === 'Admin' ? '/admin' : '/dashboard');
      };
      checkRole();
    }
  }, [user, isUserLoading, db, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalEmail = email.toLowerCase().trim();
    const finalPassword = password;
    
    if (!finalEmail || !finalPassword || !db) return;
    
    setIsLoading(true);
    
    try {
      // 1. Sök i Firestore efter användaren i det befintliga registret
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('email', '==', finalEmail));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        toast({
          title: "Användaren hittades inte",
          description: "E-postadressen finns inte i systemregistret.",
          variant: "destructive"
        });
        setIsLoading(false);
        return;
      }

      const masterDoc = querySnapshot.docs[0];
      const masterData = masterDoc.data();
      const masterId = masterDoc.id; // t.ex. "u_rasmus"

      // 2. Kontrollera lösenordet mot Firestore-dokumentet (enligt din bild)
      if (masterData.password !== finalPassword) {
        toast({
          title: "Fel lösenord",
          description: "Lösenordet stämmer inte med registret.",
          variant: "destructive"
        });
        setIsLoading(false);
        return;
      }

      // 3. Försök logga in i Firebase Auth
      try {
        await signInWithEmailAndPassword(auth, finalEmail, finalPassword);
      } catch (authError: any) {
        // Om användaren finns i Firestore men inte i Auth, skapa kontot nu (Provisioning)
        if (authError.code === 'auth/user-not-found' || authError.code === 'auth/invalid-credential') {
          console.log("Skapar Auth-konto för befintlig registeranvändare...");
          const newUserCred = await createUserWithEmailAndPassword(auth, finalEmail, finalPassword);
          
          // Skapa en sessions-koppling i Firestore för det nya stabila UID:t
          await setDoc(doc(db, 'users', newUserCred.user.uid), {
            masterId: masterId,
            email: finalEmail,
            role: masterData.role || 'User',
            name: masterData.name || '',
            isSession: true,
            createdAt: new Date().toISOString()
          });
        } else {
          throw authError;
        }
      }
      
      toast({
        title: "Inloggning lyckades",
        description: "Välkommen till Driftkartan.",
      });

    } catch (error: any) {
      console.warn("Systemfel vid inloggning:", error.code);
      toast({
        title: "Inloggning misslyckades",
        description: "Ett tekniskt fel uppstod. Försök igen senare.",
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
              <CardDescription>Använd dina inloggningsuppgifter från registret.</CardDescription>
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
                    placeholder="Ditt registerlösenord"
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
              <div className="mt-4 text-center">
                <p className="text-xs text-muted-foreground">
                  Inloggning sker mot det centrala fastighetsregistret.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
