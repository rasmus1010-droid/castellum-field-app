"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Building2, Plus, ArrowLeft, Save, FileText, Upload } from 'lucide-react';
import { mockEmployees, mockUEContactLists } from '@/lib/mock-data';
import Link from 'next/link';

export default function AdminAddProperty() {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    businessArea: '',
    district: '',
    ueListId: '',
    pm: '',
    tm: '',
    atm: '',
    cm: '',
    acm: ''
  });

  const getEmployeesByPosition = (pos: string) => {
    return mockEmployees.filter(e => e.position === pos);
  };

  const handleSave = () => {
    console.log("Sparar fastighet:", formData);
    // Logik för att spara till Firestore
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary">Lägg till Fastighet</h1>
        </div>
        <Button onClick={handleSave} className="bg-accent hover:bg-accent/90">
          <Save className="mr-2 h-4 w-4" />
          Spara Fastighet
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
                <Input placeholder="T.ex. Gamlestaden 1:1" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Adress</Label>
                <Input placeholder="Gamlestadsvägen 2" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Stad</Label>
                  <Input placeholder="Göteborg" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>Affärsområde</Label>
                  <Input placeholder="Väst" value={formData.businessArea} onChange={e => setFormData({...formData, businessArea: e.target.value})} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Stadsdel</Label>
                <Input placeholder="Gamlestaden" value={formData.district} onChange={e => setFormData({...formData, district: e.target.value})} />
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
                <Select onValueChange={(v) => setFormData({...formData, ueListId: v})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Välj baserat på område/stadsdel" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockUEContactLists.map(list => (
                      <SelectItem key={list.id} value={list.id}>{list.name} ({list.businessArea})</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-[10px] text-muted-foreground mt-1">Listor hämtas från sidan "Kontaktuppgifter UE"</p>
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
                { label: 'Fastighetsansvarig', key: 'pm', pos: 'Fastighetsansvarig' },
                { label: 'Teknisk förvaltare', key: 'tm', pos: 'Teknisk förvaltare' },
                { label: 'Bitr. teknisk förvaltare', key: 'atm', pos: 'Biträdande teknisk förvaltare' },
                { label: 'Kommersiell förvaltare', key: 'cm', pos: 'Kommersiell förvaltare' },
                { label: 'Bitr. kommersiell förvaltare', key: 'acm', pos: 'Biträdande kommersiell förvaltare' }
              ].map((role) => (
                <div key={role.key} className="space-y-2">
                  <Label>{role.label}</Label>
                  <Select onValueChange={(v) => setFormData({...formData, [role.key]: v})}>
                    <SelectTrigger>
                      <SelectValue placeholder={`Välj ${role.label.toLowerCase()}`} />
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
                  <Upload className="h-4 w-4" /> Välj filer
                </Button>
              </div>
              <div className="p-4 border-2 border-dashed rounded-lg text-center space-y-2">
                <FileText className="h-8 w-8 mx-auto text-muted-foreground" />
                <div className="text-sm font-medium">Jourinstruktioner (PDF/Word)</div>
                <Button size="sm" variant="outline" className="gap-2">
                  <Upload className="h-4 w-4" /> Välj fil
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
