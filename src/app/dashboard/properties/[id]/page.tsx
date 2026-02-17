
"use client";

import { useParams, useRouter } from 'next/navigation';
import { useState, useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ArrowLeft, MapPin, Info, FileText, Phone, User, ExternalLink, Loader2, Search, Mail, Download } from 'lucide-react';
import { useFirestore, useDoc, useMemoFirebase, useCollection } from '@/firebase';
import { doc, collection } from 'firebase/firestore';
import Image from 'next/image';

export default function PropertyDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const db = useFirestore();
  const [colleagueSearch, setColleagueSearch] = useState('');

  const propertyRef = useMemoFirebase(() => (db && id) ? doc(db, 'properties', id as string) : null, [db, id]);
  const { data: property, isLoading: isPropertyLoading } = useDoc(propertyRef);

  const ueListRef = useMemoFirebase(() => (db && property?.ueContactListId) ? doc(db, 'ue_contact_lists', property.ueContactListId) : null, [db, property?.ueContactListId]);
  const { data: ueList } = useDoc(ueListRef);

  const usersQuery = useMemoFirebase(() => db ? collection(db, 'users') : null, [db]);
  const { data: allUsers } = useCollection(usersQuery);

  const propertyImage = useMemo(() => {
    if (!property) return null;
    const hasManualThumbnail = property.thumbnail && (property.thumbnail.startsWith('http') || property.thumbnail.startsWith('data:'));
    return hasManualThumbnail ? property.thumbnail : `/properties/${property.id}.jpg`;
  }, [property]);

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

  // Filtrera bort inaktiva och sessions-dokument från kollegalistan
  const filteredColleagues = allUsers?.filter(u => 
    !u.isSession && u.role !== 'Inaktiv' && (
      u.name?.toLowerCase().includes(colleagueSearch.toLowerCase()) ||
      u.businessArea?.toLowerCase().includes(colleagueSearch.toLowerCase())
    )
  ) || [];

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(property.address + ', ' + property.city)}`;

  // Definiera alla möjliga roller för att kunna filtrera dem
  const personnelData = [
    { label: 'Fastighetsansvarig', id: property.personnel?.propertyManager },
    { label: 'Teknisk förvaltare', id: property.personnel?.technicalManager },
    { label: 'Bitr. teknisk förvaltare', id: property.personnel?.assistantTechnicalManager },
    { label: 'Kommersiell förvaltare', id: property.personnel?.commercialManager },
    { label: 'Bitr. kommersiell förvaltare', id: property.personnel?.assistantCommercialManager }
  ].filter(p => p.id && p.id.trim() !== '');

  return (
    <div className="space-y-6 pb-20">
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
        <div className="space-y-6">
          <Card className="overflow-hidden border-none shadow-lg">
            <div className="h-48 relative bg-muted">
              {propertyImage && (
                <Image 
                  src={propertyImage} 
                  alt={property.name} 
                  fill 
                  className="object-cover"
                  unoptimized={propertyImage.startsWith('data:')}
                  onError={(e) => {
                    (e.target as any).src = `https://picsum.photos/seed/${property.id}/600/400`;
                  }}
                />
              )}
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

              <div className="space-y-3 pt-2">
                <div className="text-[10px] font-bold text-muted-foreground uppercase">Hitta hit</div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full gap-2 text-xs border-accent/20 hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-200" 
                  asChild
                >
                  <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
                    <MapPin className="h-3 w-3 text-accent" />
                    Visa på Google Maps
                  </a>
                </Button>
              </div>
              
              <div className="space-y-3 pt-4 border-t">
                <h4 className="text-sm font-bold text-primary uppercase flex items-center gap-2">
                  <User className="h-4 w-4" /> Ansvarig Personal
                </h4>
                <div className="space-y-3">
                  {personnelData.length > 0 ? (
                    personnelData.map((p, i) => (
                      <div key={i} className="flex flex-col border-b border-muted last:border-0 pb-2 last:pb-0">
                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-tight">{p.label}</span>
                        <span className="font-semibold text-primary text-sm">{getEmployeeName(p.id)}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs italic text-muted-foreground">Ingen personal angiven.</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="ritningar" className="w-full">
            <TabsList className="bg-muted p-1 flex flex-wrap h-auto">
              <TabsTrigger value="ritningar" className="flex-1">Ritningar</TabsTrigger>
              <TabsTrigger value="ue" className="flex-1">UE-kontakter</TabsTrigger>
              <TabsTrigger value="colleagues" className="flex-1">Dina kollegor</TabsTrigger>
              <TabsTrigger value="emergency" className="flex-1">Jourinstruktioner</TabsTrigger>
              <TabsTrigger value="notes" className="flex-1">Övrigt</TabsTrigger>
            </TabsList>
            
            <TabsContent value="ritningar" className="mt-4">
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <CardTitle className="text-lg">Fastighetsritningar</CardTitle>
                  <CardDescription>Nedladdningsbara planritningar och dokument.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  {property.floorPlanFiles && property.floorPlanFiles.length > 0 ? (
                    property.floorPlanFiles.map((f: any, i: number) => (
                      <Button key={i} variant="outline" className="w-full justify-start gap-2 h-12 truncate" asChild>
                        <a href={f.url} download={f.name}>
                          <FileText className="h-4 w-4 text-accent" />
                          {f.name}
                          <Download className="h-3 w-3 ml-auto opacity-50" />
                        </a>
                      </Button>
                    ))
                  ) : (
                    <div className="p-8 text-center text-muted-foreground border-2 border-dashed rounded-xl">
                      Inga ritningar uppladdade.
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
                            <TableCell>
                              <a href={`tel:${contact.phone}`} className="text-accent hover:underline">
                                {contact.phone}
                              </a>
                            </TableCell>
                            <TableCell>
                              <a href={`mailto:${contact.email}`} className="text-accent hover:underline">
                                {contact.email}
                              </a>
                            </TableCell>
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

            <TabsContent value="colleagues" className="mt-4">
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <CardTitle>Dina kollegor</CardTitle>
                      <CardDescription>Sök efter medarbetare och kontaktuppgifter</CardDescription>
                    </div>
                    <div className="relative w-full md:w-64">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input 
                        placeholder="Sök kollega..." 
                        className="pl-9" 
                        value={colleagueSearch}
                        onChange={(e) => setColleagueSearch(e.target.value)}
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <ScrollArea className="h-[400px]">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/50">
                          <TableHead>Namn</TableHead>
                          <TableHead>Område</TableHead>
                          <TableHead>Mobil</TableHead>
                          <TableHead>E-post</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredColleagues.sort((a, b) => (a.name || '').localeCompare(b.name || '')).map((col) => (
                          <TableRow key={col.id} className="hover:bg-accent/5">
                            <TableCell className="font-bold text-primary">{col.name}</TableCell>
                            <TableCell className="text-xs">{col.businessArea || '-'}</TableCell>
                            <TableCell className="text-sm">
                              {col.mobile || col.phone ? (
                                <a href={`tel:${col.mobile || col.phone}`} className="text-accent hover:underline">
                                  {col.mobile || col.phone}
                                </a>
                              ) : '-'}
                            </TableCell>
                            <TableCell>
                              <a href={`mailto:${col.email}`} className="text-accent hover:underline flex items-center gap-1">
                                <Mail className="h-3 w-3" />
                                <span className="text-xs truncate max-w-[120px]">{col.email}</span>
                              </a>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </ScrollArea>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="emergency" className="mt-4">
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <CardTitle>Jourinstruktioner</CardTitle>
                  <CardDescription>Viktiga dokument för jour och akuta händelser.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  {property.otherDocsFiles && property.otherDocsFiles.length > 0 ? (
                    property.otherDocsFiles.map((f: any, i: number) => (
                      <Button key={i} variant="outline" className="w-full justify-start gap-2 h-12 truncate border-destructive/20 hover:bg-destructive/5" asChild>
                        <a href={f.url} download={f.name}>
                          <FileText className="h-4 w-4 text-destructive" />
                          {f.name}
                          <Download className="h-3 w-3 ml-auto opacity-50" />
                        </a>
                      </Button>
                    ))
                  ) : (
                    <div className="p-8 text-center text-muted-foreground border-2 border-dashed rounded-xl">
                      Inga jourinstruktioner uppladdade.
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notes" className="mt-4">
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <CardTitle>Övrigt</CardTitle>
                  <CardDescription>Korta kommentarer och övrig information om fastigheten.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="p-6 bg-muted rounded-xl min-h-[100px] text-muted-foreground border-l-4 border-l-primary">
                    {property.notes ? (
                      <p className="whitespace-pre-wrap text-primary/80 leading-relaxed">{property.notes}</p>
                    ) : (
                      <p className="italic">Ingen övrig information angiven för denna fastighet.</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <div className="pt-8">
        <Card className="border-none shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl">Samlad Dokumentation</CardTitle>
            <CardDescription>Alla filer kopplade till {property.name}.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...(property.floorPlanFiles || []), ...(property.otherDocsFiles || [])].map((f: any, i: number) => (
                <a 
                  key={i} 
                  href={f.url} 
                  download={f.name}
                  className="flex items-center gap-3 p-4 border rounded-xl hover:bg-muted transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold truncate">{f.name}</div>
                    <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Ladda ner</div>
                  </div>
                  <Download className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              ))}
              {(!property.floorPlanFiles?.length && !property.otherDocsFiles?.length) && (
                <p className="col-span-full text-center py-8 text-muted-foreground italic">Ingen dokumentation tillgänglig.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
