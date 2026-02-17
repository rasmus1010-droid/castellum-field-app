
"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Building2, Users, GraduationCap, Loader2, Phone, Database, UserPlus, Settings, Zap, AlertCircle } from 'lucide-react';
import { useFirestore, useUser, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AdminDashboard() {
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const profileRef = useMemoFirebase(() => (db && user) ? doc(db, 'users', user.uid) : null, [db, user]);
  const { data: profile, isLoading: isProfileLoading } = useDoc(profileRef);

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
        <Card className="hover:border-accent transition-all cursor-pointer shadow-sm border-accent/20 bg-accent/5" asChild>
          <Link href="/admin/common-faults">
            <CardHeader>
              <AlertCircle className="h-8 w-8 text-accent mb-2" />
              <CardTitle>Vanliga fel & åtgärder</CardTitle>
              <CardDescription>Hantera biblioteket för felavhjälpning.</CardDescription>
            </CardHeader>
          </Link>
        </Card>
      </div>
    </div>
  );
}
