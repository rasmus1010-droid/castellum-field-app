
"use client";

import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CheckCircle2, XCircle, GraduationCap, Info, Loader2, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

export default function QuizRunnerPage() {
  const { id } = useParams();
  const router = useRouter();
  const db = useFirestore();

  const quizRef = useMemoFirebase(() => (db && id) ? doc(db, 'quizzes', id as string) : null, [db, id]);
  const { data: quiz, isLoading } = useDoc(quizRef);

  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-muted-foreground animate-pulse">Hämtar frågor...</p>
      </div>
    );
  }

  if (!quiz) return <div className="p-20 text-center">Testet kunde inte hittas.</div>;

  const handleOptionSelect = (qIdx: number, oIdx: number) => {
    if (isSubmitted) return;
    setSelectedAnswers(prev => ({ ...prev, [qIdx]: oIdx }));
  };

  const calculateScore = () => {
    let score = 0;
    quiz.questions.forEach((q: any, idx: number) => {
      if (selectedAnswers[idx] === q.correctAnswerIndex) score++;
    });
    return score;
  };

  const score = calculateScore();
  const allAnswered = Object.keys(selectedAnswers).length === quiz.questions.length;

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-32">
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="sm" onClick={() => router.back()} className="gap-2 text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4" />
          Avbryt testet
        </Button>
        <div className="text-right">
          <h1 className="font-headline font-bold text-xl text-primary">{quiz.title}</h1>
          <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">{quiz.questions.length} frågor</p>
        </div>
      </div>

      <div className="space-y-8">
        {quiz.questions.map((q: any, qIdx: number) => {
          const isCorrect = selectedAnswers[qIdx] === q.correctAnswerIndex;
          
          return (
            <Card key={qIdx} className={cn(
              "border-none ring-1 ring-border shadow-md overflow-hidden transition-all duration-500",
              isSubmitted && isCorrect && "ring-green-500/50 bg-green-50/20",
              isSubmitted && !isCorrect && "ring-red-500/50 bg-red-50/20"
            )}>
              <CardHeader className="bg-muted/30 pb-4">
                <CardTitle className="text-lg font-headline flex gap-4 leading-snug">
                  <span className="shrink-0 flex items-center justify-center w-7 h-7 rounded-full bg-primary text-white text-xs font-bold">
                    {qIdx + 1}
                  </span>
                  {q.question}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-3">
                <div className="grid gap-3">
                  {q.options.map((opt: string, oIdx: number) => {
                    const isOptionSelected = selectedAnswers[qIdx] === oIdx;
                    const isOptionCorrect = q.correctAnswerIndex === oIdx;
                    
                    let variant: any = "outline";
                    let stateClass = "";

                    if (isOptionSelected) {
                      variant = "secondary";
                      if (isSubmitted) {
                        variant = isOptionCorrect ? "default" : "destructive";
                        stateClass = isOptionCorrect ? "bg-green-600 border-green-600" : "bg-red-500 border-red-500";
                      }
                    } else if (isSubmitted && isOptionCorrect) {
                      stateClass = "border-green-600 border-2 bg-green-50 text-green-700";
                    }

                    return (
                      <Button
                        key={oIdx}
                        variant={variant}
                        className={cn(
                          "w-full justify-start text-left h-auto py-4 px-5 transition-all text-base ring-offset-background",
                          stateClass,
                          !isSubmitted && isOptionSelected && "ring-2 ring-primary border-primary",
                          isSubmitted && isOptionCorrect && "font-bold"
                        )}
                        onClick={() => handleOptionSelect(qIdx, oIdx)}
                        disabled={isSubmitted}
                      >
                        <span className="mr-4 w-6 h-6 flex items-center justify-center rounded-md bg-muted/50 text-[10px] font-black uppercase text-primary">
                          {String.fromCharCode(65 + oIdx)}
                        </span>
                        <span className="flex-1">{opt}</span>
                        {isSubmitted && isOptionCorrect && <CheckCircle2 className="ml-auto h-5 w-5 text-green-600" />}
                        {isSubmitted && isOptionSelected && !isOptionCorrect && <XCircle className="ml-auto h-5 w-5 text-white" />}
                      </Button>
                    );
                  })}
                </div>

                {isSubmitted && (
                  <div className="mt-6 p-5 bg-white rounded-xl border-l-4 border-l-primary shadow-sm animate-in fade-in slide-in-from-top-2 duration-500">
                    <div className="font-bold text-primary mb-2 flex items-center gap-2 text-sm uppercase tracking-wider">
                      <Info className="h-4 w-4" /> Förklaring
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {q.explanation}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {!isSubmitted ? (
        <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md p-6 border-t shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-50">
          <div className="max-w-3xl mx-auto flex items-center justify-between">
            <div className="hidden sm:block">
              <div className="text-sm font-bold text-primary uppercase tracking-tight">Status</div>
              <div className="text-xs text-muted-foreground">
                {Object.keys(selectedAnswers).length} av {quiz.questions.length} besvarade
              </div>
            </div>
            <Button 
              size="lg" 
              className="w-full sm:w-auto bg-accent hover:bg-accent/90 font-bold px-16 h-14 text-lg shadow-xl hover:scale-[1.02] transition-all"
              disabled={!allAnswered}
              onClick={() => {
                setIsSubmitted(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              Rätta svar
            </Button>
          </div>
        </div>
      ) : (
        <div className="pt-12 text-center space-y-8 animate-in zoom-in-95 duration-700">
          <div className="inline-flex flex-col items-center p-10 bg-white rounded-3xl ring-1 ring-border shadow-2xl">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <GraduationCap className="h-10 w-10 text-primary" />
            </div>
            <div className="text-5xl font-black text-primary mb-1">{score} / {quiz.questions.length}</div>
            <div className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Ditt resultat</div>
            
            <div className="mt-8 flex flex-col sm:flex-row gap-3 w-full">
              <Button variant="outline" asChild className="flex-1 h-12">
                <Link href="/dashboard/installations">Tillbaka till listan</Link>
              </Button>
              <Button onClick={() => window.location.reload()} className="flex-1 h-12 bg-primary gap-2">
                <RefreshCw className="h-4 w-4" /> Gör om testet
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
