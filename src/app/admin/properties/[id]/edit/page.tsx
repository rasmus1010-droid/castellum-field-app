
"use client";

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Save, FileText, Upload, Loader2 } from 'lucide-react';
import { mockEmployees } from '@/lib/mock-data';
import { collection, doc } from 'firebase/firestore';
import { useFirestore, useCollection, useDoc, useMemoFirebase, useUser } from '@/firebase';
import { updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import Link from 'next/link';

export default function AdminEditProperty() {
  const router = useRouter();
  const { id } = useParams();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const [isSaving, setIsSaving] = useState(false);

  const propertyRef = useMemoFirebase(() => (db && id) ? doc(db, 'properties', id as string) : null, [db, id]);
  const { data: property, isLoading: isPropertyLoading } = useDoc(propertyRef);

  const ueQuery = useMemoFirebase(() => (db && user) ? collection(db, 'ue_contact_lists') : null, [db, user]);
  const { data: ueLists } = useCollection(ueQuery);

  const [formData, setFormData] = useState<any>(null);

  useEffect(() => {
    if (!isUserLoading && !user) router.push('/');
  }, [user, isUserLoading, router]);

  useEffect(() => {
    if (property) {
      setFormData({
        name: property.name || '',
        address: property.address || '',
        city: property.city || '',
        businessArea: property.businessArea || '',
        district: property.district || '',
        ueContactListId: property.ueContactListId || '',
        personnel: {
          propertyManager: property.personnel?.propertyManager || '',
          technicalManager: property.personnel?.technicalManager || '',
          assistantTechnicalManager: property.personnel?.assistantTechnicalManager || '',
          commercialManager: property.personnel?.commercialManager || '',
          assistantCommercialManager: property.personnel?.assistantCommercialManager || ''
        }
      });
    }
  }, [property]);

  const getEmployeesByPosition = (pos: string) => {
    return mockEmployees.filter(e => e.position === pos);
  };

  const handleSave = () => {
    if (!db || !id || !formData) return;
    setIsSaving(true);
    
    updateDocumentNonBlocking(doc(db, 'properties', id as string), {
      ...formData,
      updatedAt: new Date().toISOString()
    });

    router.push('/admin/properties');
  };

  if (isUserLoading || isPropertyLoading || !formData) return <div className="flex justify-center p-20"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin/properties"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary">Redigera Fastighet</h1>
        </div>
        <Button onClick={handleSave} className="bg-accent hover:bg-accent/90" disabled={isSaving}>
          {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          Spara Ändringar
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Grundinformation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Fastighetsbeteckning</Label>
                <Input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Adress</Label>
                <Input value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Stad</Label>
                  <Input value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>Affärsområde</Label>
                  <Input value={formData.businessArea} onChange={e => setFormData({...formData, businessArea: e.target.value})} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Stadsdel</Label>
                <Input value={formData.district} onChange={e => setFormData({...formData, district: e.target.value})} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Kontaktuppgifter UE</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label>Välj UE-lista</Label>
                <Select value={formData.ueContactListId} onValueChange={(v) => setFormData({...formData, ueContactListId: v})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Välj baserat på område/stadsdel" />
                  </SelectTrigger>
                  <SelectContent>
                    {ueLists?.map(list => (
                      <SelectItem key={list.id} value={list.id}>{list.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Ansvarig Personal</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'Fastighetsansvarig', key: 'propertyManager', pos: 'Fastighetsansvarig' },
                { label: 'Teknisk förvaltare', key: 'technicalManager', pos: 'Teknisk förvaltare' },
                { label: 'Bitr. teknisk förvaltare', key: 'assistantTechnicalManager', pos: 'Biträdande teknisk förvaltare' },
                { label: 'Kommersiell förvaltare', key: 'commercialManager', pos: 'Kommersiell förvaltare' },
                { label: 'Bitr. kommersiell förvaltare', key: 'assistantCommercialManager', pos: 'Biträdande kommersiell förvaltare' }
              ].map((role) => (
                <div key={role.key} className="space-y-2">
                  <Label>{role.label}</Label>
                  <Select value={formData.personnel[role.key]} onValueChange={(v) => setFormData({...formData, personnel: {...formData.personnel, [role.key]: v}})}>
                    <SelectTrigger>
                      <SelectValue placeholder={`Välj person`} />
                    </SelectTrigger>
                    <SelectContent>
                      {getEmployeesByPosition(role.pos).map(emp => (
                        <SelectItem key={emp.id} value={emp.id}>{emp.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Dokumentation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 border-2 border-dashed rounded-lg text-center space-y-2">
                <FileText className="h-8 w-8 mx-auto text-muted-foreground" />
                <div className="text-sm font-medium">Planritningar (PDF)</div>
                <Button size="sm" variant="outline" className="gap-2">
                  <Upload className="h-4 w-4" /> Välj nya filer
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
