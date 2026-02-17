
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Search, Edit2, ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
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
    console.log("DEBUG: Komponenten AdminCommonFaultsList har mountat");
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const faultsQuery = useMemoFirebase(() => (db && user) ? collection(db, 'common_faults') : null, [db, user]);
  const { data: faults, isLoading: isCollectionLoading } = useCollection(faultsQuery);

  const handleDelete = async (id: string, title: string) => {
    if (!db) return;
    
    // Vi använder window.confirm men med onPointerDown för att fånga klicket tidigt
    const confirmed = window.confirm(`Säker på att radera "${title}"?`);
    if (!confirmed) return;

    try {
      console.log("DEBUG: Försöker radera ID:", id);
      const docRef = doc(db, 'common_faults', id);
      await deleteDoc(docRef);
      console.log("DEBUG: Radering lyckades");
      toast({ title: "Borttaget", description: `"${title}" har raderats.` });
    } catch (error: any) {
      console.error("DEBUG: Raderingsfel:", error);
      toast({ title: "Fel vid radering", description: error.message, variant: "destructive" });
    }
  };

  const filteredFaults = (faults || []).filter(f => 
    (f.title?.toLowerCase() || '').includes(filterText.toLowerCase()) ||
    (f.category?.toLowerCase() || '').includes(filterText.toLowerCase())
  );

  const isLoading = isUserLoading || isCollectionLoading;

  return (
    <div className="space-y-6">
      {/* STEG 1: RÖD TESTKNAPP – BYPASSAR ALL LOGIK */}
      <div style={{ background: "red", padding: "20px", margin: "20px 0", border: "5px solid black", zIndex: 9999, borderRadius: "12px" }}>
        <button
          type="button"
          style={{ fontSize: "20px", padding: "15px 30px", background: "white", color: "red", fontWeight: "bold", cursor: "pointer" }}
          onPointerDown={(e) => {
            e.stopPropagation();
            console.log("RÖD TESTKNAPP – onPointerDown triggad!");
            alert("Röd testknapp funkar – event når hit! Om du ser detta funkar grund-interaktionen.");
          }}
          onClick={(e) => {
            e.stopPropagation();
            console.log("RÖD TESTKNAPP – onClick triggad!");
          }}
        >
          TEST – RÖD KNAPP (Klicka här först)
        </button>
      </div>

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
                        {/* STEG 3: APPLICERAR DET FUNGERANDE MÖNSTRET PÅ RIKTIGA KNAPPEN */}
                        <button 
                          type="button"
                          onPointerDown={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleDelete(fault.id, fault.title);
                          }}
                          onClick={(e) => e.stopPropagation()}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-md text-[10px] font-bold uppercase shadow-sm transition-all active:scale-95"
                        >
                          RADERA
                        </button>
                        <Button variant="ghost" size="icon" asChild title="Redigera" type="button" className="h-8 w-8">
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
