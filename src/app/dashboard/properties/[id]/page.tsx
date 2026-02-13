"use client";

import { useParams, useRouter } from 'next/navigation';
import { mockProperties, mockUEContactLists, mockEmployees } from '@/lib/mock-data';
import { FloorPlanViewer } from '@/components/properties/FloorPlanViewer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft, MapPin, Building, Info, FileText, Phone, User, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function PropertyDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const property = mockProperties.find(p => p.id === id);
  const ueList = mockUEContactLists.find(l => l.id === property?.ueContactListId);

  if (!property) {
    return <div className="p-8 text-center">Fastigheten kunde inte hittas.</div>;
  }

  const getEmployeeName = (empId?: string) => {
    return mockEmployees.find(e => e.id === empId)?.name || 'Ej angiven';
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
            <div className="h-48 relative">
              <Image src={property.thumbnail} alt={property.name} fill className="object-cover" />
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
                  <div className="text-[10px] font-bold text-muted-foreground uppercase">Fastighetsnr</div>
                  <div className="text-sm font-bold text-primary">3400-XX</div>
                </div>
              </div>
              
              <div className="space-y-3 pt-4 border-t">
                <h4 className="text-sm font-bold text-primary uppercase flex items-center gap-2">
                  <User className="h-4 w-4" /> Ansvarig Personal
                </h4>
                <div className="space-y-2">
                  {[
                    { label: 'Fastighetsansvarig', name: getEmployeeName(property.personnel.propertyManager) },
                    { label: 'Teknisk förvaltare', name: getEmployeeName(property.personnel.technicalManager) },
                    { label: 'Kommersiell förvaltare', name: getEmployeeName(property.personnel.commercialManager) }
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
              <Button variant="outline" className="w-full justify-start gap-2 h-12">
                <FileText className="h-4 w-4 text-accent" />
                Planritningar (PDF)
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 h-12">
                <FileText className="h-4 w-4 text-accent" />
                Jourinstruktioner
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 h-12" asChild>
                <a href="https://www.castellum.se" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4 text-accent" />
                  Driftportal (Externa länkar)
                </a>
              </Button>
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
                  <FloorPlanViewer plan={property.floorPlans[0]} />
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
                        {ueList.contacts.map(contact => (
                          <TableRow key={contact.id} className="hover:bg-accent/5">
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
