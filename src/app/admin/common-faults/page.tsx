
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Search, Edit2, ArrowLeft, Loader2, AlertCircle, Bomb } from 'lucide-react';
import { collection, doc, deleteDoc } from 'firebase/firestore';
import { useFirestore, useCollection, useMemoFirebase, useUser } from '@/firebase';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function AdminCommonFaultsList() {
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const [filterText, setFilterText] = useState('');
  const router = useRouter();

  useEffect(() => {
    console.log("NUKLEÄR FELSÖKNING: AdminCommonFaultsList har mountat");
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const faultsQuery = useMemoFirebase(() => (db && user) ? collection(db, 'common_faults') : null, [db, user]);
  const { data: faults, isLoading: isCollectionLoading } = useCollection(faultsQuery);

  // EXTREM RADERING: Ingen confirm, direkt anrop
  const nuclearDelete = async (id: string, title: string) => {
    // Om detta inte syns så triggas inte funktionen alls
    window.alert(`STARTAR RADERING AV: ${title} (${id})`);
    console.log("DEBUG: nuclearDelete startar för:", id);

    if (!db) {
      window.alert("FEL: Databasen är inte redo!");
      return;
    }

    try {
      const docRef = doc(db, 'common_faults', id);
      await deleteDoc(docRef);
      
      window.alert("SUCCESS: Dokumentet raderat från Firestore!");
      toast({ title: "Borttaget", description: "Felet har raderats." });
    } catch (error: any) {
      console.error("DEBUG: RADERINGSFEL!", error);
      window.alert(`MISSLYCKADES: ${error.message}`);
    }
  };

  const filteredFaults = (faults || []).filter(f => 
    (f.title?.toLowerCase() || '').includes(filterText.toLowerCase()) ||
    (f.category?.toLowerCase() || '').includes(filterText.toLowerCase())
  );

  const isLoading = isUserLoading || isCollectionLoading;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild type="button">
            <Link href="/admin"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">Vanliga fel & åtgärder</h1>
        </div>
        <Button className="bg-accent" asChild type="button">
          <Link href="/admin/common-faults/new">
            <Plus className="mr-2 h-4 w-4" /> Nytt fel
          </Link>
        </Button>
      </div>

      {/* NUKLEÄR TESTPANEL - Ligger överst för att undvika overlays */}
      <div className="p-6 bg-red-600 text-white rounded-xl shadow-2xl border-4 border-red-900 space-y-4">
        <div className="flex items-center gap-3">
          <Bomb className="h-8 w-8 animate-bounce" />
          <h2 className="text-2xl font-black uppercase italic">Nukleär raderings-test</h2>
        </div>
        <p className="font-bold text-sm">Om knapparna i tabellen inte fungerar, testa denna. Den raderar första felet den hittar direkt.</p>
        
        {faults && faults.length > 0 ? (
          <button
            type="button"
            onPointerDown={() => nuclearDelete(faults[0].id, faults[0].title)}
            className="w-full bg-white text-red-600 py-4 rounded-lg font-black text-xl hover:bg-yellow-400 transition-colors shadow-inner"
          >
            RADERA: "{faults[0].title}" NU (INGEN BEKRÄFTELSE)
          </button>
        ) : (
          <div className="p-4 bg-red-800 rounded border border-red-400 text-center font-bold">
            INGA FEL HITTADES I DATABASEN
          </div>
        )}
        
        <div className="grid grid-cols-2 gap-4 pt-2 text-[10px] font-mono opacity-80 uppercase tracking-widest">
          <div>User: {user?.email}</div>
          <div>Status: {db ? 'DATABASE ONLINE' : 'DATABASE OFFLINE'}</div>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3 border-b bg-muted/10">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Sök på titel eller kategori..." 
                className="pl-9"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filteredFaults.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed rounded-xl text-muted-foreground my-8">
              {filterText ? "Inga matchande fel hittades." : "Inga fel registrerade än."}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12"></TableHead>
                  <TableHead>Titel</TableHead>
                  <TableHead>Kategori</TableHead>
                  <TableHead className="text-right">Åtgärder</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[...filteredFaults].sort((a, b) => (a.category || '').localeCompare(b.category || '') || (a.title || '').localeCompare(b.title || '')).map((fault) => (
                  <TableRow key={fault.id} className="hover:bg-muted/50 transition-colors">
                    <TableCell>
                      <AlertCircle className="h-5 w-5 text-accent/60" />
                    </TableCell>
                    <TableCell className="font-bold text-primary">{fault.title}</TableCell>
                    <TableCell className="text-sm">
                      <span className="px-2 py-0.5 rounded-full bg-muted text-[10px] font-bold uppercase tracking-wider border">
                        {fault.category}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-4 items-center">
                        <button 
                          type="button"
                          onPointerDown={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            nuclearDelete(fault.id, fault.title);
                          }}
                          style={{ 
                            backgroundColor: '#991b1b', 
                            color: 'white', 
                            padding: '8px 16px', 
                            borderRadius: '6px', 
                            fontSize: '11px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            border: 'none'
                          }}
                        >
                          RADERA NU
                        </button>

                        <Button variant="ghost" size="icon" asChild title="Redigera" type="button">
                          <Link href={`/admin/common-faults/${fault.id}/edit`}>
                            <Edit2 className="h-4 w-4 text-muted-foreground" />
                          </Link>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
