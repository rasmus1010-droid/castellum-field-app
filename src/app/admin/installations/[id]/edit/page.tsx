
"use client";

import { useState, useEffect, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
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
  ExternalLink, 
  Layout, 
  Bold, 
  Italic, 
  List, 
  Heading1, 
  Heading2, 
  Type 
} from 'lucide-react';
import { doc } from 'firebase/firestore';
import { useFirestore, useDoc, useMemoFirebase, useUser } from '@/firebase';
import { updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import Link from 'next/link';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import ReactMarkdown from 'react-markdown';

const categories = ['El', 'Ventilation', 'Värme', 'Byggnad', 'Automation', 'Säkerhet', 'VVS', 'Kyla'];

export default function AdminEditInstallation() {
  const router = useRouter();
  const { id } = useParams();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const installationRef = useMemoFirebase(() => (db && id) ? doc(db, 'installations', id as string) : null, [db, id]);
  const { data: installation, isLoading: isInstallationLoading } = useDoc(installationRef);

  const [formData, setFormData] = useState<any>(null);

  useEffect(() => {
    if (!isUserLoading && !user) router.push('/');
  }, [user, isUserLoading, router]);

  useEffect(() => {
    if (installation) {
      setFormData({
        title: installation.title || '',
        category: installation.category || '',
        description: installation.description || '',
        detailedContent: installation.detailedContent || '',
        image: installation.image || '',
        links: installation.links || []
      });
    }
  }, [installation]);

  const handleSave = () => {
    if (!db || !id || !formData) return;
    setIsSaving(true);
    
    updateDocumentNonBlocking(doc(db, 'installations', id as string), {
      ...formData,
      updatedAt: new Date().toISOString()
    });

    toast({
      title: "Installation sparad",
      description: `"${formData.title}" har uppdaterats.`,
    });

    setTimeout(() => {
      router.push('/admin/installations');
    }, 500);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !formData) return;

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
    
    // Focus back and set selection
    setTimeout(() => {
      if (textAreaRef.current) {
        textAreaRef.current.focus();
        textAreaRef.current.setSelectionRange(start + before.length, end + before.length);
      }
    }, 0);
  };

  const addLink = () => {
    if (!formData) return;
    setFormData({
      ...formData,
      links: [...(formData.links || []), { label: '', url: '' }]
    });
  };

  const updateLink = (index: number, field: 'label' | 'url', value: string) => {
    if (!formData) return;
    const newLinks = [...formData.links];
    newLinks[index][field] = value;
    setFormData({ ...formData, links: newLinks });
  };

  const removeLink = (index: number) => {
    if (!formData) return;
    const newLinks = [...formData.links];
    newLinks.splice(index, 1);
    setFormData({ ...formData, links: newLinks });
  };

  if (isUserLoading || isInstallationLoading || !formData) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-muted-foreground animate-pulse">Hämtar installation...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin/installations"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary">Redigera Installation</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => router.back()}>Avbryt</Button>
          <Button onClick={handleSave} className="bg-accent hover:bg-accent/90" disabled={isSaving || isProcessingImage}>
            {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            Spara Ändringar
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
                  <ImageIcon className="h-4 w-4" /> Installationsbild (Huvudbild)
                </Label>
                <div className="flex flex-col gap-4">
                  {formData.image && (
                    <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-muted border-2 border-primary/10 shadow-sm">
                      <Image 
                        src={formData.image} 
                        alt="Preview" 
                        fill 
                        className="object-cover"
                        unoptimized={formData.image.startsWith('data:')}
                      />
                      <Button 
                        variant="destructive" 
                        size="icon" 
                        className="absolute top-3 right-3 h-8 w-8 shadow-lg"
                        onClick={() => setFormData({...formData, image: ''})}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                  <Button variant="outline" className="gap-2 w-full h-12 border-dashed border-2" onClick={() => imageInputRef.current?.click()} disabled={isProcessingImage}>
                    {isProcessingImage ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
                    {formData.image ? 'Byt bild' : 'Ladda upp bild'}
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
                <CardDescription>Längre förklarande text med formatering.</CardDescription>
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
                    placeholder="Skriv utförlig information här. Använd knapparna ovan för rubriker och fetstil..."
                    className="min-h-[400px] leading-relaxed font-mono text-sm"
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
                  <CardDescription>Manualer eller guider.</CardDescription>
                </div>
                <Button variant="ghost" size="icon" onClick={addLink} className="text-accent hover:bg-accent/10">
                  <Plus className="h-5 w-5" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              {formData.links && formData.links.length > 0 ? (
                formData.links.map((link: any, i: number) => (
                  <div key={i} className="space-y-3 p-4 border rounded-lg bg-muted/20 relative group">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-destructive text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => removeLink(i)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                    <div className="space-y-2">
                      <Label className="text-[10px] uppercase font-bold text-muted-foreground">Rubrik</Label>
                      <Input 
                        value={link.label} 
                        onChange={e => updateLink(i, 'label', e.target.value)} 
                        placeholder="T.ex. Skötselanvisning PDF"
                        className="bg-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] uppercase font-bold text-muted-foreground">Webbadress (URL)</Label>
                      <div className="flex gap-2">
                        <Input 
                          value={link.url} 
                          onChange={e => updateLink(i, 'url', e.target.value)} 
                          placeholder="https://..."
                          className="bg-white"
                        />
                        <Button variant="ghost" size="icon" asChild disabled={!link.url}>
                          <a href={link.url} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-4 w-4" /></a>
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground text-sm italic border-2 border-dashed rounded-lg">
                  Inga länkar tillagda ännu.
                </div>
              )}
              <Button variant="outline" className="w-full gap-2" onClick={addLink}>
                <Plus className="h-4 w-4" /> Lägg till länk
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/10">
            <CardHeader>
              <CardTitle className="text-base">Tips för text</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground space-y-2">
              <p>• Använd <strong>Rubrik 2</strong> för att dela upp långa texter i sektioner.</p>
              <p>• Använd <strong>Fetstil</strong> för att framhäva viktiga instruktioner eller begrepp.</p>
              <p>• Punktlistor fungerar utmärkt för att lista komponenter eller rutiner.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
