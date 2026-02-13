"use client";

import { mockProperties, mockQuizzes, mockUser } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Building2, GraduationCap, AlertTriangle, ChevronRight, FileText, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function DashboardPage() {
  const assignedProps = mockProperties.filter(p => mockUser.assignedProperties.includes(p.id));

  return (
    <div className="space-y-8 pb-12">
      {/* Välkomstsektion */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-headline font-bold text-primary">Välkommen tillbaka, {mockUser.name.split(' ')[0]}</h1>
          <p className="text-lg text-muted-foreground mt-1">Här är en översikt av dina fastigheter och aktuella uppgifter.</p>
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
        <p className="font-semibold">Du har 2 brådskande ärenden i Kopparholmen som kräver åtgärd.</p>
      </div>

      {/* Översiktskort */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/dashboard/properties">
          <Card className="hover:shadow-md transition-all cursor-pointer border-none ring-1 ring-border group">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground group-hover:text-primary">Assignerade Fastigheter</CardTitle>
              <Building2 className="h-5 w-5 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{assignedProps.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Aktiva bevakningar</p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/dashboard/quizzes">
          <Card className="hover:shadow-md transition-all cursor-pointer border-none ring-1 ring-border group">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground group-hover:text-primary">Genomförda Utbildningar</CardTitle>
              <GraduationCap className="h-5 w-5 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">12</div>
              <p className="text-xs text-muted-foreground mt-1">3 återstår för certifiering</p>
            </CardContent>
          </Card>
        </Link>
        <Card className="border-none ring-1 ring-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Aktiva Ärenden</CardTitle>
            <AlertTriangle className="h-5 w-5 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">4</div>
            <p className="text-xs text-destructive font-medium mt-1">2 brådskande prioritet</p>
          </CardContent>
        </Card>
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
            <h2 className="text-2xl font-headline font-bold text-primary">Rekommenderad Utbildning</h2>
            <Link href="/dashboard/quizzes" className="text-sm font-semibold text-accent hover:underline flex items-center gap-1">
              Alla kurser <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {mockQuizzes.map(quiz => (
              <Card key={quiz.id} className="border-none ring-1 ring-border border-l-4 border-l-accent overflow-hidden">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl text-primary">{quiz.title}</CardTitle>
                      <CardDescription className="mt-1">{quiz.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex justify-between items-center bg-muted/30 p-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <FileText className="h-4 w-4" />
                      {quiz.questions.length} frågor
                    </div>
                    {quiz.progress !== undefined && (
                      <div className="flex items-center gap-1 text-sm text-accent font-medium">
                        <CheckCircle2 className="h-4 w-4" />
                        {quiz.progress}% klart
                      </div>
                    )}
                  </div>
                  <Button variant="default" size="sm" asChild className="bg-primary hover:bg-primary/90">
                    <Link href={`/dashboard/quizzes/${quiz.id}`}>Starta Quiz</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}