"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { 
  ArrowLeft, 
  Save, 
  Loader2, 
  Plus, 
  Trash2, 
  GraduationCap, 
  CheckCircle2, 
  HelpCircle,
  Settings
} from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

export default function AdminNewQuiz() {
  const router = useRouter();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);

  const installationsQuery = useMemoFirebase(() => (db && user) ? collection(db, 'installations') : null, [db, user]);
  const { data: installations } = useCollection(installationsQuery);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    installationId: '',
    questions: [
      {
        id: 'q1',
        question: '',
        options: ['', '', ''],
        correctAnswerIndex: 0,
        explanation: ''
      }
    ]
  });

  useEffect(() => {
    if (!isUserLoading && !user) router.push('/');
  }, [user, isUserLoading, router]);

  const handleSave = async () => {
    if (!db || !user || !formData.title) {
      toast({ title: "Titel saknas", description: "Vänligen ange en titel för quizet.", variant: "destructive" });
      return;
    }
    setIsSaving(true);
    
    try {
      await addDoc(collection(db, 'quizzes'), {
        ...formData,
        createdAt: new Date().toISOString(),
        createdBy: user.uid
      });

      toast({
        title: "Quiz skapat",
        description: `"${formData.title}" har lagts till i utbildningsportalen.`,
      });

      router.push('/admin/quizzes');
    } catch (error) {
      console.error("Save error:", error);
      toast({ title: "Kunde inte spara", variant: "destructive" });
      setIsSaving(false);
    }
  };

  const addQuestion = () => {
    if (formData.questions.length >= 15) return;
    setFormData({
      ...formData,
      questions: [
        ...formData.questions,
        {
          id: `q${Date.now()}`,
          question: '',
          options: ['', '', ''],
          correctAnswerIndex: 0,
          explanation: ''
        }
      ]
    });
  };

  const removeQuestion = (index: number) => {
    if (formData.questions.length <= 1) return;
    const newQuestions = [...formData.questions];
    newQuestions.splice(index, 1);
    setFormData({ ...formData, questions: newQuestions });
  };

  const updateQuestion = (index: number, field: string, value: any) => {
    const newQuestions = [...formData.questions];
    (newQuestions[index] as any)[field] = value;
    setFormData({ ...formData, questions: newQuestions });
  };

  const updateOption = (qIndex: number, oIndex: number, value: string) => {
    const newQuestions = [...formData.questions];
    newQuestions[qIndex].options[oIndex] = value;
    setFormData({ ...formData, questions: newQuestions });
  };

  if (isUserLoading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin text-primary" /></div>;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin/quizzes"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary">Nytt Quiz</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => router.back()}>Avbryt</Button>
          <Button onClick={handleSave} className="bg-accent hover:bg-accent/90" disabled={isSaving || !formData.title}>
            {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            Spara Quiz
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader className="bg-muted/30">
              <CardTitle className="text-lg flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              <div className="space-y-2">
                <Label>Titel på quiz</Label>
                <Input value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="T.ex. Ventilation & Brand" />
              </div>
              <div className="space-y-2">
                <Label>Beskrivning</Label>
                <Textarea 
                  value={formData.description} 
                  onChange={e => setFormData({...formData, description: e.target.value})} 
                  placeholder="En kort förklaring om vad testet täcker..."
                  className="min-h-[100px]"
                />
              </div>
              <div className="space-y-2">
                <Label>Koppla till installation</Label>
                <Select value={formData.installationId} onValueChange={v => setFormData({...formData, installationId: v})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Välj installation (frivilligt)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Ingen (fristående)</SelectItem>
                    {installations?.map(inst => (
                      <SelectItem key={inst.id} value={inst.id}>{inst.title}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-[10px] text-muted-foreground mt-1">
                  Om du kopplar quizet till en installation kommer det visas direkt på den installationens sida för användaren.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/10">
            <CardHeader>
              <CardTitle className="text-sm">Tips för bra frågor</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground space-y-3 leading-relaxed">
              <p>• Håll frågorna korta och koncisa.</p>
              <p>• Se till att de tre alternativen är tydliga och inte för lika varandra.</p>
              <p>• Använd förklaringen för att ge teknikern ett "lärotillfälle" oavsett om de svarar rätt eller fel.</p>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-headline font-bold text-primary">Frågor ({formData.questions.length})</h2>
            <Button variant="outline" size="sm" onClick={addQuestion} className="gap-2 text-accent border-accent/20 hover:bg-accent/5">
              <Plus className="h-4 w-4" /> Lägg till fråga
            </Button>
          </div>

          {formData.questions.map((q, qIndex) => (
            <Card key={q.id} className="relative group">
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute top-4 right-4 h-8 w-8 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => removeQuestion(qIndex)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
              <CardHeader className="pb-4">
                <CardTitle className="text-base flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-[10px]">{qIndex + 1}</span>
                  Fråga
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Input 
                    value={q.question} 
                    onChange={e => updateQuestion(qIndex, 'question', e.target.value)} 
                    placeholder="Skriv din fråga här..."
                    className="font-medium text-primary"
                  />
                </div>

                <div className="space-y-4">
                  <Label className="text-xs font-bold uppercase text-muted-foreground">Svarsalternativ & Rätt svar</Label>
                  <RadioGroup 
                    value={q.correctAnswerIndex.toString()} 
                    onValueChange={v => updateQuestion(qIndex, 'correctAnswerIndex', parseInt(v))}
                    className="space-y-3"
                  >
                    {q.options.map((opt, oIndex) => (
                      <div key={oIndex} className="flex items-center gap-3">
                        <RadioGroupItem value={oIndex.toString()} id={`q${qIndex}-o${oIndex}`} className="text-accent border-accent" />
                        <Input 
                          value={opt} 
                          onChange={e => updateOption(qIndex, oIndex, e.target.value)} 
                          placeholder={`Alternativ ${oIndex + 1}`}
                          className={q.correctAnswerIndex === oIndex ? "border-accent bg-accent/5" : ""}
                        />
                        {q.correctAnswerIndex === oIndex && <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />}
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div className="space-y-2 pt-4 border-t">
                  <Label className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-1">
                    <HelpCircle className="h-3 w-3" /> Förklaring av svaret
                  </Label>
                  <Textarea 
                    value={q.explanation} 
                    onChange={e => updateQuestion(qIndex, 'explanation', e.target.value)} 
                    placeholder="Varför är detta svar rätt? Ge lite extra info..."
                    className="text-sm bg-muted/20"
                  />
                </div>
              </CardContent>
            </Card>
          ))}

          <Button variant="outline" className="w-full h-16 border-dashed border-2 text-muted-foreground hover:text-accent hover:border-accent" onClick={addQuestion}>
            <Plus className="mr-2 h-5 w-5" /> Lägg till ytterligare en fråga
          </Button>
        </div>
      </div>
    </div>
  );
}
