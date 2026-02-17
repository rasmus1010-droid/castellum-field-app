
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Search, Edit2, Trash2, ArrowLeft, Loader2, GraduationCap, FileText, Settings } from 'lucide-react';
import { collection, doc, deleteDoc } from 'firebase/firestore';
import { useFirestore, useCollection, useMemoFirebase, useUser } from '@/firebase';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function AdminQuizzesList() {
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const [filterText, setFilterText] = useState('');
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const quizzesQuery = useMemoFirebase(() => (db && user) ? collection(db, 'quizzes') : null, [db, user]);
  const { data: quizzes, isLoading: isCollectionLoading } = useCollection(quizzesQuery);

  const installationsQuery = useMemoFirebase(() => (db && user) ? collection(db, 'installations') : null, [db, user]);
  const { data: installations } = useCollection(installationsQuery);

  const handleDelete = async (id: string, title: string) => {
    if (!db) return;
    const confirmed = window.confirm(`Är du säker på att du vill ta bort quizet "${title}"?`);
    if (!confirmed) return;

    try {
      await deleteDoc(doc(db, 'quizzes', id));
      toast({ title: "Quiz raderat", description: `"${title}" har tagits bort.` });
    } catch (error: any) {
      toast({ title: "Fel vid radering", description: error.message, variant: "destructive" });
    }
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
          <Button variant="ghost" size="icon" asChild type="button">
            <Link href="/admin"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">Hantera Quiz & Utbildning</h1>
        </div>
        <Button className="bg-accent" asChild type="button">
          <Link href="/admin/quizzes/new">
            <Plus className="mr-2 h-4 w-4" /> Nytt Quiz
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-3 border-b bg-muted/10">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-sm:w-full">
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
        <CardContent className="pt-0">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filteredQuizzes.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed rounded-xl text-muted-foreground my-8">
              {filterText ? "Inga matchande quiz hittades." : "Inga quiz hittades. Skapa ett nytt för att komma igång."}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12"></TableHead>
                  <TableHead>Titel</TableHead>
                  <TableHead>Kopplad till</TableHead>
                  <TableHead>Antal frågor</TableHead>
                  <TableHead className="text-right">Åtgärder</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredQuizzes.sort((a, b) => a.title.localeCompare(b.title)).map((quiz) => {
                  const installation = installations?.find(i => i.id === quiz.installationId);
                  return (
                    <TableRow key={quiz.id} className="hover:bg-muted/50 transition-colors">
                      <TableCell>
                        <GraduationCap className="h-5 w-5 text-primary/60" />
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-bold text-primary">{quiz.title}</span>
                          <span className="text-xs text-muted-foreground truncate max-w-xs">{quiz.description}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {installation ? (
                          <div className="flex items-center gap-1 text-sm text-accent font-medium">
                            <Settings className="h-3 w-3" />
                            {installation.title}
                          </div>
                        ) : (
                          <span className="text-xs text-muted-foreground italic">Fristående</span>
                        )}
                      </TableCell>
                      <TableCell className="text-sm">
                        <div className="flex items-center gap-1">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          {quiz.questions?.length || 0} st
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button 
                            type="button"
                            variant="ghost" 
                            size="icon" 
                            onPointerDown={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleDelete(quiz.id, quiz.title);
                            }}
                            className="text-destructive hover:bg-destructive/10"
                            title="Ta bort"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" asChild title="Redigera" type="button">
                            <Link href={`/admin/quizzes/${quiz.id}/edit`}>
                              <Edit2 className="h-4 w-4 text-muted-foreground" />
                            </Link>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
