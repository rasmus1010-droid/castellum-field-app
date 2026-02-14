
"use client";

import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft, ExternalLink, GraduationCap, Play, Loader2 } from 'lucide-react';
import { useFirestore, useDoc, useMemoFirebase, useCollection } from '@/firebase';
import { doc, collection } from 'firebase/firestore';
import Link from 'next/link';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';

export default function InstallationDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const db = useFirestore();

  const instRef = useMemoFirebase(() => db ? doc(db, 'installations', id as string) : null, [db, id]);
  const { data: inst, isLoading } = useDoc(instRef);

  const quizzesQuery = useMemoFirebase(() => db ? collection(db, 'quizzes') : null, [db]);
  const { data: quizzes } = useCollection(quizzesQuery);

  const relatedQuiz = quizzes?.find(q => q.installationId === id);

  if (isLoading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div>;
  if (!inst) return <div className="p-8 text-center">Installation saknas.</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <Button variant="ghost" onClick={() => router.back()} className="gap-2">
        <ArrowLeft className="h-4 w-4" />
        Tillbaka till översikt
      </Button>

      <div className="space-y-6">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="w-full md:w-1/2 aspect-video relative rounded-2xl overflow-hidden shadow-xl ring-1 ring-border bg-muted">
            {inst.image ? (
              <Image 
                src={inst.image} 
                alt={inst.title} 
                fill 
                className="object-cover" 
                unoptimized={inst.image.startsWith('data:')}
              />
            ) : (
              <div className="w-full h-full bg-muted flex items-center justify-center">Ingen bild</div>
            )}
          </div>
          <div className="w-full md:w-1/2 space-y-4">
            <div className="inline-block bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              {inst.category}
            </div>
            <h1 className="text-4xl font-headline font-bold text-primary tracking-tight">{inst.title}</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              {inst.description}
            </p>
            {relatedQuiz && (
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 gap-2 w-full md:w-auto">
                <Link href={`/dashboard/quizzes/${relatedQuiz.id}`}>
                  <Play className="h-5 w-5" />
                  Starta Utbildning
                </Link>
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-8">
          <div className="lg:col-span-2 space-y-6">
            <section className="bg-white p-8 rounded-2xl ring-1 ring-border shadow-sm">
              <h2 className="text-2xl font-headline font-bold text-primary mb-6 border-b pb-4">Fördjupning</h2>
              <div className="prose prose-slate max-w-none text-muted-foreground leading-relaxed prose-headings:text-primary prose-headings:font-headline prose-a:text-accent prose-strong:text-primary">
                <ReactMarkdown>{inst.detailedContent || "Information kommer inom kort."}</ReactMarkdown>
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <Card className="border-none ring-1 ring-border">
              <CardHeader>
                <CardTitle className="text-lg">Material & Länkar</CardTitle>
                <CardDescription>Externa resurser och instruktioner.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {inst.links && inst.links.length > 0 ? inst.links.map((link: any, i: number) => (
                  <Button key={i} variant="outline" asChild className="w-full justify-start gap-2 text-primary h-12 truncate">
                    <a href={link.url} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 text-accent shrink-0" />
                      <span className="truncate">{link.label}</span>
                    </a>
                  </Button>
                )) : (
                  <p className="text-sm text-muted-foreground italic">Inga länkar tillagda ännu.</p>
                )}
              </CardContent>
            </Card>

            <Card className="bg-accent/5 border-accent/20">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-accent" />
                  <CardTitle className="text-lg">Kunskapstest</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-xs text-muted-foreground">Gör quizen för att säkerställa att du har koll på systemet.</p>
                  <Button variant="default" asChild className="w-full bg-accent hover:bg-accent/90" disabled={!relatedQuiz}>
                    <Link href={`/dashboard/quizzes/${relatedQuiz?.id || '#'}`}>Starta Quiz</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
