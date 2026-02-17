
"use client";

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  ArrowLeft, 
  Save, 
  Loader2, 
  Bold, 
  Italic, 
  List, 
  Heading1, 
  Heading2, 
  AlertCircle 
} from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { useFirestore, useUser } from '@/firebase';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import ReactMarkdown from 'react-markdown';

const categories = ['Vatten & Avlopp', 'Ventilation', 'Värme', 'Kyla', 'El', 'Säkerhet', 'Byggnad', 'Övrigt'];

export default function AdminNewCommonFault() {
  const router = useRouter();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    actions: ''
  });

  useEffect(() => {
    if (!isUserLoading && !user) router.push('/');
  }, [user, isUserLoading, router]);

  const handleSave = async () => {
    if (!db || !user || !formData.title || !formData.category) {
      toast({ title: "Obligatoriska fält saknas", description: "Vänligen fyll i titel och kategori.", variant: "destructive" });
      return;
    }
    setIsSaving(true);
    
    try {
      await addDoc(collection(db, 'common_faults'), {
        ...formData,
        createdAt: new Date().toISOString(),
        createdBy: user.uid
      });

      toast({
        title: "Fel skapat",
        description: `"${formData.title}" har lagts till i biblioteket.`,
      });

      router.push('/admin/common-faults');
    } catch (error) {
      console.error("Save error:", error);
      toast({ title: "Kunde inte spara", variant: "destructive" });
      setIsSaving(false);
    }
  };

  const insertText = (before: string, after: string = '') => {
    if (!textAreaRef.current) return;
    const start = textAreaRef.current.selectionStart;
    const end = textAreaRef.current.selectionEnd;
    const text = formData.actions;
    const selectedText = text.substring(start, end);
    const newText = text.substring(0, start) + before + selectedText + after + text.substring(end);
    
    setFormData({ ...formData, actions: newText });
    
    setTimeout(() => {
      if (textAreaRef.current) {
        textAreaRef.current.focus();
        textAreaRef.current.setSelectionRange(start + before.length, end + before.length);
      }
    }, 0);
  };

  if (isUserLoading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin/common-faults"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary">Nytt vanligt fel</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => router.back()}>Avbryt</Button>
          <Button onClick={handleSave} className="bg-accent hover:bg-accent/90" disabled={isSaving || !formData.title || !formData.category}>
            {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            Spara Fel
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader className="bg-muted/30">
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-primary" />
                Grunddata
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              <div className="space-y-2">
                <Label>Titel (Namn på felet)</Label>
                <Input value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="T.ex. Kallt i lokal" />
              </div>
              <div className="space-y-2">
                <Label>Kategori</Label>
                <Select value={formData.category} onValueChange={v => setFormData({...formData, category: v})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Välj kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Kort beskrivning (Symtom)</Label>
                <Textarea 
                  value={formData.description} 
                  onChange={e => setFormData({...formData, description: e.target.value})} 
                  placeholder="Beskriv vad hyresgästen upplever..."
                  className="min-h-[100px]"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="bg-muted/30 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Åtgärdsförslag</CardTitle>
                <CardDescription>Steg-för-steg instruktioner för teknikern.</CardDescription>
              </div>
              <Button variant="outline" size="sm" onClick={() => setShowPreview(!showPreview)}>
                {showPreview ? "Redigera" : "Förhandsgranska"}
              </Button>
            </CardHeader>
            <CardContent className="pt-6">
              {!showPreview ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1 p-1 bg-muted rounded-md border">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => insertText('## ', '')} title="Rubrik"><Heading2 className="h-4 w-4" /></Button>
                    <div className="w-px h-6 bg-border mx-1 self-center" />
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => insertText('**', '**')} title="Fetstil"><Bold className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => insertText('*', '*')} title="Kursiv"><Italic className="h-4 w-4" /></Button>
                    <div className="w-px h-6 bg-border mx-1 self-center" />
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => insertText('1. ', '')} title="Numrerad lista"><List className="h-4 w-4" /></Button>
                  </div>
                  <Textarea 
                    ref={textAreaRef}
                    value={formData.actions} 
                    onChange={e => setFormData({...formData, actions: e.target.value})} 
                    placeholder="Skriv instruktioner här. Använd numrerade listor för steg-för-steg..."
                    className="min-h-[400px] leading-relaxed font-mono text-sm"
                  />
                </div>
              ) : (
                <div className="min-h-[400px] p-6 border rounded-md bg-white prose prose-slate max-w-none">
                  <ReactMarkdown>{formData.actions || "*Inga åtgärder skrivna än...*"}</ReactMarkdown>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
