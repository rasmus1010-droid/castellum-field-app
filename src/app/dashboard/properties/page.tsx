"use client";

import { useMemo, useState } from 'react';
import { useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { doc, collection } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, MapPin, Building2, Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function MyPropertiesPage() {
  const { user, isUserLoading: isAuthLoading } = useUser();
  const db = useFirestore();
  const [filterText, setFilterText] = useState('');

  // 1. Hämta inloggnings-sessionen för att få Master-ID
  const sessionRef = useMemoFirebase(() => (db && user) ? doc(db, 'users', user.uid) : null, [db, user]);
  const { data: sessionData, isLoading: isSessionLoading } = useDoc(sessionRef);

  // 2. Hämta Master-profilen
  const masterId = sessionData?.masterId || (user?.uid && !sessionData?.isSession ? user.uid : null);
  const profileRef = useMemoFirebase(() => (db && masterId) ? doc(db, 'users', masterId) : null, [db, masterId]);
  const { data: profile, isLoading: isProfileLoading } = useDoc(profileRef);

  // 3. Hämta all data för fastigheterna
  const propertiesQuery = useMemoFirebase(() => db ? collection(db, 'properties') : null, [db]);
  const { data: allProperties, isLoading: isPropertiesLoading } = useCollection(propertiesQuery);

  const assignedProps = useMemo(() => {
    if (!allProperties || !profile?.assignedProperties) return [];
    let filtered = allProperties.filter(p => profile.assignedProperties.includes(p.id));
    
    if (filterText) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(filterText.toLowerCase()) ||
        p.address.toLowerCase().includes(filterText.toLowerCase()) ||
        p.city.toLowerCase().includes(filterText.toLowerCase())
      );
    }
    return filtered;
  }, [allProperties, profile, filterText]);

  const isLoading = isAuthLoading || isSessionLoading || isProfileLoading || isPropertiesLoading;

  if (isLoading) {
    return <div className="flex justify-center p-20"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dashboard"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">Mina Fastigheter</h1>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center mb-8">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Sök bland dina fastigheter..." 
            className="pl-9"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
          />
        </div>
        <div className="text-sm text-muted-foreground">
          Visar {assignedProps.length} objekt
        </div>
      </div>

      {assignedProps.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed rounded-2xl bg-muted/30">
          <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-bold text-primary">Inga fastigheter hittades</h3>
          <p className="text-muted-foreground max-w-xs mx-auto mt-2">
            Antingen har inga fastigheter tilldelats dig än, eller så matchar din sökning inget objekt.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {assignedProps.sort((a, b) => a.name.localeCompare(b.name)).map((prop) => {
            const hasManualThumbnail = prop.thumbnail && (prop.thumbnail.startsWith('http') || prop.thumbnail.startsWith('data:'));
            const imageUrl = hasManualThumbnail ? prop.thumbnail : `https://picsum.photos/seed/${prop.id}/600/400`;

            return (
              <Link key={prop.id} href={`/dashboard/properties/${prop.id}`}>
                <Card className="group hover:shadow-lg transition-all border-none ring-1 ring-border bg-white overflow-hidden flex flex-col h-full">
                  <div className="h-40 relative bg-muted">
                    <Image 
                      src={imageUrl} 
                      alt={prop.name} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-500" 
                      unoptimized={imageUrl.startsWith('data:')}
                      onError={(e) => {
                        (e.target as any).src = `https://picsum.photos/seed/${prop.id}/600/400`;
                      }}
                    />
                    <div className="absolute bottom-2 left-2">
                      <div className="bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-bold text-primary uppercase shadow-sm">
                        {prop.city}
                      </div>
                    </div>
                  </div>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xl text-primary group-hover:text-[#008766] transition-colors">{prop.name}</CardTitle>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" />
                      {prop.address}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1" />
                  <div className="px-6 pb-6 mt-auto">
                    <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
                      Visa detaljer
                    </Button>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
