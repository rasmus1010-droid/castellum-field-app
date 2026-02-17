
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Search, Edit2, ArrowLeft, Loader2 } from 'lucide-react';
import { collection, doc, deleteDoc } from 'firebase/firestore';
import { useFirestore, useCollection, useMemoFirebase, useUser } from '@/firebase';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function AdminPropertiesList() {
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const [filterText, setFilterText] = useState('');
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const propertiesQuery = useMemoFirebase(() => (db && user) ? collection(db, 'properties') : null, [db, user]);
  const { data: properties, isLoading: isCollectionLoading } = useCollection(propertiesQuery);

  const handleDelete = async (id: string, name: string) => {
    if (!db) return;
    const confirmed = window.confirm(`Radera fastigheten "${name}"?`);
    if (!confirmed) return;

    try {
      await deleteDoc(doc(db, 'properties', id));
      toast({ title: "Fastighet raderad", description: `"${name}" har tagits bort.` });
    } catch (error: any) {
      toast({ title: "Fel vid radering", description: error.message, variant: "destructive" });
    }
  };

  const filteredProperties = properties?.filter(p => 
    p.name.toLowerCase().includes(filterText.toLowerCase()) ||
    p.address.toLowerCase().includes(filterText.toLowerCase()) ||
    p.businessArea.toLowerCase().includes(filterText.toLowerCase()) ||
    p.city.toLowerCase().includes(filterText.toLowerCase())
  ) || [];

  const isLoading = isUserLoading || isCollectionLoading;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild type="button">
            <Link href="/admin"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">Hantera Fastigheter</h1>
        </div>
        <Button className="bg-accent" asChild type="button">
          <Link href="/admin/properties/new">
            <Plus className="mr-2 h-4 w-4" /> Lägg till Fastighet
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Sök på namn, adress, område eller stad..." 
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
          ) : filteredProperties.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed rounded-xl text-muted-foreground">
              {filterText ? "Inga matchande fastigheter hittades." : "Inga fastigheter hittades."}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fastighetsbeteckning</TableHead>
                  <TableHead>Adress</TableHead>
                  <TableHead>Stad</TableHead>
                  <TableHead>Affärsområde</TableHead>
                  <TableHead className="text-right">Åtgärder</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProperties.sort((a, b) => a.name.localeCompare(b.name)).map((prop) => (
                  <TableRow key={prop.id} className="hover:bg-muted/50 transition-colors">
                    <TableCell className="font-bold text-primary">{prop.name}</TableCell>
                    <TableCell className="text-sm">{prop.address}</TableCell>
                    <TableCell className="text-sm">{prop.city}</TableCell>
                    <TableCell className="text-sm">{prop.businessArea}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-4 items-center">
                        <button 
                          type="button"
                          onPointerDown={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleDelete(prop.id, prop.name);
                          }}
                          onClick={(e) => e.stopPropagation()}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-md text-[10px] font-bold uppercase shadow-sm transition-all active:scale-95"
                        >
                          RADERA
                        </button>
                        <Button variant="ghost" size="icon" asChild title="Redigera" type="button" className="h-8 w-8">
                          <Link href={`/admin/properties/${prop.id}/edit`}>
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
