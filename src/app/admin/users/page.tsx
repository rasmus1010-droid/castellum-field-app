
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Search, Edit2, Trash2, ArrowLeft, Loader2, Mail, Lock, UserX } from 'lucide-react';
import { collection, doc, deleteDoc } from 'firebase/firestore';
import { useFirestore, useCollection, useMemoFirebase, useUser } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AdminUsersList() {
  const db = useFirestore();
  const { user: currentUser, isUserLoading } = useUser();
  const [filterText, setFilterText] = useState('');
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !currentUser) {
      router.push('/');
    }
  }, [currentUser, isUserLoading, router]);

  const usersQuery = useMemoFirebase(() => (db && currentUser) ? collection(db, 'users') : null, [db, currentUser]);
  const { data: users, isLoading: isCollectionLoading } = useCollection(usersQuery);

  const handleDelete = async (id: string, name: string) => {
    console.log("DEBUG: Radering av användare startar:", { id, name });
    
    if (!db) return;
    
    const confirmed = window.confirm(`Är du säker på att du vill ta bort användaren "${name}"?`);
    if (!confirmed) return;

    try {
      const docRef = doc(db, 'users', id);
      console.log("DEBUG: Exekverar deleteDoc mot:", docRef.path);
      
      await deleteDoc(docRef);
      
      console.log("DEBUG: Radering lyckades!");
      toast({
        title: "Användare raderad",
        description: `${name} har tagits bort från systemet.`,
      });
    } catch (error: any) {
      console.error("DEBUG: RADERINGSFEL (User)!", error);
      toast({
        variant: "destructive",
        title: "Kunde inte radera användare",
        description: `Felkod: ${error.code}. Se konsolen för detaljer.`,
      });
    }
  };

  const filteredUsers = users?.filter(u => 
    !u.isSession && (
      (u.name?.toLowerCase() || '').includes(filterText.toLowerCase()) ||
      (u.email?.toLowerCase() || '').includes(filterText.toLowerCase()) ||
      (u.businessArea?.toLowerCase() || '').includes(filterText.toLowerCase())
    )
  ) || [];

  const isLoading = isUserLoading || isCollectionLoading;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">Hantera Användare</h1>
        </div>
        <Button className="bg-accent" asChild>
          <Link href="/admin/users/new">
            <Plus className="mr-2 h-4 w-4" /> Lägg till Användare
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Sök på namn, e-post eller område..." 
                className="pl-9"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed rounded-xl text-muted-foreground">
              {filterText ? "Inga matchande användare hittades." : "Inga användare hittades."}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Namn</TableHead>
                  <TableHead>E-post / Användare</TableHead>
                  <TableHead>Lösenord</TableHead>
                  <TableHead>Område</TableHead>
                  <TableHead>Roll</TableHead>
                  <TableHead className="text-right">Åtgärder</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[...filteredUsers].sort((a, b) => (a.name || '').localeCompare(b.name || '')).map((u) => (
                  <TableRow key={u.id} className={`hover:bg-muted/50 ${u.role === 'Inaktiv' ? 'opacity-50' : ''}`}>
                    <TableCell className="font-bold text-primary">
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${u.role === 'Inaktiv' ? 'bg-muted text-muted-foreground' : 'bg-primary/10 text-primary'}`}>
                          {u.role === 'Inaktiv' ? <UserX className="h-4 w-4" /> : (u.name ? u.name.charAt(0).toUpperCase() : '?')}
                        </div>
                        <div className="flex flex-col">
                          <span>{u.name}</span>
                          {u.role === 'Inaktiv' && <span className="text-[9px] uppercase font-bold text-destructive">Inaktiv</span>}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">
                      <div className="flex items-center gap-1">
                        <Mail className="h-3 w-3 text-muted-foreground" />
                        {u.email}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm font-mono text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Lock className="h-3 w-3" />
                        {u.password || '******'}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">{u.businessArea || '-'}</TableCell>
                    <TableCell className="text-sm">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        u.role === 'Admin' ? 'bg-accent/10 text-accent' : 
                        u.role === 'Inaktiv' ? 'bg-destructive/10 text-destructive' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        {u.role}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" asChild title="Redigera">
                          <Link href={`/admin/users/${u.id}/edit`}>
                            <Edit2 className="h-4 w-4 text-muted-foreground" />
                          </Link>
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => handleDelete(u.id, u.name)} 
                          title="Ta bort"
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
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
