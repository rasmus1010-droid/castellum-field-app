"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { adminGenerateQuizQuestions } from '@/ai/flows/admin-generate-quiz-questions';
import { Building2, Users, GraduationCap, Sparkles, Loader2, CheckCircle2, Phone, Database, UserPlus } from 'lucide-react';
import { mockProperties, mockEmployees } from '@/lib/mock-data';
import { useFirestore, useUser } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function AdminDashboard() {
  const [docContent, setDocContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSeedingProperties, setIsSeedingProperties] = useState(false);
  const [isSeedingUsers, setIsSeedingUsers] = useState(false);
  const [generatedQuestions, setGeneratedQuestions] = useState<any[]>([]);
  
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();

  const handleGenerateAI = async () => {
    if (!docContent.trim()) return;
    setIsGenerating(true);
    try {
      const result = await adminGenerateQuizQuestions({ 
        documentationContent: docContent,
        numberOfQuestions: 3,
        difficulty: 'medium'
      });
      setGeneratedQuestions(result.quizQuestions);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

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

      <div className="grid lg:grid-cols-2 gap-8">
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent" />
            <h2 className="text-xl font-headline font-bold text-primary">AI Quiz Assistent</h2>
          </div>
          <Card className="border-accent/30 bg-accent/5">
            <CardHeader>
              <CardTitle className="text-lg">Generera frågor från text</CardTitle>
              <CardDescription>Klistra in teknisk dokumentation för att automatiskt skapa quiz-frågor.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea 
                placeholder="Klistra in teknisk information här..." 
                className="min-h-[200px] bg-white"
                value={docContent}
                onChange={(e) => setDocContent(e.target.value)}
              />
              <Button 
                onClick={handleGenerateAI} 
                className="w-full bg-accent hover:bg-accent/90"
                disabled={isGenerating || !docContent}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyserar...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generera Quiz-förslag
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-headline font-bold text-primary">Genererade förslag</h2>
          </div>
          <div className="space-y-4">
            {generatedQuestions.length === 0 ? (
              <div className="h-[400px] flex items-center justify-center border-2 border-dashed rounded-xl text-muted-foreground">
                <p>Inga förslag genererade än.</p>
              </div>
            ) : (
              generatedQuestions.map((q, idx) => (
                <Card key={idx} className="bg-white">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Fråga {idx + 1}</CardTitle>
                    <p className="text-primary font-semibold">{q.question}</p>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <ul className="text-xs space-y-1">
                      {q.options.map((opt: string, i: number) => (
                        <li key={i} className={i === q.correctAnswerIndex ? "text-green-600 font-bold" : "text-muted-foreground"}>
                          • {opt}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 p-2 bg-muted rounded text-[10px] italic">
                      <strong>Förklaring:</strong> {q.explanation}
                    </div>
                  </CardContent>
                  <CardFooter className="pt-0 flex justify-end">
                    <Button variant="ghost" size="sm" className="text-accent h-8">Använd förslag</Button>
                  </CardFooter>
                </Card>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}