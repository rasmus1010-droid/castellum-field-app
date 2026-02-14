
"use client";

import { useState, useMemo, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Save, Plus, Trash2, Search, Loader2, X, Check } from 'lucide-react';
import { collection, doc, updateDoc } from 'firebase/firestore';
import { useFirestore, useUser, useCollection, useDoc, useMemoFirebase } from '@/firebase';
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

export default function EditUEList() {
  const router = useRouter();
  const { id } = useParams();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const [isSaving, setIsSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPropertyIds, setSelectedPropertyIds] = useState<string[]>([]);
  const [listName, setListName] = useState('');
  
  const listRef = useMemoFirebase(() => (db && id) ? doc(db, 'ue_contact_lists', id as string) : null, [db, id]);
  const { data: existingList, isLoading: isListLoading } = useDoc(listRef);

  const propertiesQuery = useMemoFirebase(() => (db && user) ? collection(db, 'properties') : null, [db, user]);
  const { data: allProperties, isLoading: isPropertiesLoading } = useCollection(propertiesQuery);

  const [contacts, setContacts] = useState<ContactRow[]>([]);

  useEffect(() => {
    if (!isUserLoading && !user) router.push('/');
  }, [user, isUserLoading, router]);

  useEffect(() => {
    if (existingList) {
      setListName(existingList.name || '');
      setSelectedPropertyIds(existingList.assignedProperties || []);
      setContacts((existingList.contacts || []).map((c: any, idx: number) => ({
        ...c,
        id: c.id || `c-${idx}`,
        isCustom: true // Allow editing all services in edit mode
      })));
    }
  }, [existingList]);

  const filteredProperties = useMemo(() => {
    if (!allProperties) return [];
    if (!searchTerm) return [];
    return allProperties.filter(p => 
      (p.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
      (p.address?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    ).slice(0, 10);
  }, [searchTerm, allProperties]);

  const toggleProperty = (pid: string) => {
    setSelectedPropertyIds(prev => 
      prev.includes(pid) ? prev.filter(id => id !== pid) : [...prev, pid]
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

  const handleRemoveService = (contactId: string) => {
    setContacts(contacts.filter(c => c.id !== contactId));
  };

  const handleUpdateContact = (contactId: string, field: keyof ContactRow, value: string) => {
    setContacts(contacts.map(c => c.id === contactId ? { ...c, [field]: value } : c));
  };

  const handleSave = async () => {
    if (!listName || !db || !user || !id) return;
    setIsSaving(true);
    
    try {
      const currentListRef = doc(db, 'ue_contact_lists', id as string);

      // Update the list
      await updateDoc(currentListRef, {
        name: listName,
        contacts: contacts.map(({ id, isCustom, ...rest }) => rest),
        updatedAt: new Date().toISOString(),
        assignedProperties: selectedPropertyIds
      });

      // Update properties - this is a simple sync (could be improved by diffing)
      selectedPropertyIds.forEach(propId => {
        updateDocumentNonBlocking(doc(db, 'properties', propId), {
          ueContactListId: id as string,
          updatedAt: new Date().toISOString()
        });
      });

      router.push('/admin/ue-contacts');
    } catch (error) {
      console.error("Error updating UE list:", error);
      setIsSaving(false);
    }
  };

  if (isUserLoading || isPropertiesLoading || isListLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin/ue-contacts"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary">Redigera UE-Lista</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => router.back()}>Avbryt</Button>
          <Button onClick={handleSave} className="bg-accent hover:bg-accent/90" disabled={isSaving || !listName}>
            {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            Spara Ändringar
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Koppling & Namn</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Namn på UE-lista</Label>
                <Input value={listName} onChange={(e) => setListName(e.target.value)} />
              </div>

              <div className="space-y-2 relative">
                <Label>Tilldela fastighet</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Sök..." className="pl-9" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                </div>
                {searchTerm && filteredProperties.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-auto">
                    {filteredProperties.map(p => {
                      const isSelected = selectedPropertyIds.includes(p.id);
                      return (
                        <button key={p.id} className="w-full text-left px-4 py-2 hover:bg-muted text-sm border-b last:border-0 flex justify-between items-center" onClick={() => toggleProperty(p.id)}>
                          <div><div className="font-bold">{p.name}</div><div className="text-xs text-muted-foreground">{p.address}</div></div>
                          {isSelected && <Check className="h-4 w-4 text-accent" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-bold text-muted-foreground uppercase">Valda fastigheter</Label>
                <div className="flex flex-wrap gap-2">
                  {selectedPropertyIds.map(pid => {
                    const p = allProperties?.find(prop => prop.id === pid);
                    return (
                      <Badge key={pid} variant="secondary" className="gap-1 pr-1 bg-primary/5 text-primary">
                        <span className="truncate max-w-[150px]">{p?.name || pid}</span>
                        <X className="h-3 w-3 cursor-pointer" onClick={() => toggleProperty(pid)} />
                      </Badge>
                    );
                  })}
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
              <Button size="sm" onClick={handleAddService} className="gap-2 bg-[#008766] hover:bg-[#008766]/90 text-white font-bold">
                <Plus className="h-4 w-4" /> Lägg till tjänst
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {contacts.map((contact) => (
                  <div key={contact.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end border-b pb-6 last:border-0 last:pb-0">
                    <div className="md:col-span-3 space-y-2">
                      <Label className="text-[10px] uppercase font-bold text-muted-foreground">Tjänst</Label>
                      <Input value={contact.service} onChange={(e) => handleUpdateContact(contact.id, 'service', e.target.value)} />
                    </div>
                    <div className="md:col-span-3 space-y-2">
                      <Label className="text-[10px] uppercase font-bold text-muted-foreground">Företag</Label>
                      <Input value={contact.company} onChange={(e) => handleUpdateContact(contact.id, 'company', e.target.value)} />
                    </div>
                    <div className="md:col-span-3 space-y-2">
                      <Label className="text-[10px] uppercase font-bold text-muted-foreground">Telefon</Label>
                      <Input value={contact.phone} onChange={(e) => handleUpdateContact(contact.id, 'phone', e.target.value)} />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <Label className="text-[10px] uppercase font-bold text-muted-foreground">E-post</Label>
                      <Input value={contact.email} onChange={(e) => handleUpdateContact(contact.id, 'email', e.target.value)} />
                    </div>
                    <div className="md:col-span-1 flex justify-end">
                      <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleRemoveService(contact.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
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
