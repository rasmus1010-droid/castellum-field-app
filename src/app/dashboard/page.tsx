"use client";

import { mockProperties, mockQuizzes, mockUser } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Building2, GraduationCap, AlertTriangle, ChevronRight, FileText, CheckCircle2, BookOpen } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function DashboardPage() {
  const assignedProps = mockProperties.filter(p => mockUser.assignedProperties.includes(p.id));

  return (
    <div className="space-y-8 pb-12">
      {/* Välkomstsektion */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-headline font-bold text-primary tracking-tight">Välkommen tillbaka, {mockUser.name.split(' ')[0]}</h1>
          <p className="text-lg text-muted-foreground mt-1">Här är en översikt av dina fastigheter och aktuella utbildningar.</p>
        </div>
        <Button 
          asChild 
          className="bg-accent hover:bg-accent/90 text-white font-bold px-8 h-12 shadow-lg hover:shadow-xl transition-all"
        >
          <a href="https://www.castellum.se/hyresgastservice/felanmalan/" target="_blank" rel="noopener noreferrer">
            Ny Felanmälan
          </a>
        </Button>
      </div>

      {/* Kritiska Notiser */}
      <div className="bg-destructive/10 border border-destructive/20 p-4 rounded-xl flex items-center gap-4 text-destructive">
        <AlertTriangle className="h-6 w-6 shrink-0" />
        <p className="font-semibold text-sm">Du har 2 brådskande ärenden i Kopparholmen som kräver åtgärd.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Fastighetssektion */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-headline font-bold text-primary">Mina Fastigheter</h2>
            <Link href="/dashboard/properties" className="text-sm font-semibold text-accent hover:underline flex items-center gap-1">
              Visa alla <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4">
            {assignedProps.map(prop => (
              <Link key={prop.id} href={`/dashboard/properties/${prop.id}`}>
                <Card className="hover:shadow-md transition-all cursor-pointer overflow-hidden border-none ring-1 ring-border group bg-white">
                  <div className="flex h-32">
                    <div className="w-40 relative overflow-hidden shrink-0">
                      <Image 
                        src={prop.thumbnail} 
                        alt={prop.name} 
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        data-ai-hint="property building"
                      />
                    </div>
                    <CardContent className="flex-1 p-5 flex flex-col justify-center">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-lg text-primary group-hover:text-accent transition-colors">{prop.name}</h3>
                          <p className="text-sm text-muted-foreground">{prop.address}</p>
                        </div>
                        {prop.activeTasks && prop.activeTasks > 0 && (
                          <span className="bg-destructive/10 text-destructive text-[10px] font-bold px-2 py-1 rounded uppercase">
                            {prop.activeTasks} Ärenden
                          </span>
                        )}
                      </div>
                      <div className="mt-3 flex gap-3">
                        <span className="text-[10px] bg-muted px-2 py-1 rounded-sm uppercase font-bold text-muted-foreground">
                          {prop.floorPlans.length} Våningsplan
                        </span>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Utbildningssektion */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <h2 className="text-2xl font-headline font-bold text-primary">Rekommenderad Utbildning</h2>
              <div className="flex items-center gap-2 mt-1 text-accent font-medium text-sm">
                <CheckCircle2 className="h-4 w-4" />
                12 genomförda utbildningar totalt
              </div>
            </div>
            <Link href="/dashboard/quizzes" className="text-sm font-semibold text-accent hover:underline flex items-center gap-1">
              Alla kurser <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {mockQuizzes.map(quiz => (
              <Card key={quiz.id} className="border-none ring-1 ring-border border-l-4 border-l-accent overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl text-primary">{quiz.title}</CardTitle>
                      <CardDescription className="mt-1 text-sm">{quiz.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-muted/30 p-4 gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground uppercase font-bold tracking-wider">
                      <FileText className="h-4 w-4" />
                      {quiz.questions.length > 0 ? `${quiz.questions.length} frågor` : "Info-material"}
                    </div>
                  </div>
                  <div className="flex gap-2 w-full sm:w-auto">
                    <Button variant="outline" size="sm" className="flex-1 sm:flex-none gap-2 text-primary border-primary/20 hover:bg-primary/5">
                      <BookOpen className="h-4 w-4" />
                      Allt om brand
                    </Button>
                    <Button variant="default" size="sm" asChild className="flex-1 sm:flex-none bg-primary hover:bg-primary/90 text-white font-bold">
                      <Link href={`/dashboard/quizzes/${quiz.id}`}>Starta Quiz</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}