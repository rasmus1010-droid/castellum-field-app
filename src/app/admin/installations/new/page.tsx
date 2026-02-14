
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
  ImageIcon, 
  ImagePlus, 
  X, 
  Plus, 
  Layout, 
  Bold, 
  Italic, 
  List, 
  Heading1, 
  Heading2 
} from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { useFirestore, useUser } from '@/firebase';
import Link from 'next/link';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import ReactMarkdown from 'react-markdown';

const categories = ['El', 'Ventilation', 'Värme', 'Byggnad', 'Automation', 'Säkerhet', 'VVS', 'Kyla'];

export default function AdminNewInstallation() {
  const router = useRouter();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    detailedContent: '',
    image: '',
    links: [] as { label: string; url: string }[]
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
      await addDoc(collection(db, 'installations'), {
        ...formData,
        createdAt: new Date().toISOString(),
        createdBy: user.uid
      });

      toast({
        title: "Installation skapad",
        description: `"${formData.title}" har lagts till i biblioteket.`,
      });

      router.push('/admin/installations');
    } catch (error) {
      console.error("Save error:", error);
      toast({ title: "Kunde inte spara", variant: "destructive" });
      setIsSaving(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessingImage(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new window.Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        const MAX_WIDTH = 1200;
        if (width > MAX_WIDTH) {
          height *= MAX_WIDTH / width;
          width = MAX_WIDTH;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);

        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.8);
        
        setFormData({
          ...formData,
          image: compressedBase64
        });
        setIsProcessingImage(false);
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const insertText = (before: string, after: string = '') => {
    if (!textAreaRef.current) return;
    const start = textAreaRef.current.selectionStart;
    const end = textAreaRef.current.selectionEnd;
    const text = formData.detailedContent;
    const selectedText = text.substring(start, end);
    const newText = text.substring(0, start) + before + selectedText + after + text.substring(end);
    
    setFormData({ ...formData, detailedContent: newText });
    
    setTimeout(() => {
      if (textAreaRef.current) {
        textAreaRef.current.focus();
        textAreaRef.current.setSelectionRange(start + before.length, end + before.length);
      }
    }, 0);
  };

  const addLink = () => {
    setFormData({
      ...formData,
      links: [...formData.links, { label: '', url: '' }]
    });
  };

  const updateLink = (index: number, field: 'label' | 'url', value: string) => {
    const newLinks = [...formData.links];
    newLinks[index][field] = value;
    setFormData({ ...formData, links: newLinks });
  };

  const removeLink = (index: number) => {
    const newLinks = [...formData.links];
    newLinks.splice(index, 1);
    setFormData({ ...formData, links: newLinks });
  };

  if (isUserLoading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin/installations"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary">Ny Installation</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => router.back()}>Avbryt</Button>
          <Button onClick={handleSave} className="bg-accent hover:bg-accent/90" disabled={isSaving || isProcessingImage || !formData.title || !formData.category}>
            {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            Spara Installation
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="bg-muted/30">
              <CardTitle className="text-lg flex items-center gap-2">
                <Layout className="h-5 w-5 text-primary" />
                Huvudinnehåll
              </CardTitle>
              <CardDescription>Detta visas överst på informationssidan.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Titel</Label>
                  <Input value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="T.ex. FTX-Ventilation" />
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
              </div>

              <div className="space-y-2">
                <Label>Kort beskrivning (Intro)</Label>
                <Textarea 
                  value={formData.description} 
                  onChange={e => setFormData({...formData, description: e.target.value})} 
                  placeholder="En sammanfattande text om installationen..."
                  className="min-h-[100px]"
                />
              </div>

              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  <ImageIcon className="h-4 w-4" /> Installationsbild
                </Label>
                <div className="flex flex-col gap-4">
                  {formData.image && (
                    <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-muted border">
                      <Image src={formData.image} alt="Preview" fill className="object-cover" unoptimized={formData.image.startsWith('data:')} />
                      <Button variant="destructive" size="icon" className="absolute top-3 right-3 h-8 w-8" onClick={() => setFormData({...formData, image: ''})}><X className="h-4 w-4" /></Button>
                    </div>
                  )}
                  <Button variant="outline" className="gap-2 w-full" onClick={() => imageInputRef.current?.click()} disabled={isProcessingImage}>
                    {isProcessingImage ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
                    Ladda upp bild
                  </Button>
                  <input type="file" hidden ref={imageInputRef} onChange={handleImageUpload} accept="image/*" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="bg-muted/30 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Fördjupande text</CardTitle>
                <CardDescription>Använd verktygen för att formatera texten.</CardDescription>
              </div>
              <Button variant="outline" size="sm" onClick={() => setShowPreview(!showPreview)}>
                {showPreview ? "Redigera" : "Förhandsgranska"}
              </Button>
            </CardHeader>
            <CardContent className="pt-6">
              {!showPreview ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1 p-1 bg-muted rounded-md border">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => insertText('# ', '')} title="Rubrik 1"><Heading1 className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => insertText('## ', '')} title="Rubrik 2"><Heading2 className="h-4 w-4" /></Button>
                    <div className="w-px h-6 bg-border mx-1 self-center" />
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => insertText('**', '**')} title="Fetstil"><Bold className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => insertText('*', '*')} title="Kursiv"><Italic className="h-4 w-4" /></Button>
                    <div className="w-px h-6 bg-border mx-1 self-center" />
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => insertText('- ', '')} title="Lista"><List className="h-4 w-4" /></Button>
                  </div>
                  <Textarea 
                    ref={textAreaRef}
                    value={formData.detailedContent} 
                    onChange={e => setFormData({...formData, detailedContent: e.target.value})} 
                    placeholder="Skriv utförlig information här..."
                    className="min-h-[400px] font-mono text-sm"
                  />
                </div>
              ) : (
                <div className="min-h-[400px] p-6 border rounded-md bg-white prose prose-slate max-w-none">
                  <ReactMarkdown>{formData.detailedContent || "*Ingen text ännu...*"}</ReactMarkdown>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader className="bg-muted/30">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Externa länkar</CardTitle>
                </div>
                <Button variant="ghost" size="icon" onClick={addLink} className="text-accent hover:bg-accent/10">
                  <Plus className="h-5 w-5" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              {formData.links.map((link, i) => (
                <div key={i} className="space-y-3 p-4 border rounded-lg bg-muted/20 relative group">
                  <Button variant="ghost" size="icon" className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-destructive text-white opacity-0 group-hover:opacity-100" onClick={() => removeLink(i)}><X className="h-3 w-3" /></Button>
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-bold text-muted-foreground">Rubrik</Label>
                    <Input value={link.label} onChange={e => updateLink(i, 'label', e.target.value)} placeholder="T.ex. PDF-Guide" className="bg-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-bold text-muted-foreground">URL</Label>
                    <Input value={link.url} onChange={e => updateLink(i, 'url', e.target.value)} placeholder="https://..." className="bg-white" />
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full gap-2" onClick={addLink}><Plus className="h-4 w-4" /> Lägg till länk</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
