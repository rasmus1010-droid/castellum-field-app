"use client";

import { mockInstallations, mockQuizzes } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Zap, Wind, Thermometer, ShieldAlert, Settings, ShieldCheck, Info, Play } from 'lucide-react';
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

export default function InstallationsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">Tekniska Installationer</h1>
        <p className="text-muted-foreground">Översikt över fastighetsteknik för kommersiella lokaler (kontor, butik, lager).</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockInstallations.map((inst) => {
          const Icon = iconMap[inst.category] || Info;
          const relatedQuiz = mockQuizzes.find(q => q.installationId === inst.id || q.title.toLowerCase().includes(inst.title.toLowerCase()));

          return (
            <Card key={inst.id} className="group hover:shadow-lg transition-all border-none ring-1 ring-border bg-white overflow-hidden flex flex-col">
              <div className="h-40 relative bg-muted overflow-hidden">
                {inst.image ? (
                  <Image src={inst.image} alt={inst.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary/5">
                    <Icon className="h-12 w-12 text-primary/20" />
                  </div>
                )}
                <div className="absolute top-3 left-3">
                  <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold text-primary uppercase flex items-center gap-1 shadow-sm">
                    <Icon className="h-3 w-3" />
                    {inst.category}
                  </div>
                </div>
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-xl text-primary">{inst.title}</CardTitle>
                <CardDescription className="line-clamp-2">{inst.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1" />
              <CardFooter className="gap-2 pt-4 bg-muted/30">
                <Button variant="outline" size="sm" asChild className="flex-1 gap-1 border-primary/20">
                  <Link href={`/dashboard/installations/${inst.id}`}>
                    <Info className="h-4 w-4" />
                    Mer Info
                  </Link>
                </Button>
                {relatedQuiz && (
                  <Button size="sm" asChild className="flex-1 gap-1 bg-accent hover:bg-accent/90">
                    <Link href={`/dashboard/quizzes/${relatedQuiz.id}`}>
                      <Play className="h-4 w-4" />
                      Starta Quiz
                    </Link>
                  </Button>
                )}
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
