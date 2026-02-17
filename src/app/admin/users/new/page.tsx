
"use client";

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ArrowLeft, Save, Loader2, RefreshCw, Search, X, Building2 } from 'lucide-react';
import { collection } from 'firebase/firestore';
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function AdminAddUser() {
  const router = useRouter();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [propertySearch, setPropertySearch] = useState('');

  const propertiesQuery = useMemoFirebase(() => db ? collection(db, 'properties') : null, [db]);
  const { data: allProperties } = useCollection(propertiesQuery);

  const generatePassword = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: generatePassword(),
    businessArea: 'Sthlm Centralt',
    role: 'User' as 'Admin' | 'User' | 'Inaktiv',
    phone: '',
    mobile: '',
    assignedProperties: [] as string[]
  });

  useEffect(() => {
    if (!isUserLoading && !user) router.push('/');
  }, [user, isUserLoading, router]);

  const handleSave = () => {
    if (!db || !user || !formData.name || !formData.email) return;
    setIsSaving(true);
    
    addDocumentNonBlocking(collection(db, 'users'), {
      ...formData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: user.uid,
      isSession: false // Markeras explicit som Master-profil
    });

    toast({
      title: "Användare skapad",
      description: `${formData.name} har lagts till i systemet.`,
    });

    router.push('/admin/users');
  };

  const toggleProperty = (propId: string) => {
    const current = [...formData.assignedProperties];
    if (current.includes(propId)) {
      setFormData({ ...formData, assignedProperties: current.filter(id => id !== propId) });
    } else {
      setFormData({ ...formData, assignedProperties: [...current, propId] });
    }
  };

  const filteredProperties = useMemo(() => {
    if (!allProperties) return [];
    return allProperties.filter(p => 
      p.name.toLowerCase().includes(propertySearch.toLowerCase()) ||
      p.address.toLowerCase().includes(propertySearch.toLowerCase())
    );
  }, [allProperties, propertySearch]);

  if (isUserLoading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin/users"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary">Lägg till Användare</h1>
        </div>
        <Button 
          onClick={handleSave} 
          className="bg-accent hover:bg-accent/90" 
          disabled={isSaving || !formData.name || !formData.email}
        >
          {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          Spara Användare
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Användarinformation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Namn</Label>
              <Input 
                placeholder="Förnamn Efternamn" 
                value={formData.name} 
                onChange={e => setFormData({...formData, name: e.target.value})} 
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>E-post / Användarnamn</Label>
                <Input 
                  type="email"
                  placeholder="namn@castellum.se" 
                  value={formData.email} 
                  onChange={e => setFormData({...formData, email: e.target.value})} 
                />
              </div>
              <div className="space-y-2">
                <Label>Lösenord (6 siffror)</Label>
                <div className="flex gap-2">
                  <Input 
                    value={formData.password} 
                    readOnly 
                    className="bg-muted font-mono"
                  />
                  <Button 
                    variant="outline" 
                    size="icon" 
                    onClick={() => setFormData({...formData, password: generatePassword()})}
                    title="Slumpa nytt lösenord"
                  >
                    <RefreshCw className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Affärsområde</Label>
                <Select 
                  value={formData.businessArea} 
                  onValueChange={(v) => setFormData({...formData, businessArea: v})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Välj område" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Sthlm Centralt">Sthlm Centralt</SelectItem>
                    <SelectItem value="Sthlm Norra">Sthlm Norra</SelectItem>
                    <SelectItem value="Sthlm Södra">Sthlm Södra</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Roll / Behörighet</Label>
                <Select 
                  value={formData.role} 
                  onValueChange={(v: any) => setFormData({...formData, role: v})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Välj roll" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="User">Användare</SelectItem>
                    <SelectItem value="Admin">Administratör</SelectItem>
                    <SelectItem value="Inaktiv" className="text-destructive font-bold">Inaktiv</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Direktnummer</Label>
                <Input 
                  placeholder="+46..." 
                  value={formData.phone} 
                  onChange={e => setFormData({...formData, phone: e.target.value})} 
                />
              </div>
              <div className="space-y-2">
                <Label>Mobiltelefon</Label>
                <Input 
                  placeholder="+46..." 
                  value={formData.mobile} 
                  onChange={e => setFormData({...formData, mobile: e.target.value})} 
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Fastighetstilldelning</CardTitle>
            <CardDescription>Välj vilka fastigheter som ska synas i användarens dashboard.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Sök fastighet att lägga till..." 
                className="pl-9"
                value={propertySearch}
                onChange={e => setPropertySearch(e.target.value)}
              />
            </div>

            <div className="border rounded-md">
              <ScrollArea className="h-[200px] p-2">
                <div className="space-y-1">
                  {filteredProperties.map(prop => {
                    const isSelected = formData.assignedProperties.includes(prop.id);
                    return (
                      <button
                        key={prop.id}
                        onClick={() => toggleProperty(prop.id)}
                        className={`w-full text-left px-3 py-2 rounded-sm text-sm transition-colors flex items-center justify-between ${isSelected ? 'bg-primary/10 text-primary font-bold' : 'hover:bg-muted'}`}
                      >
                        <div className="flex items-center gap-2">
                          <Building2 className={`h-4 w-4 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                          <span>{prop.name}</span>
                        </div>
                        {isSelected && <X className="h-3 w-3" />}
                      </button>
                    );
                  })}
                </div>
              </ScrollArea>
            </div>

            <div className="space-y-2">
              <Label className="text-xs uppercase font-bold text-muted-foreground">Valda fastigheter ({formData.assignedProperties.length})</Label>
              <div className="flex flex-wrap gap-2">
                {formData.assignedProperties.map((propId: string) => {
                  const prop = allProperties?.find(p => p.id === propId);
                  return (
                    <Badge key={propId} variant="secondary" className="gap-1 py-1 px-2 bg-primary/5 text-primary border-primary/10">
                      {prop?.name || propId}
                      <X className="h-3 w-3 cursor-pointer" onClick={() => toggleProperty(propId)} />
                    </Badge>
                  );
                })}
                {formData.assignedProperties.length === 0 && (
                  <p className="text-xs italic text-muted-foreground">Inga fastigheter tilldelade än.</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
