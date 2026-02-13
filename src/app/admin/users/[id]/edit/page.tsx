"use client";

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Save, Loader2, RefreshCw } from 'lucide-react';
import { doc } from 'firebase/firestore';
import { useFirestore, useDoc, useMemoFirebase, useUser } from '@/firebase';
import { updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import Link from 'next/link';

export default function AdminEditUser() {
  const router = useRouter();
  const { id } = useParams();
  const db = useFirestore();
  const { user: authUser, isUserLoading } = useUser();
  const [isSaving, setIsSaving] = useState(false);

  const userRef = useMemoFirebase(() => (db && id) ? doc(db, 'users', id as string) : null, [db, id]);
  const { data: userData, isLoading: isUserDataLoading } = useDoc(userRef);

  const [formData, setFormData] = useState<any>(null);

  useEffect(() => {
    if (!isUserLoading && !authUser) router.push('/');
  }, [authUser, isUserLoading, router]);

  useEffect(() => {
    if (userData) {
      setFormData({
        name: userData.name || '',
        email: userData.email || '',
        password: userData.password || '',
        businessArea: userData.businessArea || 'Sthlm Centralt',
        role: userData.role || 'User',
        phone: userData.phone || '',
        mobile: userData.mobile || ''
      });
    }
  }, [userData]);

  const generatePassword = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  const handleSave = () => {
    if (!db || !id || !formData) return;
    setIsSaving(true);
    
    updateDocumentNonBlocking(doc(db, 'users', id as string), {
      ...formData,
      updatedAt: new Date().toISOString()
    });

    router.push('/admin/users');
  };

  if (isUserLoading || isUserDataLoading || !formData) return <div className="flex justify-center p-20"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin/users"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary">Redigera Användare</h1>
        </div>
        <Button 
          onClick={handleSave} 
          className="bg-accent hover:bg-accent/90" 
          disabled={isSaving}
        >
          {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          Spara Ändringar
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
              value={formData.name} 
              onChange={e => setFormData({...formData, name: e.target.value})} 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>E-post / Användarnamn</Label>
              <Input 
                type="email"
                value={formData.email} 
                onChange={e => setFormData({...formData, email: e.target.value})} 
              />
            </div>
            <div className="space-y-2">
              <Label>Lösenord</Label>
              <div className="flex gap-2">
                <Input 
                  value={formData.password} 
                  onChange={e => setFormData({...formData, password: e.target.value})}
                  className="font-mono"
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