
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Search, Edit2, Trash2, ArrowLeft, Loader2 } from 'lucide-react';
import { collection, doc, deleteDoc } from 'firebase/firestore';
import { useFirestore, useCollection, useMemoFirebase, useUser } from '@/firebase';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function AdminUEContacts() {
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const router = useRouter();
  
  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const ueQuery = useMemoFirebase(() => (db && user) ? collection(db, 'ue_contact_lists') : null, [db, user]);
  const { data: lists, isLoading: isCollectionLoading } = useCollection(ueQuery);
  
  const [filterText, setFilterText] = useState('');

  const handleDelete = async (id: string, name: string) => {
    console.log("DEBUG: Radering av UE-lista startar:", { id, name });
    
    if (!db) return;
    
    const confirmed = window.confirm(`Är du säker på att du vill ta bort UE-listan "${name}"?`);
    if (!confirmed) return;

    try {
      const docRef = doc(db, 'ue_contact_lists', id);
      console.log("DEBUG: Exekverar deleteDoc mot:", docRef.path);
      
      await deleteDoc(docRef);
      
      console.log("DEBUG: Radering lyckades!");
      toast({
        title: "Lista raderad",
        description: `"${name}" har tagits bort.`
      });
    } catch (error: any) {
      console.error("DEBUG: RADERINGSFEL (UE List)!", error);
      toast({
        variant: "destructive",
        title: "Kunde inte radera lista",
        description: `Felkod: ${error.code}. Se konsolen för detaljer.`
      });
    }
  };

  const filteredLists = lists?.filter(l => 
    l.name.toLowerCase().includes(filterText.toLowerCase()) ||
    (l.businessArea && l.businessArea.toLowerCase().includes(filterText.toLowerCase()))
  ) || [];

  const isLoading = isUserLoading || isCollectionLoading;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary">Kontaktuppgifter UE</h1>
        </div>
        <Button className="bg-accent" asChild>
          <Link href="/admin/ue-contacts/new">
            <Plus className="mr-2 h-4 w-4" /> Skapa Ny UE-Lista
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Filter & Sök</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Sök lista</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    className="pl-9" 
                    placeholder="Namn eller område..." 
                    value={filterText}
                    onChange={(e) => setFilterText(e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-3 space-y-6">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filteredLists.length === 0 ? (
            <div className="text-center p-12 border-2 border-dashed rounded-xl text-muted-foreground">
              {filterText ? "Inga matchande listor hittades." : "Inga UE-listor hittades."}
            </div>
          ) : (
            filteredLists.sort((a, b) => a.name.localeCompare(b.name)).map(list => (
              <Card key={list.id} className="overflow-hidden shadow-md">
                <CardHeader className="bg-[#12332e] text-white flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">{list.name}</CardTitle>
                    <CardDescription className="text-white/70">
                      {list.contacts?.length || 0} tjänster totalt
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="secondary" size="sm" className="bg-white/10 hover:bg-white/20 border-none text-white" asChild>
                      <Link href={`/admin/ue-contacts/${list.id}/edit`}>
                        <Edit2 className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => handleDelete(list.id, list.name)}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead className="font-bold">Tjänst</TableHead>
                        <TableHead className="font-bold">Företag</TableHead>
                        <TableHead className="font-bold">Telefon</TableHead>
                        <TableHead className="font-bold">E-post</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {list.contacts?.slice(0, 2).map((contact: any, idx: number) => (
                        <TableRow key={idx} className="hover:bg-accent/5">
                          <TableCell className="font-bold text-primary">{contact.service}</TableCell>
                          <TableCell>{contact.company}</TableCell>
                          <TableCell>{contact.phone}</TableCell>
                          <TableCell>{contact.email}</TableCell>
                        </TableRow>
                      ))}
                      {list.contacts?.length > 2 && (
                        <TableRow>
                          <TableCell colSpan={4} className="text-center text-muted-foreground text-[10px] py-1.5 bg-muted/20 font-bold uppercase tracking-wider">
                            + {list.contacts.length - 2} till tjänster... (Redigera för att se alla)
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
