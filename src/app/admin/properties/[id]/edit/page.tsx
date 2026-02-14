
"use client";

import { useState, useEffect, useMemo, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ArrowLeft, Save, FileText, Upload, Loader2, Search, Check, ChevronsUpDown, X, ImageIcon, ImagePlus, Download } from 'lucide-react';
import { collection, doc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { useFirestore, useCollection, useDoc, useMemoFirebase, useUser, useStorage } from '@/firebase';
import { updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

export default function AdminEditProperty() {
  const router = useRouter();
  const { id } = useParams();
  const db = useFirestore();
  const storage = useStorage();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const [isProcessingFile, setIsProcessingFile] = useState(false);

  const propertyRef = useMemoFirebase(() => (db && id) ? doc(db, 'properties', id as string) : null, [db, id]);
  const { data: property, isLoading: isPropertyLoading } = useDoc(propertyRef);

  const ueQuery = useMemoFirebase(() => (db && user) ? collection(db, 'ue_contact_lists') : null, [db, user]);
  const { data: ueLists } = useCollection(ueQuery);

  const usersQuery = useMemoFirebase(() => (db && user) ? collection(db, 'users') : null, [db, user]);
  const { data: allUsers } = useCollection(usersQuery);

  const [formData, setFormData] = useState<any>(null);
  const [searchTerms, setSearchTerms] = useState<Record<string, string>>({});
  
  const floorPlanInputRef = useRef<HTMLInputElement>(null);
  const otherDocsInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isUserLoading && !user) router.push('/');
  }, [user, isUserLoading, router]);

  useEffect(() => {
    if (property) {
      setFormData({
        name: property.name || '',
        address: property.address || '',
        city: property.city || '',
        businessArea: property.businessArea || '',
        district: property.district || '',
        notes: property.notes || '',
        thumbnail: property.thumbnail || '',
        ueContactListId: property.ueContactListId || '',
        floorPlanFiles: property.floorPlanFiles || [],
        otherDocsFiles: property.otherDocsFiles || [],
        personnel: {
          propertyManager: property.personnel?.propertyManager || '',
          technicalManager: property.personnel?.technicalManager || '',
          assistantTechnicalManager: property.personnel?.assistantTechnicalManager || '',
          commercialManager: property.personnel?.commercialManager || '',
          assistantCommercialManager: property.personnel?.assistantCommercialManager || ''
        }
      });
    }
  }, [property]);

  const sortedUsers = useMemo(() => {
    if (!allUsers) return [];
    return [...allUsers].sort((a, b) => (a.name || '').localeCompare(b.name || ''));
  }, [allUsers]);

  const handleSave = () => {
    if (!db || !id || !formData) return;
    setIsSaving(true);
    
    updateDocumentNonBlocking(doc(db, 'properties', id as string), {
      ...formData,
      updatedAt: new Date().toISOString()
    });

    toast({
      title: "Fastighet sparad",
      description: "Ändringarna har uppdaterats i databasen.",
    });

    setTimeout(() => {
      router.push('/admin/properties');
    }, 500);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'floorPlan' | 'other') => {
    const file = e.target.files?.[0];
    if (!file || !formData || !storage || !id) return;

    if (type === 'floorPlan' && formData.floorPlanFiles.length >= 10) {
      toast({ title: "Gräns nådd", description: "Max 10 planritningar tillåtna.", variant: "destructive" });
      return;
    }
    if (type === 'other' && formData.otherDocsFiles.length >= 1) {
      toast({ title: "Gräns nådd", description: "Max 1 jourinstruktion tillåten.", variant: "destructive" });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast({ title: "För stor fil", description: "Filen får max vara 5MB stor.", variant: "destructive" });
      return;
    }

    setIsProcessingFile(true);
    toast({ title: "Laddar upp...", description: "Filen skickas till molnet." });

    try {
      const storagePath = `properties/${id}/${type}/${Date.now()}_${file.name}`;
      const fileRef = ref(storage, storagePath);
      
      console.log("Starting upload to:", storagePath);
      const snapshot = await uploadBytes(fileRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      console.log("Upload complete. URL:", downloadURL);

      const newFile = {
        name: file.name,
        url: downloadURL
      };

      if (type === 'floorPlan') {
        setFormData((prev: any) => ({
          ...prev,
          floorPlanFiles: [...prev.floorPlanFiles, newFile]
        }));
      } else {
        setFormData((prev: any) => ({
          ...prev,
          otherDocsFiles: [newFile]
        }));
      }
      toast({ title: "Fil uppladdad", description: "Filen har sparats i molnet." });
    } catch (error: any) {
      console.error("DEBUG: Detailed upload error:", error);
      console.error("DEBUG: Error Code:", error.code);
      console.error("DEBUG: Error Message:", error.message);
      
      let errorMsg = "Kunde inte spara filen.";
      if (error.code === 'storage/unauthorized') {
        errorMsg = "Behörighet saknas. Kontrollera Storage Rules.";
      } else if (error.code === 'storage/retry-limit-exceeded') {
        errorMsg = "Uppladdningen tog för lång tid eller avbröts.";
      } else if (error.code === 'storage/canceled') {
        errorMsg = "Uppladdningen avbröts.";
      }

      toast({ 
        title: "Uppladdning misslyckades", 
        description: errorMsg, 
        variant: "destructive" 
      });
    } finally {
      setIsProcessingFile(false);
      if (e.target) e.target.value = '';
    }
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

        const MAX_WIDTH = 800;
        if (width > MAX_WIDTH) {
          height *= MAX_WIDTH / width;
          width = MAX_WIDTH;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);

        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
        
        setFormData({
          ...formData,
          thumbnail: compressedBase64
        });
        setIsProcessingImage(false);
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const removeFile = (index: number, type: 'floorPlan' | 'other') => {
    if (!formData) return;
    if (type === 'floorPlan') {
      const updated = [...formData.floorPlanFiles];
      updated.splice(index, 1);
      setFormData({ ...formData, floorPlanFiles: updated });
    } else {
      setFormData({ ...formData, otherDocsFiles: [] });
    }
  };

  if (isUserLoading || isPropertyLoading || !formData) return <div className="flex justify-center p-20"><Loader2 className="animate-spin" /></div>;

  const roles = [
    { label: 'Fastighetsansvarig', key: 'propertyManager' },
    { label: 'Teknisk förvaltare', key: 'technicalManager' },
    { label: 'Bitr. teknisk förvaltare', key: 'assistantTechnicalManager' },
    { label: 'Kommersiell förvaltare', key: 'commercialManager' },
    { label: 'Bitr. kommersiell förvaltare', key: 'assistantCommercialManager' }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin/properties"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary">Redigera Fastighet</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => router.back()}>Avbryt</Button>
          <Button onClick={handleSave} className="bg-accent hover:bg-accent/90" disabled={isSaving || isProcessingImage || isProcessingFile}>
            {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            Spara Ändringar
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Grundinformation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Fastighetsbeteckning</Label>
                <Input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Adress</Label>
                <Input value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Stad</Label>
                  <Input value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>Affärsområde</Label>
                  <Input value={formData.businessArea} onChange={e => setFormData({...formData, businessArea: e.target.value})} />
                </div>
              </div>
              
              <div className="space-y-3 pt-4 border-t">
                <Label className="flex items-center gap-2">
                  <ImageIcon className="h-4 w-4" /> Fastighetsbild (Optimeras automatiskt)
                </Label>
                <div className="flex flex-col gap-4">
                  {formData.thumbnail && (
                    <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-muted border">
                      <Image 
                        src={formData.thumbnail} 
                        alt="Preview" 
                        fill 
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                        unoptimized={formData.thumbnail.startsWith('data:')}
                      />
                      <Button 
                        variant="destructive" 
                        size="icon" 
                        className="absolute top-2 right-2 h-8 w-8"
                        onClick={() => setFormData({...formData, thumbnail: ''})}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                  <Button variant="outline" className="gap-2 w-full" onClick={() => imageInputRef.current?.click()} disabled={isProcessingImage}>
                    {isProcessingImage ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
                    {formData.thumbnail ? 'Byt bild' : 'Ladda upp bild'}
                  </Button>
                  <input type="file" hidden ref={imageInputRef} onChange={handleImageUpload} accept="image/*" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Dokumentation & Ritningar</CardTitle>
              <CardDescription>Filer upp till 5MB sparas i molnet.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-8">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="font-bold text-primary">Planritningar ({formData.floorPlanFiles.length}/10)</Label>
                  </div>
                  <div className="p-4 border-2 border-dashed rounded-lg text-center space-y-3">
                    <FileText className="h-8 w-8 mx-auto text-muted-foreground" />
                    <input type="file" hidden ref={floorPlanInputRef} onChange={(e) => handleFileUpload(e, 'floorPlan')} accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" />
                    <Button size="sm" variant="outline" className="gap-2" onClick={() => floorPlanInputRef.current?.click()} disabled={formData.floorPlanFiles.length >= 10 || isProcessingFile}>
                      {isProcessingFile ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                      Ladda upp ritning
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {formData.floorPlanFiles.map((file: any, i: number) => (
                      <div key={i} className="flex items-center justify-between p-2 bg-muted rounded-md text-sm">
                        <div className="flex items-center gap-2 truncate">
                          <FileText className="h-4 w-4 shrink-0 text-accent" />
                          <span className="truncate">{file.name}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="icon" className="h-6 w-6" asChild title="Ladda ner">
                            <a href={file.url} target="_blank" rel="noopener noreferrer"><Download className="h-3 w-3" /></a>
                          </Button>
                          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeFile(i, 'floorPlan')} title="Ta bort">
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="font-bold text-primary">Jourinstruktion (Max 1)</Label>
                  <div className="p-4 border-2 border-dashed rounded-lg text-center space-y-3">
                    <FileText className="h-8 w-8 mx-auto text-muted-foreground" />
                    <input type="file" hidden ref={otherDocsInputRef} onChange={(e) => handleFileUpload(e, 'other')} accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" />
                    <Button size="sm" variant="outline" className="gap-2" onClick={() => otherDocsInputRef.current?.click()} disabled={isProcessingFile}>
                      {isProcessingFile ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                      {formData.otherDocsFiles.length > 0 ? 'Ersätt jourinstruktion' : 'Ladda upp jourinstruktion'}
                    </Button>
                  </div>
                  {formData.otherDocsFiles.map((file: any, i: number) => (
                    <div key={i} className="flex items-center justify-between p-2 bg-muted rounded-md text-sm border-l-4 border-l-destructive">
                      <div className="flex items-center gap-2 truncate">
                        <FileText className="h-4 w-4 shrink-0 text-destructive" />
                        <span className="truncate font-bold">{file.name}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon" className="h-6 w-6" asChild title="Ladda ner">
                          <a href={file.url} target="_blank" rel="noopener noreferrer"><Download className="h-3 w-3" /></a>
                        </Button>
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeFile(i, 'other')} title="Ta bort">
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Ansvarig Personal</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {roles.map((role) => (
                <div key={role.key} className="space-y-2">
                  <Label>{role.label}</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        className={cn(
                          "w-full justify-between font-normal text-left px-3",
                          !formData.personnel[role.key] && "text-muted-foreground"
                        )}
                      >
                        <span className="truncate">
                          {formData.personnel[role.key]
                            ? sortedUsers.find((user) => user.id === formData.personnel[role.key])?.name
                            : "Välj person..."}
                        </span>
                        <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50 ml-auto" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[400px] p-0" align="start">
                      <div className="flex items-center border-b px-3">
                        <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
                        <input
                          placeholder="Sök namn..."
                          className="flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
                          value={searchTerms[role.key] || ''}
                          onChange={(e) => setSearchTerms({ ...searchTerms, [role.key]: e.target.value })}
                        />
                      </div>
                      <ScrollArea className="h-64">
                        <div className="p-1">
                          <button
                            className="w-full text-left px-2 py-1.5 text-sm hover:bg-accent rounded-sm flex items-center justify-between"
                            onClick={() => {
                              setFormData({
                                ...formData,
                                personnel: { ...formData.personnel, [role.key]: "" }
                              });
                            }}
                          >
                            <span>Ingen vald</span>
                            {!formData.personnel[role.key] && <Check className="h-4 w-4" />}
                          </button>
                          {sortedUsers
                            .filter(u => (u.name || '').toLowerCase().includes((searchTerms[role.key] || '').toLowerCase()))
                            .map((u) => (
                              <button
                                key={u.id}
                                className="w-full text-left px-2 py-1.5 text-sm hover:bg-accent rounded-sm flex items-center justify-between"
                                onClick={() => {
                                  setFormData({
                                    ...formData,
                                    personnel: { ...formData.personnel, [role.key]: u.id }
                                  });
                                  setSearchTerms({ ...searchTerms, [role.key]: '' });
                                }}
                              >
                                <span>{u.name}</span>
                                {formData.personnel[role.key] === u.id && <Check className="h-4 w-4 text-primary" />}
                              </button>
                            ))}
                        </div>
                      </ScrollArea>
                    </PopoverContent>
                  </Popover>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Kontaktuppgifter UE</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label>Kopplad UE-lista</Label>
                <select 
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                  value={formData.ueContactListId} 
                  onChange={(e) => setFormData({...formData, ueContactListId: e.target.value})}
                >
                  <option value="">Välj baserat på område/stadsdel</option>
                  {ueLists?.map(list => (
                    <option key={list.id} value={list.id}>{list.name}</option>
                  ))}
                </select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Övrigt / Kommentarer</CardTitle>
              <CardDescription>Synligt för alla användare under fliken "Övrigt".</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea 
                placeholder="Skriv information här..." 
                className="min-h-[150px]"
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
              />
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
