
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Search, Edit2, ArrowLeft, Loader2, AlertCircle, bug } from 'lucide-react';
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
  
  // SUPER DEBUG STATE
  const [debugLog, setDebugLog] = useState<string[]>([]);
  const [version] = useState(new Date().toLocaleTimeString());

  const addLog = (msg: string) => {
    console.log(`SUPER-DEBUG: ${msg}`);
    setDebugLog(prev => [...prev, `${new Date().toLocaleTimeString()}: ${msg}`].slice(-8));
  };

  useEffect(() => {
    addLog("Komponenten har mountat");
    
    // Lyssna på ALLA klick på hela fönstret
    const handleGlobalClick = (e: PointerEvent) => {
      addLog(`Global Click på X:${e.clientX} Y:${e.clientY} - Target: ${(e.target as HTMLElement).tagName}`);
    };
    
    window.addEventListener('pointerdown', handleGlobalClick);
    return () => window.removeEventListener('pointerdown', handleGlobalClick);
  }, []);

  const faultsQuery = useMemoFirebase(() => (db && user) ? collection(db, 'common_faults') : null, [db, user]);
  const { data: faults, isLoading: isCollectionLoading } = useCollection(faultsQuery);

  const handleDelete = async (id: string, title: string) => {
    addLog(`FÖRSÖKER RADERA: ${title} (${id})`);
    if (!db) {
      addLog("FEL: Databas ej redo");
      return;
    }

    try {
      const docRef = doc(db, 'common_faults', id);
      await deleteDoc(docRef);
      addLog("SUCCESS: Dokument raderat från Firestore!");
      toast({ title: "Borttaget", description: `"${title}" har raderats.` });
    } catch (error: any) {
      addLog(`FIREBASE FEL: ${error.message}`);
      toast({ title: "Fel vid radering", description: error.message, variant: "destructive" });
    }
  };

  const filteredFaults = (faults || []).filter(f => 
    (f.title?.toLowerCase() || '').includes(filterText.toLowerCase()) ||
    (f.category?.toLowerCase() || '').includes(filterText.toLowerCase())
  );

  const isLoading = isUserLoading || isCollectionLoading;

  return (
    <div className="relative space-y-6">
      {/* FLYTANDE DEBUG PANEL */}
      <div className="fixed top-20 right-4 z-[10000] w-80 bg-black/90 text-green-400 p-4 rounded-xl shadow-2xl border-2 border-green-500 font-mono text-[10px] pointer-events-none">
        <div className="flex justify-between border-b border-green-500 pb-1 mb-2">
          <span className="font-bold uppercase text-white">Event Monitor v2</span>
          <span>{version}</span>
        </div>
        <div className="space-y-1">
          {debugLog.map((log, i) => <div key={i} className="leading-tight">{log}</div>)}
          {debugLog.length === 0 && <div className="italic text-gray-500">Väntar på interaktion...</div>}
        </div>
        <div className="mt-2 pt-2 border-t border-green-500/30 text-white/50">
          Status: {db ? "DB OK" : "DB WAIT"} | User: {user?.email ? "LOGGED IN" : "NO AUTH"}
        </div>
      </div>

      {/* FIXED BUTTON TEST (Om allt annat är blockerat) */}
      <div className="fixed top-4 left-4 z-[10000]">
        <button
          type="button"
          onPointerDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addLog("FIXED BUTTON: Klickad!");
            alert("Fixed button fungerar! Om du ser detta når events fram.");
          }}
          className="bg-orange-500 text-white px-4 py-2 rounded-full font-bold shadow-2xl hover:bg-orange-600 active:scale-95 transition-all"
        >
          FORCE TEST BUTTON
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
                        <button 
                          type="button"
                          onPointerDown={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleDelete(fault.id, fault.title);
                          }}
                          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-[10px] font-bold uppercase shadow-sm active:scale-90 transition-all"
                        >
                          RADERA NU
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
