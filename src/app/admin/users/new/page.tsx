"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Save, Loader2, RefreshCw } from 'lucide-react';
import { collection } from 'firebase/firestore';
import { useFirestore, useUser } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import Link from 'next/link';

export default function AdminAddUser() {
  const router = useRouter();
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const [isSaving, setIsSaving] = useState(false);

  const generatePassword = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: generatePassword(),
    businessArea: 'Sthlm Centralt',
    role: 'User' as 'Admin' | 'User',
    phone: '',
    mobile: ''
  });

  useEffect(() => {
    if (!isUserLoading && !user) router.push('/');
  }, [user, isUserLoading, router]);

  const handleSave = () => {
    if (!db || !user || !formData.name || !formData.email) return;
    setIsSaving(true);
    
    addDocumentNonBlocking(collection(db, 'users'), {
      ...formData,
      assignedProperties: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: user.uid
    });

    router.push('/admin/users');
  };

  if (isUserLoading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin/users"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary">Lägg till Användare</h1>
        </div>
        <Button 
          onClick={handleSave} 
          className="bg-accent hover:bg-accent/90" 
          disabled={isSaving || !formData.name || !formData.email}
        >
          {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          Spara Användare
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Användarinformation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>Namn</Label>
            <Input 
              placeholder="Förnamn Efternamn" 
              value={formData.name} 
              onChange={e => setFormData({...formData, name: e.target.value})} 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>E-post / Användarnamn</Label>
              <Input 
                type="email"
                placeholder="namn@castellum.se" 
                value={formData.email} 
                onChange={e => setFormData({...formData, email: e.target.value})} 
              />
            </div>
            <div className="space-y-2">
              <Label>Lösenord (6 siffror)</Label>
              <div className="flex gap-2">
                <Input 
                  value={formData.password} 
                  readOnly 
                  className="bg-muted font-mono"
                />
                <Button 
                  variant="outline" 
                  size="icon" 
                  onClick={() => setFormData({...formData, password: generatePassword()})}
                  title="Slumpa nytt lösenord"
                >
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Affärsområde</Label>
              <Select 
                value={formData.businessArea} 
                onValueChange={(v) => setFormData({...formData, businessArea: v})}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Välj område" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Sthlm Centralt">Sthlm Centralt</SelectItem>
                  <SelectItem value="Sthlm Norra">Sthlm Norra</SelectItem>
                  <SelectItem value="Sthlm Södra">Sthlm Södra</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Roll / Behörighet</Label>
              <Select 
                value={formData.role} 
                onValueChange={(v: any) => setFormData({...formData, role: v})}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Välj roll" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="User">Användare</SelectItem>
                  <SelectItem value="Admin">Administratör</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Direktnummer</Label>
              <Input 
                placeholder="+46..." 
                value={formData.phone} 
                onChange={e => setFormData({...formData, phone: e.target.value})} 
              />
            </div>
            <div className="space-y-2">
              <Label>Mobiltelefon</Label>
              <Input 
                placeholder="+46..." 
                value={formData.mobile} 
                onChange={e => setFormData({...formData, mobile: e.target.value})} 
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}