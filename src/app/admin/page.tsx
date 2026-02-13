"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Building2, Users, GraduationCap, Loader2, Phone, Database, UserPlus } from 'lucide-react';
import { mockProperties, mockEmployees } from '@/lib/mock-data';
import { useFirestore, useUser } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function AdminDashboard() {
  const [isSeedingProperties, setIsSeedingProperties] = useState(false);
  const [isSeedingUsers, setIsSeedingUsers] = useState(false);
  
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();

  const handleSeedProperties = async () => {
    if (!db || !user) return;
    setIsSeedingProperties(true);
    try {
      for (const prop of mockProperties) {
        await setDoc(doc(db, 'properties', prop.id), {
          ...prop,
          updatedAt: new Date().toISOString(),
          createdBy: user.uid
        }, { merge: true });
      }
      toast({
        title: "Fastigheter tillagda!",
        description: `${mockProperties.length} fastigheter har importerats till databasen.`,
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Ett fel uppstod",
        description: "Kunde inte importera fastigheter.",
      });
    } finally {
      setIsSeedingProperties(false);
    }
  };

  const handleSeedUsers = async () => {
    if (!db || !user) return;
    setIsSeedingUsers(true);
    try {
      for (const emp of mockEmployees) {
        // Generate a random 6-digit password for seeded users
        const password = Math.floor(100000 + Math.random() * 900000).toString();
        await setDoc(doc(db, 'users', emp.id), {
          ...emp,
          password: password,
          updatedAt: new Date().toISOString(),
          createdBy: user.uid
        }, { merge: true });
      }
      toast({
        title: "Användare tillagda!",
        description: `${mockEmployees.length} användarprofiler har importerats till databasen.`,
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Ett fel uppstod",
        description: "Kunde inte importera användare.",
      });
    } finally {
      setIsSeedingUsers(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">Systemadministration</h1>
          <p className="text-muted-foreground">Hantera fastigheter, personal och underentreprenörer.</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={handleSeedUsers} 
            disabled={isSeedingUsers || isUserLoading}
            className="gap-2 border-primary text-primary hover:bg-primary/5"
          >
            {isSeedingUsers ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
            Seed Användare ({mockEmployees.length})
          </Button>
          <Button 
            variant="outline" 
            onClick={handleSeedProperties} 
            disabled={isSeedingProperties || isUserLoading}
            className="gap-2 border-accent text-accent hover:bg-accent/5"
          >
            {isSeedingProperties ? <Loader2 className="h-4 w-4 animate-spin" /> : <Database className="h-4 w-4" />}
            Seed Fastigheter ({mockProperties.length})
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
              <CardDescription>Hantera personal och deras roller.</CardDescription>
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
          <Link href="/admin/quizzes">
            <CardHeader>
              <GraduationCap className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Utbildningar</CardTitle>
              <CardDescription>Skapa quiz och kursmaterial.</CardDescription>
            </CardHeader>
          </Link>
        </Card>
      </div>
    </div>
  );
}
