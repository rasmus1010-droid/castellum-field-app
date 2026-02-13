
"use client";

import { useParams, useRouter } from 'next/navigation';
import { mockProperties } from '@/lib/mock-data';
import { FloorPlanViewer } from '@/components/properties/FloorPlanViewer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, MapPin, Building, Info, FileText } from 'lucide-react';
import Link from 'next/link';

export default function PropertyDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const property = mockProperties.find(p => p.id === id);

  if (!property) {
    return <div>Fastigheten kunde inte hittas.</div>;
  }

  return (
    <div className="space-y-6">
      <Button variant="ghost" className="mb-4 gap-2 text-muted-foreground hover:text-primary" onClick={() => router.back()}>
        <ArrowLeft className="h-4 w-4" />
        Tillbaka till översikt
      </Button>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6">
          <Card className="overflow-hidden border-none shadow-lg">
            <img src={property.thumbnail} alt={property.name} className="w-full h-48 object-cover" />
            <CardHeader>
              <CardTitle className="text-2xl font-headline text-primary">{property.name}</CardTitle>
              <div className="flex items-center gap-2 text-muted-foreground mt-2">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">{property.address}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-muted rounded-lg text-center">
                  <Building className="h-5 w-5 mx-auto mb-1 text-accent" />
                  <div className="text-xs font-bold text-primary">Fastighetsnr</div>
                  <div className="text-xs text-muted-foreground">3400-11</div>
                </div>
                <div className="p-3 bg-muted rounded-lg text-center">
                  <Info className="h-5 w-5 mx-auto mb-1 text-accent" />
                  <div className="text-xs font-bold text-primary">Byggår</div>
                  <div className="text-xs text-muted-foreground">1985 (Omb. 2012)</div>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-primary">Snabbval</h4>
                <Button variant="outline" className="w-full justify-start gap-2 h-12">
                  <FileText className="h-4 w-4 text-accent" />
                  Drift- och skötselinstruktion
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2 h-12">
                  <FileText className="h-4 w-4 text-accent" />
                  Relationshandlingar
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
          <Tabs defaultValue={property.floorPlans[0].id} className="w-full">
            <div className="bg-white p-1 rounded-lg border mb-6">
              <TabsList className="bg-transparent w-full justify-start overflow-x-auto">
                {property.floorPlans.map(plan => (
                  <TabsTrigger key={plan.id} value={plan.id} className="data-[state=active]:bg-primary data-[state=active]:text-white">
                    {plan.title}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
            
            {property.floorPlans.map(plan => (
              <TabsContent key={plan.id} value={plan.id}>
                <Card className="border-none shadow-lg bg-white">
                  <CardContent className="p-6">
                    <FloorPlanViewer plan={plan} />
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </div>
  );
}
