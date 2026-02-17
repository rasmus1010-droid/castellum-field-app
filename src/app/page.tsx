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
    if (!isUserLoading && user && db) {
      const checkRoleAndRedirect = async () => {
        const sessionRef = doc(db, 'users', user.uid);
        const sessionSnap = await getDoc(sessionRef);
        
        let role = 'User';
        if (sessionSnap.exists()) {
          role = sessionSnap.data().role || 'User';
        }
        router.push(role === 'Admin' ? '/admin' : '/dashboard');
      };
      checkRoleAndRedirect();
    }
  }, [user, isUserLoading, db, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalEmail = email.toLowerCase().trim();
    if (!finalEmail || !password || !db || !auth) return;
    
    setIsLoading(true);
    
    try {
      // 1. Hitta profil i Firestore (Sök enbart på e-post för att undvika index-krav)
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('email', '==', finalEmail));
      const querySnapshot = await getDocs(q);

      // Filtrera manuellt i koden för att hitta master-profilen (inte teknisk session)
      const masterDoc = querySnapshot.docs.find(doc => !doc.data().isSession);
      
      if (!masterDoc) {
        toast({ title: "Användaren hittades inte", description: "E-postadressen finns inte i registret.", variant: "destructive" });
        setIsLoading(false);
        return;
      }

      const masterData = masterDoc.data();
      const masterId = masterDoc.id;

      // 2. Kontrollera lösenordet mot Firestore (Master-källan)
      if (masterData.password !== password) {
        toast({ title: "Fel lösenord", description: "Lösenordet stämmer inte med registret.", variant: "destructive" });
        setIsLoading(false);
        return;
      }

      // 3. Försök logga in i Firebase Auth
      try {
        await signInWithEmailAndPassword(auth, finalEmail, password);
        
        // Uppdatera brygg-dokumentet vid lyckad inloggning
        await setDoc(doc(db, 'users', auth.currentUser!.uid), {
          masterId: masterId,
          email: finalEmail,
          role: masterData.role || 'User',
          name: masterData.name || '',
          isSession: true,
          updatedAt: new Date().toISOString()
        }, { merge: true });

      } catch (authError: any) {
        // Om inloggning misslyckas (t.ex. nytt lösenord i Firestore men gammalt i Auth)
        // så skapar vi om kontot automatiskt för att hålla dem synkade
        try {
          const newUserCred = await createUserWithEmailAndPassword(auth, finalEmail, password);
          await setDoc(doc(db, 'users', newUserCred.user.uid), {
            masterId: masterId,
            email: finalEmail,
            role: masterData.role || 'User',
            name: masterData.name || '',
            isSession: true,
            createdAt: new Date().toISOString()
          });
        } catch (createError: any) {
          if (createError.code === 'auth/email-already-in-use') {
            toast({ 
              title: "Inloggningsfel", 
              description: "Kontot finns men lösenordet i inloggningssystemet matchar inte. Kontakta admin för synkronisering.",
              variant: "destructive"
            });
          } else {
            throw createError;
          }
        }
      }
      
      toast({ title: "Välkommen", description: "Du är nu inloggad." });

    } catch (error: any) {
      console.error("Inloggningsfel:", error);
      toast({ title: "Ett fel uppstod", description: "Kunde inte slutföra inloggningen.", variant: "destructive" });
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
          <span className="font-headline font-bold text-2xl text-[#12332e] tracking-tighter uppercase">CASTELLUM FIELD</span>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4">
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl items-center">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-5xl font-headline font-bold text-foreground leading-tight">
              Välkommen till <span className="text-[#12332e]">Castellum Field</span>
            </h1>
            <div className="space-y-4">
              <p className="text-2xl font-bold text-[#12332e] leading-tight">
                Din dagliga resurs för fastighetsdrift
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                Ritningar, jourinstruktioner, utbildning och felguider – för tekniker och medarbetare som håller Castellums fastigheter i bästa skick.
              </p>
            </div>
          </div>

          <Card className="shadow-xl border-none ring-1 ring-border bg-white w-full max-w-md mx-auto">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl font-headline font-bold text-[#12332e]">Logga in</CardTitle>
              <CardDescription>Logga in med dina registeruppgifter.</CardDescription>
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
                    placeholder="Ditt lösenord"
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
