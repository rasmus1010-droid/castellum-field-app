"use client";

import { useParams, useRouter } from 'next/navigation';
import { mockInstallations, mockQuizzes } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft, ExternalLink, GraduationCap, Play } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function InstallationDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const inst = mockInstallations.find(i => i.id === id);
  const relatedQuiz = mockQuizzes.find(q => q.installationId === id);

  if (!inst) return <div>Installation saknas.</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Button variant="ghost" onClick={() => router.back()} className="gap-2">
        <ArrowLeft className="h-4 w-4" />
        Tillbaka till översikt
      </Button>

      <div className="space-y-6">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="w-full md:w-1/2 aspect-video relative rounded-2xl overflow-hidden shadow-xl ring-1 ring-border">
            {inst.image ? (
              <Image src={inst.image} alt={inst.title} fill className="object-cover" />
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
              <h2 className="text-2xl font-headline font-bold text-primary mb-4">Fördjupning</h2>
              <div className="prose prose-slate max-w-none text-muted-foreground leading-relaxed">
                {inst.detailedContent}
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
                {inst.links && inst.links.length > 0 ? inst.links.map((link, i) => (
                  <Button key={i} variant="outline" asChild className="w-full justify-start gap-2 text-primary h-12">
                    <a href={link.url} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 text-accent" />
                      {link.label}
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
                  <CardTitle className="text-lg">Quiz status</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Genomfört:</span>
                    <span className="font-bold text-red-500">Nej</span>
                  </div>
                  <Button variant="default" asChild className="w-full bg-accent">
                    <Link href={`/dashboard/quizzes/${relatedQuiz?.id || '#'}`}>Öva mer</Link>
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
