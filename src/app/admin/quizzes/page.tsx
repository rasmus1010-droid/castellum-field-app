"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Search, Edit2, Trash2, ArrowLeft, Loader2, GraduationCap, FileText } from 'lucide-react';
import { collection, doc } from 'firebase/firestore';
import { useFirestore, useCollection, useMemoFirebase, useUser } from '@/firebase';
import { deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AdminQuizzesList() {
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const [filterText, setFilterText] = useState('');
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const quizzesQuery = useMemoFirebase(() => (db && user) ? collection(db, 'quizzes') : null, [db, user]);
  const { data: quizzes, isLoading: isCollectionLoading } = useCollection(quizzesQuery);

  const handleDelete = (id: string, title: string) => {
    if (!db || !window.confirm(`Är du säker på att du vill ta bort quizet "${title}"?`)) return;
    deleteDocumentNonBlocking(doc(db, 'quizzes', id));
  };

  const filteredQuizzes = quizzes?.filter(q => 
    q.title.toLowerCase().includes(filterText.toLowerCase()) ||
    q.description.toLowerCase().includes(filterText.toLowerCase())
  ) || [];

  const isLoading = isUserLoading || isCollectionLoading;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">Hantera Quiz & Utbildning</h1>
        </div>
        <Button className="bg-accent" disabled>
          <Plus className="mr-2 h-4 w-4" /> Nytt Quiz
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Sök på titel eller beskrivning..." 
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
          ) : filteredQuizzes.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed rounded-xl text-muted-foreground">
              {filterText ? "Inga matchande quiz hittades." : "Inga quiz hittades. Använd Seed-knappen på Dashboarden."}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12"></TableHead>
                  <TableHead>Titel</TableHead>
                  <TableHead>Beskrivning</TableHead>
                  <TableHead>Antal frågor</TableHead>
                  <TableHead className="text-right">Åtgärder</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredQuizzes.sort((a, b) => a.title.localeCompare(b.title)).map((quiz) => (
                  <TableRow key={quiz.id} className="hover:bg-muted/50">
                    <TableCell>
                      <GraduationCap className="h-5 w-5 text-primary/60" />
                    </TableCell>
                    <TableCell className="font-bold text-primary">{quiz.title}</TableCell>
                    <TableCell className="text-sm text-muted-foreground truncate max-w-xs">
                      {quiz.description}
                    </TableCell>
                    <TableCell className="text-sm">
                      <div className="flex items-center gap-1">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        {quiz.questions?.length || 0} st
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" disabled title="Redigera">
                          <Edit2 className="h-4 w-4 text-muted-foreground" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(quiz.id, quiz.title)} title="Ta bort">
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