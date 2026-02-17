
"use client";

import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Zap, Wind, Thermometer, ShieldAlert, Settings, ShieldCheck, Info, Loader2, GraduationCap } from 'lucide-react';
import Link from 'next/link';

const iconMap: Record<string, any> = {
  'El': Zap,
  'Ventilation': Wind,
  'Värme': Thermometer,
  'Byggnad': ShieldAlert,
  'Automation': Settings,
  'Säkerhet': ShieldCheck,
  'VVS': Thermometer
};

export default function InstallationsPage() {
  const db = useFirestore();
  
  const installationsQuery = useMemoFirebase(() => db ? collection(db, 'installations') : null, [db]);
  const { data: installations, isLoading: isInstLoading } = useCollection(installationsQuery);

  const quizzesQuery = useMemoFirebase(() => db ? collection(db, 'quizzes') : null, [db]);
  const { data: quizzes, isLoading: isQuizzesLoading } = useCollection(quizzesQuery);

  const isLoading = isInstLoading || isQuizzesLoading;

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-muted-foreground font-medium animate-pulse">Hämtar teknikbiblioteket...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">Tekniska Installationer</h1>
        <p className="text-muted-foreground mt-1">Här samlas allt du behöver veta om värme, kyla, ventilation, el, brandskydd och andra installationer – allt för att du ska kunna hålla Castellums kommersiella lokaler i bästa skick.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(installations || []).sort((a, b) => a.title.localeCompare(b.title)).map((inst) => {
          const Icon = iconMap[inst.category] || Info;
          const relatedQuiz = quizzes?.find(q => q.installationId === inst.id);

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
                <CardDescription className="line-clamp-3 min-h-[4.5rem] mt-2">{inst.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1" />
              <CardFooter className="pt-4 border-t bg-muted/5 grid grid-cols-2 gap-3 p-4">
                <Button variant="outline" size="sm" asChild className="w-full gap-2 border-primary/20 hover:bg-primary hover:text-white transition-all">
                  <Link href={`/dashboard/installations/${inst.id}`}>
                    <Info className="h-4 w-4" />
                    Visa info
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
                    Starta quiz
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
