
"use client";

import { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ArrowLeft, Save, Plus, Trash2, Search, Loader2, X, Building2, Check } from 'lucide-react';
import { collection, doc, setDoc } from 'firebase/firestore';
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import { updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import Link from 'next/link';

interface ContactRow {
  id: string;
  service: string;
  company: string;
  phone: string;
  email: string;
  isCustom?: boolean;
}

const INITIAL_SERVICES = ['Hiss', 'Rörmokare', 'Snickare', 'Elektriker'];

export default function NewUEList() {
  const router = useRouter();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const [isSaving, setIsSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPropertyIds, setSelectedPropertyIds] = useState<string[]>([]);
  const [listName, setListName] = useState('');
  
  const propertiesQuery = useMemoFirebase(() => (db && user) ? collection(db, 'properties') : null, [db, user]);
  const { data: allProperties, isLoading: isPropertiesLoading } = useCollection(propertiesQuery);

  const [contacts, setContacts] = useState<ContactRow[]>(
    INITIAL_SERVICES.map((s, idx) => ({
      id: `init-${idx}`,
      service: s,
      company: '',
      phone: '',
      email: ''
    }))
  );

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const filteredProperties = useMemo(() => {
    if (!allProperties) return [];
    if (!searchTerm) return [];
    return allProperties.filter(p => 
      (p.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
      (p.address?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    ).slice(0, 10);
  }, [searchTerm, allProperties]);

  const toggleProperty = (id: string) => {
    setSelectedPropertyIds(prev => 
      prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]
    );
    setSearchTerm('');
  };

  const handleAddService = () => {
    setContacts([...contacts, {
      id: Math.random().toString(36).substr(2, 9),
      service: '',
      company: '',
      phone: '',
      email: '',
      isCustom: true
    }]);
  };

  const handleRemoveService = (id: string) => {
    setContacts(contacts.filter(c => c.id !== id));
  };

  const handleUpdateContact = (id: string, field: keyof ContactRow, value: string) => {
    setContacts(contacts.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const handleSave = async () => {
    if (!listName || !db || !user) return;
    
    setIsSaving(true);
    
    try {
      // Skapa ett nytt dokument-ID i förväg
      const newListRef = doc(collection(db, 'ue_contact_lists'));
      const listId = newListRef.id;

      // Spara UE-listan
      await setDoc(newListRef, {
        name: listName,
        contacts: contacts.map(({ id, isCustom, ...rest }) => rest),
        createdAt: new Date().toISOString(),
        createdBy: user.uid,
        assignedProperties: selectedPropertyIds
      });

      // Uppdatera alla valda fastigheter med den nya listans ID
      selectedPropertyIds.forEach(propId => {
        updateDocumentNonBlocking(doc(db, 'properties', propId), {
          ueContactListId: listId,
          updatedAt: new Date().toISOString()
        });
      });

      router.push('/admin/ue-contacts');
    } catch (error) {
      console.error("Error saving UE list:", error);
      setIsSaving(false);
    }
  };

  if (isUserLoading || isPropertiesLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  const canSave = !isSaving && !!listName;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin/ue-contacts"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary">Skapa Ny UE-Lista</h1>
        </div>
        <Button 
          onClick={handleSave} 
          className="bg-accent hover:bg-accent/90" 
          disabled={!canSave}
        >
          {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          Spara Lista
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Koppling & Namn</CardTitle>
              <CardDescription>Välj namn och vilka fastigheter som ska använda listan.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Namn på UE-lista</Label>
                <Input 
                  placeholder="T.ex. Gamlestaden Service 2024" 
                  value={listName}
                  onChange={(e) => setListName(e.target.value)}
                />
              </div>

              <div className="space-y-2 relative">
                <Label>Tilldela fastighet</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Sök fastighet..." 
                    className="pl-9"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                
                {searchTerm && filteredProperties.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-auto">
                    {filteredProperties.map(p => {
                      const isSelected = selectedPropertyIds.includes(p.id);
                      return (
                        <button
                          key={p.id}
                          className="w-full text-left px-4 py-2 hover:bg-muted text-sm transition-colors border-b last:border-0 flex justify-between items-center"
                          onClick={() => toggleProperty(p.id)}
                        >
                          <div>
                            <div className="font-bold">{p.name}</div>
                            <div className="text-xs text-muted-foreground">{p.address}</div>
                          </div>
                          {isSelected && <Check className="h-4 w-4 text-accent" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-bold text-muted-foreground uppercase">Valda fastigheter ({selectedPropertyIds.length})</Label>
                <div className="flex flex-wrap gap-2">
                  {selectedPropertyIds.map(id => {
                    const p = allProperties?.find(prop => prop.id === id);
                    return (
                      <Badge key={id} variant="secondary" className="gap-1 pr-1 bg-primary/5 text-primary border-primary/10">
                        <span className="truncate max-w-[150px]">{p?.name || id}</span>
                        <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={() => toggleProperty(id)} />
                      </Badge>
                    );
                  })}
                  {selectedPropertyIds.length === 0 && (
                    <div className="text-xs italic text-muted-foreground p-2 border border-dashed rounded-md w-full text-center">
                      Inga fastigheter tilldelade.
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Kontaktuppgifter</CardTitle>
                <CardDescription>Fyll i entreprenörer för respektive tjänst.</CardDescription>
              </div>
              <Button size="sm" onClick={handleAddService} className="gap-2 bg-accent hover:bg-accent/90 text-white">
                <Plus className="h-4 w-4" /> Lägg till tjänst
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {contacts.map((contact) => (
                  <div key={contact.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end border-b pb-6 last:border-0 last:pb-0">
                    <div className="md:col-span-3 space-y-2">
                      <Label className="text-[10px] uppercase font-bold text-muted-foreground">Tjänst</Label>
                      {contact.isCustom ? (
                        <Input 
                          placeholder="T.ex. Takläggare"
                          value={contact.service}
                          onChange={(e) => handleUpdateContact(contact.id, 'service', e.target.value)}
                        />
                      ) : (
                        <div className="h-10 flex items-center font-bold text-primary">{contact.service}</div>
                      )}
                    </div>
                    <div className="md:col-span-3 space-y-2">
                      <Label className="text-[10px] uppercase font-bold text-muted-foreground">Företag</Label>
                      <Input 
                        placeholder="Företagsnamn"
                        value={contact.company}
                        onChange={(e) => handleUpdateContact(contact.id, 'company', e.target.value)}
                      />
                    </div>
                    <div className="md:col-span-3 space-y-2">
                      <Label className="text-[10px] uppercase font-bold text-muted-foreground">Telefon</Label>
                      <Input 
                        placeholder="070-000 00 00"
                        value={contact.phone}
                        onChange={(e) => handleUpdateContact(contact.id, 'phone', e.target.value)}
                      />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <Label className="text-[10px] uppercase font-bold text-muted-foreground">E-post</Label>
                      <Input 
                        placeholder="e-post@entreprenor.se"
                        value={contact.email}
                        onChange={(e) => handleUpdateContact(contact.id, 'email', e.target.value)}
                      />
                    </div>
                    <div className="md:col-span-1 flex justify-end">
                      {contact.isCustom && (
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-destructive"
                          onClick={() => handleRemoveService(contact.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
