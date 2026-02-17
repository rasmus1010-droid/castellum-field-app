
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

  // DEBUG: Kontrollera att komponenten lever
  useEffect(() => {
    console.log("TOTAL FELSÖKNING: AdminCommonFaultsList har mountat");
    if (!isUserLoading && !user) {
      console.warn("DEBUG: Ingen användare hittades, omdirigerar...");
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const faultsQuery = useMemoFirebase(() => (db && user) ? collection(db, 'common_faults') : null, [db, user]);
  const { data: faults, isLoading: isCollectionLoading } = useCollection(faultsQuery);

  // TOTAL FELSÖKNING: Direkt radering med råa anrop
  const forceDelete = async (id: string, title: string) => {
    console.log("DEBUG: forceDelete anropat för:", id);
    
    // Vi använder window.confirm för att vara 100% säkra på att vi stannar upp exekveringen
    const confirmed = window.confirm(`VILL DU RADERA: ${title}?\nDetta går inte att ångra.`);
    if (!confirmed) {
      console.log("DEBUG: Radering avbruten av användaren.");
      return;
    }

    if (!db) {
      alert("FEL: Databasen (db) är inte redo!");
      return;
    }

    try {
      console.log(`DEBUG: Skickar deleteDoc till path: common_faults/${id}`);
      const docRef = doc(db, 'common_faults', id);
      await deleteDoc(docRef);
      
      console.log("DEBUG: RADERING LYCKADES!");
      alert("KLART: Dokumentet har tagits bort från databasen.");
      toast({ title: "Borttaget", description: "Felet har raderats." });
    } catch (error: any) {
      console.error("DEBUG: RADERINGSFEL!", error);
      alert(`MISSLYCKADES: ${error.message}`);
      toast({ 
        variant: "destructive", 
        title: "Kunde inte radera", 
        description: error.message 
      });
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

      {/* DEBUG PANEL */}
      <div className="p-4 bg-yellow-100 border-2 border-yellow-400 rounded-lg text-xs font-mono">
        <p className="font-bold">DEBUG STATUS:</p>
        <p>User: {user?.email || 'Inte inloggad'}</p>
        <p>DB Ready: {db ? 'JA' : 'NEJ'}</p>
        <p>Antal fel: {faults?.length || 0}</p>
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
                        {/* RÅ HTML-KNAPP FÖR ATT BYPASSA ALL CSS/SHADCN LOGIK */}
                        <button 
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            forceDelete(fault.id, fault.title);
                          }}
                          style={{ 
                            backgroundColor: '#fee2e2', 
                            color: '#991b1b', 
                            padding: '8px 12px', 
                            borderRadius: '6px', 
                            border: '1px solid #f87171',
                            fontSize: '11px',
                            fontWeight: 'bold',
                            cursor: 'pointer'
                          }}
                        >
                          RADERA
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
