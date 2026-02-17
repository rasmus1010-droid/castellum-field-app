
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Search, Edit2, Trash2, ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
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

  // DEBUG: Kontrollera om komponenten ens laddas in i webbläsaren
  useEffect(() => {
    console.log("DEBUG: Komponenten AdminCommonFaultsList har mountat (laddats)");
    if (typeof window !== 'undefined') {
      console.log("DEBUG: Window-objektet är tillgängligt");
    }
  }, []);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const faultsQuery = useMemoFirebase(() => (db && user) ? collection(db, 'common_faults') : null, [db, user]);
  const { data: faults, isLoading: isCollectionLoading } = useCollection(faultsQuery);

  const handleDelete = async (id: string, title: string) => {
    // STEG 1: TOTAL BYPASS - TESTA OM EVENTET ENS TAS EMOT
    console.log("DEBUG: Klick mottaget för ID:", id);
    alert(`DEBUG: Klick på RADERA för "${title}" mottaget!`);
    
    if (!db) {
      alert("DEBUG ERROR: Databasen (db) saknas!");
      return;
    }
    
    const confirmed = window.confirm(`ÄR DU HELT SÄKER? Detta tar bort "${title}" för alltid.`);
    if (!confirmed) {
      console.log("DEBUG: Radering avbruten av användare.");
      return;
    }

    try {
      console.log("DEBUG: Startar deleteDoc mot: common_faults/" + id);
      const docRef = doc(db, 'common_faults', id);
      
      await deleteDoc(docRef);
      
      console.log("DEBUG: Radering lyckades i Firestore!");
      alert("DEBUG SUCCESS: Dokumentet raderat!");
      toast({ title: "Fel raderat", description: `"${title}" har tagits bort.` });
    } catch (error: any) {
      console.error("DEBUG: RADERINGSFEL!", error);
      alert(`DEBUG FAIL: Kunde inte radera. Kod: ${error.code}. Meddelande: ${error.message}`);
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
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">Vanliga fel & åtgärder</h1>
        </div>
        <div className="flex gap-2">
          <Button className="bg-accent" asChild>
            <Link href="/admin/common-faults/new">
              <Plus className="mr-2 h-4 w-4" /> Nytt fel
            </Link>
          </Button>
        </div>
      </div>

      {/* FELSÖKNINGS-SEKTION */}
      <div className="p-4 bg-yellow-100 border-2 border-yellow-400 rounded-lg space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-bold text-yellow-800 uppercase text-sm">Felsökningsläge (Steg 3):</span>
          <button 
            type="button"
            onClick={() => {
              console.log("DEBUG: Testknapp tryckt");
              alert("TEST OK: Knappar på denna sida fungerar!");
            }}
            className="bg-black text-white px-4 py-2 rounded font-bold hover:bg-gray-800 transition-all active:scale-95"
          >
            TESTA ALLA KNAPPAR (ALERT)
          </button>
        </div>
        <p className="text-[10px] text-yellow-700">
          Om du inte ser en alert när du trycker på knappen ovan, eller på "RADERA" i listan nedan, berätta det för mig.
        </p>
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
                      <div className="flex justify-end gap-2">
                        {/* ULTRASIMPEL RADERINGSKNAPP FÖR DEBUG */}
                        <button 
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleDelete(fault.id, fault.title);
                          }}
                          className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded flex items-center gap-1 text-[10px] font-black transition-all shadow-sm active:scale-95"
                        >
                          <Trash2 className="h-3 w-3" /> RADERA NU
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
