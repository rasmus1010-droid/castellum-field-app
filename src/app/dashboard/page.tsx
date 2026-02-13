
"use client";

import { mockProperties, mockQuizzes, mockUser } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Building2, GraduationCap, Clock, ChevronRight, FileText } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const assignedProps = mockProperties.filter(p => mockUser.assignedProperties.includes(p.id));

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary">Välkommen tillbaka, {mockUser.name.split(' ')[0]}</h1>
          <p className="text-muted-foreground">Här är en översikt av dina fastigheter och uppgifter.</p>
        </div>
        <div className="flex gap-2">
          <Button className="bg-primary hover:bg-primary/90">Ny Felanmälan</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Assignerade Fastigheter</CardTitle>
            <Building2 className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{assignedProps.length}</div>
            <p className="text-xs text-muted-foreground">+0 från förra månaden</p>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Genomförda Utbildningar</CardTitle>
            <GraduationCap className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">3 återstår i år</p>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Aktiva Ärenden</CardTitle>
            <Clock className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground">2 brådskande</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-headline font-bold text-primary">Mina Fastigheter</h2>
            <Link href="/dashboard/properties" className="text-sm text-accent hover:underline flex items-center gap-1">
              Visa alla <ChevronRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid gap-4">
            {assignedProps.map(prop => (
              <Link key={prop.id} href={`/dashboard/properties/${prop.id}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer overflow-hidden border-none ring-1 ring-border group">
                  <div className="flex flex-col sm:flex-row h-full">
                    <div className="w-full sm:w-32 h-32 sm:h-auto overflow-hidden">
                      <img src={prop.thumbnail} alt={prop.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <CardContent className="flex-1 p-4 flex flex-col justify-center">
                      <h3 className="font-bold text-primary group-hover:text-accent transition-colors">{prop.name}</h3>
                      <p className="text-sm text-muted-foreground">{prop.address}</p>
                      <div className="mt-2 flex gap-2">
                        <span className="text-[10px] bg-muted px-2 py-0.5 rounded-full uppercase font-semibold text-muted-foreground">
                          {prop.floorPlans.length} våningar
                        </span>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-headline font-bold text-primary">Rekommenderad Utbildning</h2>
            <Link href="/dashboard/quizzes" className="text-sm text-accent hover:underline flex items-center gap-1">
              Fler kurser <ChevronRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-4">
            {mockQuizzes.map(quiz => (
              <Card key={quiz.id} className="border-l-4 border-l-accent">
                <CardHeader>
                  <CardTitle className="text-lg text-primary">{quiz.title}</CardTitle>
                  <CardDescription>{quiz.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex justify-between items-center">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <FileText className="h-4 w-4" />
                    {quiz.questions.length} frågor
                  </div>
                  <Button variant="secondary" size="sm" asChild>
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
