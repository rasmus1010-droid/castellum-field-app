
"use client";

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Building2, ChevronRight, FileText, CheckCircle2, Loader2, MapPin } from 'lucide-react';
import { useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { doc, collection, query, where } from 'firebase/firestore';
import Link from 'next/link';
import Image from 'next/image';

export default function DashboardPage() {
  const { user, isUserLoading: isAuthLoading } = useUser();
  const db = useFirestore();

  // 1. Hämta session-profilen för att få e-post
  const sessionProfileRef = useMemoFirebase(() => (db && user) ? doc(db, 'users', user.uid) : null, [db, user]);
  const { data: sessionProfile, isLoading: isSessionLoading } = useDoc(sessionProfileRef);

  // 2. Hämta ALLA profiler med denna e-post för att hitta "Master"-profilen (den admin skapat)
  const userQuery = useMemoFirebase(() => 
    (db && sessionProfile?.email) ? query(collection(db, 'users'), where('email', '==', sessionProfile.email)) : null, 
    [db, sessionProfile?.email]
  );
  const { data: userProfiles, isLoading: isUserProfilesLoading } = useCollection(userQuery);
  
  // Identifiera Master-profilen (den som har tilldelade fastigheter eller inte är den anonyma sessionen)
  const masterProfile = useMemo(() => {
    if (!userProfiles || !user) return null;
    return userProfiles.find(p => p.id !== user.uid && p.assignedProperties?.length > 0) 
        || userProfiles.find(p => p.assignedProperties?.length > 0)
        || userProfiles[0];
  }, [userProfiles, user]);

  // 3. Hämta alla fastigheter och utbildningar
  const propertiesQuery = useMemoFirebase(() => db ? collection(db, 'properties') : null, [db]);
  const { data: allProperties, isLoading: isPropertiesLoading } = useCollection(propertiesQuery);

  const quizzesQuery = useMemoFirebase(() => db ? collection(db, 'quizzes') : null, [db]);
  const { data: allQuizzes, isLoading: isQuizzesLoading } = useCollection(quizzesQuery);

  // 4. Filtrera fastigheter baserat på tilldelning
  const assignedProps = useMemo(() => {
    if (!allProperties || !masterProfile?.assignedProperties) return [];
    return allProperties.filter(p => masterProfile.assignedProperties.includes(p.id));
  }, [allProperties, masterProfile]);

  const isLoading = isAuthLoading || isSessionLoading || isUserProfilesLoading || isPropertiesLoading || isQuizzesLoading;

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-muted-foreground animate-pulse">Laddar din personliga dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-headline font-bold text-primary tracking-tight">
            Välkommen, {masterProfile?.name?.split(' ')[0] || 'vän'}
          </h1>
          <p className="text-lg text-muted-foreground mt-1">Här är dina tilldelade fastigheter och aktuella utbildningar.</p>
        </div>
        <Button 
          asChild 
          className="bg-[#008766] hover:bg-[#008766]/90 text-white font-bold px-8 h-12 shadow-lg hover:shadow-xl transition-all"
        >
          <a href="https://www.castellum.se/hyresgastservice/felanmalan/" target="_blank" rel="noopener noreferrer">
            Ny Felanmälan
          </a>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-headline font-bold text-primary">Mina Fastigheter ({assignedProps.length})</h2>
            <Link href="/dashboard/properties" className="text-sm font-semibold text-[#008766] hover:underline flex items-center gap-1">
              Visa alla <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4">
            {assignedProps.length === 0 ? (
              <div className="p-12 border-2 border-dashed rounded-xl text-center space-y-3">
                <Building2 className="h-12 w-12 text-muted-foreground mx-auto" />
                <p className="text-muted-foreground font-medium">Inga fastigheter har tilldelats dig än.</p>
                <p className="text-xs text-muted-foreground">Kontakta din administratör för att få access till dina objekt.</p>
              </div>
            ) : (
              assignedProps.map(prop => (
                <Link key={prop.id} href={`/dashboard/properties/${prop.id}`}>
                  <Card className="hover:shadow-md transition-all cursor-pointer overflow-hidden border-none ring-1 ring-border group bg-white">
                    <div className="flex h-32">
                      <div className="w-40 relative overflow-hidden shrink-0">
                        <Image 
                          src={prop.thumbnail || `https://picsum.photos/seed/${prop.id}/600/400`} 
                          alt={prop.name} 
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <CardContent className="flex-1 p-5 flex flex-col justify-center">
                        <div>
                          <h3 className="font-bold text-lg text-primary group-hover:text-[#008766] transition-colors">{prop.name}</h3>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {prop.address}, {prop.city}
                          </div>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                </Link>
              ))
            )}
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <h2 className="text-2xl font-headline font-bold text-primary">Utbildning & Quiz</h2>
              <div className="flex items-center gap-2 mt-1 text-[#008766] font-medium text-sm">
                <CheckCircle2 className="h-4 w-4" />
                Rekommenderat för dig
              </div>
            </div>
            <Link href="/dashboard/quizzes" className="text-sm font-semibold text-[#008766] hover:underline flex items-center gap-1">
              Alla kurser <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {!allQuizzes || allQuizzes.length === 0 ? (
              <p className="text-sm text-muted-foreground italic">Inga kurser tillgängliga för tillfället.</p>
            ) : (
              allQuizzes.slice(0, 2).map(quiz => (
                <Card key={quiz.id} className="border-none ring-1 ring-border border-l-4 border-l-[#008766] overflow-hidden">
                  <CardHeader className="pb-4">
                    <div>
                      <CardTitle className="text-xl text-primary">{quiz.title}</CardTitle>
                      <CardDescription className="mt-1 text-sm">{quiz.description}</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-muted/30 p-4 gap-4">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground uppercase font-bold tracking-wider">
                      <FileText className="h-4 w-4" />
                      {quiz.questions?.length || 0} frågor
                    </div>
                    <Button variant="default" size="sm" asChild className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white font-bold">
                      <Link href={`/dashboard/quizzes/${quiz.id}`}>Starta Quiz</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
