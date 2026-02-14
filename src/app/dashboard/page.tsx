"use client";

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Building2, ChevronRight, GraduationCap, Loader2, MapPin, Zap, Wind, Thermometer, ShieldAlert, Settings, ShieldCheck, Info } from 'lucide-react';
import { useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { doc, collection } from 'firebase/firestore';
import Link from 'next/link';
import Image from 'next/image';

const iconMap: Record<string, any> = {
  'El': Zap,
  'Ventilation': Wind,
  'Värme': Thermometer,
  'Byggnad': ShieldAlert,
  'Automation': Settings,
  'Säkerhet': ShieldCheck,
  'VVS': Thermometer
};

export default function DashboardPage() {
  const { user, isUserLoading: isAuthLoading } = useUser();
  const db = useFirestore();

  // 1. Hämta inloggnings-sessionen
  const sessionRef = useMemoFirebase(() => (db && user) ? doc(db, 'users', user.uid) : null, [db, user]);
  const { data: sessionData, isLoading: isSessionLoading } = useDoc(sessionRef);

  // 2. Hämta Master-profilen
  const masterId = sessionData?.masterId;
  const profileRef = useMemoFirebase(() => (db && masterId) ? doc(db, 'users', masterId) : null, [db, masterId]);
  const { data: profile, isLoading: isProfileLoading } = useDoc(profileRef);

  // 3. Hämta all data för dashboarden
  const propertiesQuery = useMemoFirebase(() => db ? collection(db, 'properties') : null, [db]);
  const { data: allProperties, isLoading: isPropertiesLoading } = useCollection(propertiesQuery);

  const installationsQuery = useMemoFirebase(() => db ? collection(db, 'installations') : null, [db]);
  const { data: installations, isLoading: isInstLoading } = useCollection(installationsQuery);

  const quizzesQuery = useMemoFirebase(() => db ? collection(db, 'quizzes') : null, [db]);
  const { data: allQuizzes, isLoading: isQuizzesLoading } = useCollection(quizzesQuery);

  const assignedProps = useMemo(() => {
    if (!allProperties || !profile?.assignedProperties) return [];
    return allProperties.filter(p => profile.assignedProperties.includes(p.id));
  }, [allProperties, profile]);

  const isLoading = isAuthLoading || isSessionLoading || isProfileLoading || isPropertiesLoading || isQuizzesLoading || isInstLoading;

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-muted-foreground animate-pulse">Laddar din dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-12 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-headline font-bold text-primary tracking-tight">
            Välkommen, {profile?.name?.split(' ')[0] || sessionData?.name?.split(' ')[0] || 'vän'}
          </h1>
          <p className="text-lg text-muted-foreground mt-1">Här är dina tilldelade fastigheter och aktuella utbildningar.</p>
        </div>
        <div className="flex gap-3">
          <Button 
            asChild 
            className="bg-[#008766] hover:bg-[#008766]/90 text-white font-bold px-8 h-12 shadow-lg hover:shadow-xl transition-all"
          >
            <a href="https://www.castellum.se/hyresgastservice/felanmalan/" target="_blank" rel="noopener noreferrer">
              Skapa ny felanmälan
            </a>
          </Button>
        </div>
      </div>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-headline font-bold text-primary">Mina Fastigheter ({assignedProps.length})</h2>
          <Link href="/dashboard/properties" className="text-sm font-semibold text-[#008766] hover:underline flex items-center gap-1">
            Visa alla <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {assignedProps.length === 0 ? (
            <div className="col-span-full p-12 border-2 border-dashed rounded-xl text-center space-y-3 bg-muted/20">
              <Building2 className="h-12 w-12 text-muted-foreground mx-auto" />
              <p className="text-muted-foreground font-medium">Inga fastigheter har tilldelats dig än.</p>
              <p className="text-xs text-muted-foreground">Kontakta din administratör för att få access till dina objekt.</p>
            </div>
          ) : (
            assignedProps.slice(0, 3).map(prop => {
              const hasManualThumbnail = prop.thumbnail && (prop.thumbnail.startsWith('http') || prop.thumbnail.startsWith('data:'));
              const imageUrl = hasManualThumbnail ? prop.thumbnail : `https://picsum.photos/seed/${prop.id}/600/400`;

              return (
                <Link key={prop.id} href={`/dashboard/properties/${prop.id}`}>
                  <Card className="hover:shadow-md transition-all cursor-pointer overflow-hidden border-none ring-1 ring-border group bg-white h-full flex flex-col">
                    <div className="h-40 relative overflow-hidden shrink-0 bg-muted">
                      <Image 
                        src={imageUrl} 
                        alt={prop.name} 
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        unoptimized={imageUrl.startsWith('data:')}
                      />
                    </div>
                    <CardContent className="flex-1 p-5 flex flex-col justify-center">
                      <h3 className="font-bold text-lg text-primary group-hover:text-[#008766] transition-colors">{prop.name}</h3>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {prop.address}, {prop.city}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })
          )}
        </div>
      </section>

      <section className="space-y-6 pt-4">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <h2 className="text-2xl font-headline font-bold text-primary">Utbildningar och Quiz</h2>
            <p className="text-muted-foreground text-sm mt-1">Håll dig uppdaterad på fastighetens tekniska system.</p>
          </div>
          <Link href="/dashboard/installations" className="text-sm font-semibold text-[#008766] hover:underline flex items-center gap-1">
            Visa biblioteket <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(installations || []).slice(0, 6).sort((a, b) => a.title.localeCompare(b.title)).map((inst) => {
            const Icon = iconMap[inst.category] || Info;
            const relatedQuiz = allQuizzes?.find(q => q.installationId === inst.id);

            return (
              <Card key={inst.id} className="group hover:shadow-lg transition-all border-none ring-1 ring-border bg-white overflow-hidden flex flex-col">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between mb-3">
                    <div className="bg-primary/5 px-2.5 py-1 rounded-md text-[10px] font-bold text-primary uppercase flex items-center gap-1.5 border border-primary/10">
                      <Icon className="h-3 w-3" />
                      {inst.category}
                    </div>
                  </div>
                  <CardTitle className="text-xl text-primary font-headline">{inst.title}</CardTitle>
                  <CardDescription className="line-clamp-2 min-h-[3rem] mt-2">{inst.description}</CardDescription>
                </CardHeader>
                <CardFooter className="pt-4 border-t bg-muted/5 grid grid-cols-2 gap-3 p-4">
                  <Button variant="outline" size="sm" asChild className="w-full gap-2 border-primary/20 hover:bg-primary hover:text-white transition-all">
                    <Link href={`/dashboard/installations/${inst.id}`}>
                      <Info className="h-4 w-4" />
                      Info
                    </Link>
                  </Button>
                  <Button 
                    variant="default" 
                    size="sm" 
                    asChild 
                    className="w-full gap-2 bg-accent hover:bg-accent/90 font-bold shadow-sm"
                    disabled={!relatedQuiz}
                  >
                    <Link href={relatedQuiz ? `/dashboard/quizzes/${relatedQuiz.id}` : '#'}>
                      <GraduationCap className="h-4 w-4" />
                      Quiz
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
