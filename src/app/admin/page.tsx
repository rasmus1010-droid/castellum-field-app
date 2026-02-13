
"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Building2, Users, GraduationCap, Loader2, Phone, Database, UserPlus, Settings, Zap, DownloadCloud } from 'lucide-react';
import { mockProperties, mockEmployees, mockInstallations, mockQuizzes } from '@/lib/mock-data';
import { useFirestore, useUser, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AdminDashboard() {
  const [isSeedingProperties, setIsSeedingProperties] = useState(false);
  const [isSeedingUsers, setIsSeedingUsers] = useState(false);
  const [isSeedingContent, setIsSeedingContent] = useState(false);
  
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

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
      title: "Fastighetsregistret uppdateras",
      description: `${mockProperties.length} fastigheter importeras nu till databasen.`,
    });
    setTimeout(() => setIsSeedingProperties(false), 2000);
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
      title: "Användarlistan uppdateras",
      description: `${mockEmployees.length} profiler importeras med slumpade lösenord.`,
    });
    setTimeout(() => setIsSeedingUsers(false), 2000);
  };

  const handleSeedContent = () => {
    if (!db || !user) return;
    setIsSeedingContent(true);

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
      title: "Innehåll uppdateras",
      description: "Installationer och Quiz-material importeras nu.",
    });
    setTimeout(() => setIsSeedingContent(false), 2000);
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
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">Systemadministration</h1>
          <p className="text-muted-foreground">Hantera systemets grunddata och inställningar.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button 
            variant="outline" 
            onClick={handleSeedUsers} 
            disabled={isSeedingUsers}
            className="gap-2 border-primary/20 hover:bg-primary/5"
          >
            {isSeedingUsers ? <Loader2 className="h-4 w-4 animate-spin" /> : <DownloadCloud className="h-4 w-4" />}
            Importera Användarlista
          </Button>
          <Button 
            variant="outline" 
            onClick={handleSeedProperties} 
            disabled={isSeedingProperties}
            className="gap-2 border-primary/20 hover:bg-primary/5"
          >
            {isSeedingProperties ? <Loader2 className="h-4 w-4 animate-spin" /> : <DownloadCloud className="h-4 w-4" />}
            Importera Fastigheter
          </Button>
          <Button 
            variant="outline" 
            onClick={handleSeedContent} 
            disabled={isSeedingContent}
            className="gap-2 border-primary/20 hover:bg-primary/5"
          >
            {isSeedingContent ? <Loader2 className="h-4 w-4 animate-spin" /> : <DownloadCloud className="h-4 w-4" />}
            Importera Utbildningsmaterial
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="hover:border-accent transition-all cursor-pointer shadow-sm" asChild>
          <Link href="/admin/properties">
            <CardHeader>
              <Building2 className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Fastigheter</CardTitle>
              <CardDescription>Redigera fastighetsregistret, adresser och dokument.</CardDescription>
            </CardHeader>
          </Link>
        </Card>
        <Card className="hover:border-accent transition-all cursor-pointer shadow-sm" asChild>
          <Link href="/admin/users">
            <CardHeader>
              <Users className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Användare</CardTitle>
              <CardDescription>Hantera personal, roller, lösenord och access.</CardDescription>
            </CardHeader>
          </Link>
        </Card>
        <Card className="hover:border-accent transition-all cursor-pointer shadow-sm" asChild>
          <Link href="/admin/ue-contacts">
            <CardHeader>
              <Phone className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Kontaktuppgifter UE</CardTitle>
              <CardDescription>Hantera listor över underentreprenörer.</CardDescription>
            </CardHeader>
          </Link>
        </Card>
        <Card className="hover:border-accent transition-all cursor-pointer shadow-sm" asChild>
          <Link href="/admin/installations">
            <CardHeader>
              <Settings className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Tekniska Installationer</CardTitle>
              <CardDescription>Redigera tekniskt innehåll, bilder och guider.</CardDescription>
            </CardHeader>
          </Link>
        </Card>
        <Card className="hover:border-accent transition-all cursor-pointer shadow-sm" asChild>
          <Link href="/admin/quizzes">
            <CardHeader>
              <GraduationCap className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Quiz & Utbildning</CardTitle>
              <CardDescription>Hantera frågor, svar och förklaringar.</CardDescription>
            </CardHeader>
          </Link>
        </Card>
      </div>
    </div>
  );
}
