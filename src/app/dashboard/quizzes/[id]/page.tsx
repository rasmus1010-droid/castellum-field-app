"use client";

import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { mockQuizzes } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, CheckCircle2, XCircle, ChevronRight, GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function QuizRunnerPage() {
  const { id } = useParams();
  const router = useRouter();
  const quiz = mockQuizzes.find(q => q.id === id);

  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  if (!quiz) return <div className="p-8 text-center">Quizet kunde inte hittas.</div>;

  const currentQuestion = quiz.questions[currentStep];
  const progress = ((currentStep) / quiz.questions.length) * 100;

  const handleOptionSelect = (idx: number) => {
    if (showResult) return;
    setSelectedOption(idx);
  };

  const handleNext = () => {
    if (selectedOption === null) return;

    if (!showResult) {
      if (selectedOption === currentQuestion.correctAnswerIndex) {
        setScore(score + 1);
      }
      setShowResult(true);
      return;
    }

    if (currentStep + 1 < quiz.questions.length) {
      setCurrentStep(currentStep + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    const passed = score / quiz.questions.length >= 0.7;
    return (
      <div className="max-w-xl mx-auto mt-12 text-center space-y-8">
        <div className="space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent/10 mb-4">
            <GraduationCap className="h-10 w-10 text-accent" />
          </div>
          <h1 className="text-4xl font-headline font-bold text-primary">Resultat: {quiz.title}</h1>
          <p className="text-xl text-muted-foreground">Du fick {score} av {quiz.questions.length} rätt!</p>
        </div>

        <Card className="border-none shadow-xl ring-1 ring-border bg-white">
          <CardContent className="p-8 space-y-6">
            <div className="text-center">
              {passed ? (
                <div className="text-green-600 font-bold text-2xl flex items-center justify-center gap-2">
                  <CheckCircle2 className="h-8 w-8" />
                  Godkänd!
                </div>
              ) : (
                <div className="text-red-600 font-bold text-2xl flex items-center justify-center gap-2">
                  <XCircle className="h-8 w-8" />
                  Inte riktigt ända framme
                </div>
              )}
            </div>
            <p className="text-muted-foreground">
              {passed 
                ? "Snyggt jobbat! Du har nu fördjupat din förståelse för fastighetens tekniska system." 
                : "Vi rekommenderar att du läser på lite mer i info-sektionen och försöker igen."}
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <Button variant="outline" asChild>
                <Link href="/dashboard/installations">Tillbaka till info</Link>
              </Button>
              <Button className="bg-primary hover:bg-primary/90" onClick={() => window.location.reload()}>
                Försök igen
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="sm" onClick={() => router.back()} className="gap-2 text-muted-foreground">
          <ArrowLeft className="h-4 w-4" />
          Avbryt
        </Button>
        <div className="text-sm font-bold text-primary uppercase tracking-wider">
          Fråga {currentStep + 1} av {quiz.questions.length}
        </div>
      </div>

      <div className="space-y-2">
        <Progress value={progress} className="h-2 bg-muted" />
        <div className="flex justify-between text-[10px] text-muted-foreground font-bold uppercase">
          <span>Start</span>
          <span>Mål</span>
        </div>
      </div>

      <Card className="border-none shadow-2xl ring-1 ring-border bg-white overflow-hidden">
        <CardHeader className="bg-primary text-white p-8">
          <CardTitle className="text-2xl font-headline leading-snug">{currentQuestion.question}</CardTitle>
        </CardHeader>
        <CardContent className="p-8 space-y-4">
          <div className="grid gap-3">
            {currentQuestion.options.map((option, idx) => {
              const isCorrect = idx === currentQuestion.correctAnswerIndex;
              const isSelected = idx === selectedOption;
              
              let variant = "outline";
              if (showResult) {
                if (isCorrect) variant = "default";
                else if (isSelected) variant = "destructive";
              } else if (isSelected) {
                variant = "secondary";
              }

              return (
                <Button
                  key={idx}
                  variant={variant as any}
                  className={cn(
                    "h-auto py-4 px-6 justify-start text-left text-base whitespace-normal ring-1 ring-border transition-all",
                    showResult && isCorrect && "bg-green-600 hover:bg-green-600 border-green-600 text-white shadow-md",
                    showResult && isSelected && !isCorrect && "bg-red-500 hover:bg-red-500 border-red-500 text-white opacity-90",
                    !showResult && isSelected && "bg-primary/10 border-primary text-primary"
                  )}
                  onClick={() => handleOptionSelect(idx)}
                  disabled={showResult}
                >
                  <span className="w-8 h-8 shrink-0 flex items-center justify-center rounded-full bg-muted/50 mr-4 text-xs font-bold text-primary">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {option}
                  {showResult && isCorrect && <CheckCircle2 className="ml-auto h-5 w-5" />}
                  {showResult && isSelected && !isCorrect && <XCircle className="ml-auto h-5 w-5" />}
                </Button>
              );
            })}
          </div>

          {showResult && (
            <div className="mt-8 p-6 bg-muted rounded-xl animate-in fade-in slide-in-from-top-4 duration-300">
              <h4 className="font-bold text-primary mb-2 flex items-center gap-2">
                <Info className="h-4 w-4" />
                Förklaring
              </h4>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {currentQuestion.explanation}
              </p>
            </div>
          )}
        </CardContent>
        <CardFooter className="p-8 bg-muted/20 border-t flex justify-end">
          <Button 
            onClick={handleNext} 
            disabled={selectedOption === null}
            className="bg-primary hover:bg-primary/90 h-12 px-8 font-bold"
          >
            {showResult 
              ? (currentStep + 1 === quiz.questions.length ? "Avsluta Quiz" : "Nästa fråga") 
              : "Rätta svar"}
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
