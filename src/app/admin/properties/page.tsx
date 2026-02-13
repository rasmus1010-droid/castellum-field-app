
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Search, Edit2, Trash2, ArrowLeft, Loader2, Building2 } from 'lucide-react';
import { collection, doc } from 'firebase/firestore';
import { useFirestore, useCollection, useMemoFirebase, useUser } from '@/firebase';
import { deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import Link from 'next/link';

export default function AdminPropertiesList() {
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const [filterText, setFilterText] = useState('');

  const propertiesQuery = useMemoFirebase(() => (db && user) ? collection(db, 'properties') : null, [db, user]);
  const { data: properties, isLoading: isCollectionLoading } = useCollection(propertiesQuery);

  const handleDelete = (id: string) => {
    if (!db || !window.confirm('Är du säker på att du vill ta bort denna fastighet?')) return;
    deleteDocumentNonBlocking(doc(db, 'properties', id));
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
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">Hantera Fastigheter</h1>
        </div>
        <Button className="bg-accent" asChild>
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
              {filterText ? "Inga matchande fastigheter hittades." : "Inga fastigheter hittades. Lägg till en ny eller använd Seed-knappen på Dashboarden."}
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
                  <TableRow key={prop.id} className="hover:bg-muted/50">
                    <TableCell className="font-bold text-primary">{prop.name}</TableCell>
                    <TableCell className="text-sm">{prop.address}</TableCell>
                    <TableCell className="text-sm">{prop.city}</TableCell>
                    <TableCell className="text-sm">{prop.businessArea}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" asChild title="Redigera">
                          <Link href={`/admin/properties/${prop.id}/edit`}>
                            <Edit2 className="h-4 w-4 text-muted-foreground" />
                          </Link>
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(prop.id)} title="Ta bort">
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
