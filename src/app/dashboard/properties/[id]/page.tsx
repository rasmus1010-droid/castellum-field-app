
"use client";

import { useParams, useRouter } from 'next/navigation';
import { FloorPlanViewer } from '@/components/properties/FloorPlanViewer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft, MapPin, Building, Info, FileText, Phone, User, ExternalLink, Loader2 } from 'lucide-react';
import { useFirestore, useDoc, useMemoFirebase, useCollection } from '@/firebase';
import { doc, collection } from 'firebase/firestore';
import Link from 'next/link';
import Image from 'next/image';

export default function PropertyDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const db = useFirestore();

  const propertyRef = useMemoFirebase(() => (db && id) ? doc(db, 'properties', id as string) : null, [db, id]);
  const { data: property, isLoading: isPropertyLoading } = useDoc(propertyRef);

  const ueListRef = useMemoFirebase(() => (db && property?.ueContactListId) ? doc(db, 'ue_contact_lists', property.ueContactListId) : null, [db, property?.ueContactListId]);
  const { data: ueList } = useDoc(ueListRef);

  const usersQuery = useMemoFirebase(() => db ? collection(db, 'users') : null, [db]);
  const { data: allUsers } = useCollection(usersQuery);

  if (isPropertyLoading) {
    return <div className="flex justify-center p-20"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div>;
  }

  if (!property) {
    return <div className="p-8 text-center">Fastigheten kunde inte hittas.</div>;
  }

  const getEmployeeName = (empId?: string) => {
    if (!empId || !allUsers) return 'Ej angiven';
    return allUsers.find(e => e.id === empId)?.name || 'Ej angiven';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary">{property.name}</h1>
          <p className="text-muted-foreground flex items-center gap-1">
            <MapPin className="h-4 w-4" /> {property.address}, {property.city}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Vänster kolumn: Info & Personal */}
        <div className="space-y-6">
          <Card className="overflow-hidden border-none shadow-lg">
            <div className="h-48 relative bg-muted">
              <Image 
                src={property.thumbnail || `https://picsum.photos/seed/${property.id}/600/400`} 
                alt={property.name} 
                fill 
                className="object-cover" 
              />
            </div>
            <CardHeader>
              <CardTitle className="text-xl">Fastighetsinformation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-muted rounded-lg">
                  <div className="text-[10px] font-bold text-muted-foreground uppercase">Affärsområde</div>
                  <div className="text-sm font-bold text-primary">{property.businessArea}</div>
                </div>
                <div className="p-3 bg-muted rounded-lg">
                  <div className="text-[10px] font-bold text-muted-foreground uppercase">Stad</div>
                  <div className="text-sm font-bold text-primary">{property.city}</div>
                </div>
              </div>
              
              <div className="space-y-3 pt-4 border-t">
                <h4 className="text-sm font-bold text-primary uppercase flex items-center gap-2">
                  <User className="h-4 w-4" /> Ansvarig Personal
                </h4>
                <div className="space-y-2">
                  {[
                    { label: 'Fastighetsansvarig', name: getEmployeeName(property.personnel?.propertyManager) },
                    { label: 'Teknisk förvaltare', name: getEmployeeName(property.personnel?.technicalManager) },
                    { label: 'Kommersiell förvaltare', name: getEmployeeName(property.personnel?.commercialManager) }
                  ].map((p, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{p.label}:</span>
                      <span className="font-semibold text-primary">{p.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl">Dokumentation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {property.floorPlanFiles?.length > 0 ? property.floorPlanFiles.map((f: any, i: number) => (
                <Button key={i} variant="outline" className="w-full justify-start gap-2 h-12 truncate" asChild>
                  <a href={f.url} target="_blank" rel="noopener noreferrer">
                    <FileText className="h-4 w-4 text-accent" />
                    {f.name}
                  </a>
                </Button>
              )) : (
                <Button variant="outline" className="w-full justify-start gap-2 h-12 opacity-50 cursor-not-allowed">
                  <FileText className="h-4 w-4" />
                  Inga ritningar uppladdade
                </Button>
              )}
              
              {property.otherDocsFiles?.length > 0 ? property.otherDocsFiles.map((f: any, i: number) => (
                <Button key={i} variant="outline" className="w-full justify-start gap-2 h-12 truncate" asChild>
                  <a href={f.url} target="_blank" rel="noopener noreferrer">
                    <FileText className="h-4 w-4 text-accent" />
                    {f.name}
                  </a>
                </Button>
              )) : (
                <Button variant="outline" className="w-full justify-start gap-2 h-12 opacity-50 cursor-not-allowed">
                  <FileText className="h-4 w-4" />
                  Inga övriga dokument
                </Button>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Höger kolumn: Ritningar & UE-kontakter */}
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="floorplans" className="w-full">
            <TabsList className="bg-muted p-1">
              <TabsTrigger value="floorplans">Ritningar & Hotspots</TabsTrigger>
              <TabsTrigger value="ue">Kontaktuppgifter UE</TabsTrigger>
            </TabsList>
            
            <TabsContent value="floorplans" className="mt-4">
              <Card className="border-none shadow-lg">
                <CardContent className="pt-6">
                  {property.floorPlans?.length > 0 ? (
                    <FloorPlanViewer plan={property.floorPlans[0]} />
                  ) : (
                    <div className="p-12 text-center border-2 border-dashed rounded-xl">
                      <Building className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Inga interaktiva ritningar tillgängliga för denna fastighet.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="ue" className="mt-4">
              <Card className="border-none shadow-lg overflow-hidden">
                <CardHeader className="bg-[#12332e] text-white">
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="h-5 w-5" />
                    Underentreprenörer
                  </CardTitle>
                  <CardDescription className="text-white/70">
                    Aktuella kontaktuppgifter för {property.name}.
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  {ueList ? (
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
                        {ueList.contacts.map((contact: any, i: number) => (
                          <TableRow key={i} className="hover:bg-accent/5">
                            <TableCell className="font-bold text-primary">{contact.service}</TableCell>
                            <TableCell>{contact.company}</TableCell>
                            <TableCell>{contact.phone}</TableCell>
                            <TableCell>{contact.email}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  ) : (
                    <div className="p-8 text-center text-muted-foreground">
                      Ingen UE-lista kopplad till denna fastighet.
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
