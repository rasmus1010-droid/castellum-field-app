"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Building2, Users, GraduationCap, Loader2, Phone, Database, UserPlus, Settings, Zap } from 'lucide-react';
import { mockProperties, mockEmployees, mockInstallations, mockQuizzes } from '@/lib/mock-data';
import { useFirestore, useUser, useDoc, useMemoFirebase } from '@/firebase';
import { doc, collection } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AdminDashboard() {
  const [isSeedingProperties, setIsSeedingProperties] = useState(false);
  const [isSeedingUsers, setIsSeedingUsers] = useState(false);
  const [isSeedingInstallations, setIsSeedingInstallations] = useState(false);
  
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  // Hämta admin-profilen för att säkerställa behörighet i UI
  const profileRef = useMemoFirebase(() => (db && user) ? doc(db, 'users', user.uid) : null, [db, user]);
  const { data: profile, isLoading: isProfileLoading } = useDoc(profileRef);

  const handleSeedProperties = () => {
    if (!db || !user) return;
    setIsSeedingProperties(true);
    
    mockProperties.forEach((prop) => {
      setDocumentNonBlocking(doc(db, 'properties', prop.id), {
        ...prop,
        updatedAt: new Date().toISOString(),
        createdBy: user.uid
      }, { merge: true });
    });

    toast({
      title: "Fastigheter läggs till",
      description: `${mockProperties.length} fastigheter håller på att importeras.`,
    });
    setIsSeedingProperties(false);
  };

  const handleSeedUsers = () => {
    if (!db || !user) return;
    setIsSeedingUsers(true);
    
    mockEmployees.forEach((emp) => {
      const password = emp.password || Math.floor(100000 + Math.random() * 900000).toString();
      setDocumentNonBlocking(doc(db, 'users', emp.id), {
        ...emp,
        password: password,
        updatedAt: new Date().toISOString(),
        createdBy: user.uid
      }, { merge: true });
    });

    toast({
      title: "Användare läggs till",
      description: `${mockEmployees.length} profiler håller på att importeras.`,
    });
    setIsSeedingUsers(false);
  };

  const handleSeedContent = () => {
    if (!db || !user) return;
    setIsSeedingInstallations(true);

    mockInstallations.forEach((inst) => {
      setDocumentNonBlocking(doc(db, 'installations', inst.id), {
        ...inst,
        updatedAt: new Date().toISOString()
      }, { merge: true });
    });

    mockQuizzes.forEach((quiz) => {
      setDocumentNonBlocking(doc(db, 'quizzes', quiz.id), {
        ...quiz,
        updatedAt: new Date().toISOString()
      }, { merge: true });
    });

    toast({
      title: "Innehåll läggs till",
      description: "Installationer och Quiz håller på att importeras.",
    });
    setIsSeedingInstallations(false);
  };

  const isLoading = isUserLoading || isProfileLoading;

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-muted-foreground animate-pulse">Laddar adminpanel...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">Systemadministration</h1>
          <p className="text-muted-foreground">Hantera fastigheter, personal, installationer och utbildning.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button 
            variant="outline" 
            onClick={handleSeedUsers} 
            disabled={isSeedingUsers}
            className="gap-2 border-primary text-primary hover:bg-primary/5"
          >
            {isSeedingUsers ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
            Seed Användare ({mockEmployees.length})
          </Button>
          <Button 
            variant="outline" 
            onClick={handleSeedProperties} 
            disabled={isSeedingProperties}
            className="gap-2 border-accent text-accent hover:bg-accent/5"
          >
            {isSeedingProperties ? <Loader2 className="h-4 w-4 animate-spin" /> : <Database className="h-4 w-4" />}
            Seed Fastigheter ({mockProperties.length})
          </Button>
          <Button 
            variant="outline" 
            onClick={handleSeedContent} 
            disabled={isSeedingInstallations}
            className="gap-2 border-primary text-primary hover:bg-primary/5"
          >
            {isSeedingInstallations ? <Loader2 className="h-4 w-4 animate-spin" /> : <Zap className="h-4 w-4" />}
            Seed Innehåll
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="hover:border-accent transition-colors cursor-pointer" asChild>
          <Link href="/admin/properties">
            <CardHeader>
              <Building2 className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Fastigheter</CardTitle>
              <CardDescription>Hantera fastighetsregistret och adresser.</CardDescription>
            </CardHeader>
          </Link>
        </Card>
        <Card className="hover:border-accent transition-colors cursor-pointer" asChild>
          <Link href="/admin/users">
            <CardHeader>
              <Users className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Användare</CardTitle>
              <CardDescription>Hantera personal, lösenord och roller.</CardDescription>
            </CardHeader>
          </Link>
        </Card>
        <Card className="hover:border-accent transition-colors cursor-pointer" asChild>
          <Link href="/admin/ue-contacts">
            <CardHeader>
              <Phone className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Kontaktuppgifter UE</CardTitle>
              <CardDescription>Hantera listor för underentreprenörer.</CardDescription>
            </CardHeader>
          </Link>
        </Card>
        <Card className="hover:border-accent transition-colors cursor-pointer" asChild>
          <Link href="/admin/installations">
            <CardHeader>
              <Settings className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Tekniska Installationer</CardTitle>
              <CardDescription>Hantera tekniskt innehåll och guider.</CardDescription>
            </CardHeader>
          </Link>
        </Card>
        <Card className="hover:border-accent transition-colors cursor-pointer" asChild>
          <Link href="/admin/quizzes">
            <CardHeader>
              <GraduationCap className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Quiz</CardTitle>
              <CardDescription>Hantera utbildningsmaterial och frågor.</CardDescription>
            </CardHeader>
          </Link>
        </Card>
      </div>
    </div>
  );
}