
"use client";

import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { AlertCircle, Loader2, Info, CheckCircle2, ChevronRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function UserCommonFaultsPage() {
  const db = useFirestore();
  
  const faultsQuery = useMemoFirebase(() => db ? collection(db, 'common_faults') : null, [db]);
  const { data: faults, isLoading } = useCollection(faultsQuery);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-muted-foreground font-medium animate-pulse">Hämtar felavhjälpnings-biblioteket...</p>
      </div>
    );
  }

  // Gruppera fel per kategori
  const groupedFaults = (faults || []).reduce((acc: Record<string, any[]>, fault) => {
    const cat = fault.category || 'Övrigt';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(fault);
    return acc;
  }, {});

  const sortedCategories = Object.keys(groupedFaults).sort();

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">Vanliga fel & åtgärder</h1>
        <p className="text-muted-foreground mt-1">Här samlar vi erfarenhetsbaserade lösningar på vanligt förekommande problem i våra fastigheter.</p>
      </div>

      {(faults || []).length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed rounded-2xl bg-muted/30">
          <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-bold text-primary">Inget innehåll ännu</h3>
          <p className="text-muted-foreground max-w-xs mx-auto mt-2">
            Biblioteket fylls på kontinuerligt av våra administratörer.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          <Accordion type="multiple" className="w-full space-y-4">
            {sortedCategories.map((category) => (
              <AccordionItem key={category} value={category} className="border rounded-xl bg-white overflow-hidden shadow-sm px-0 border-none ring-1 ring-border">
                <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-muted/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center text-primary">
                      <AlertCircle className="h-5 w-5" />
                    </div>
                    <div className="text-left">
                      <div className="font-headline font-bold text-lg text-primary">{category}</div>
                      <div className="text-xs text-muted-foreground">{groupedFaults[category].length} sparade fel</div>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6 pt-2">
                  <div className="grid gap-4 mt-2">
                    {groupedFaults[category].sort((a, b) => a.title.localeCompare(b.title)).map((fault) => (
                      <Card key={fault.id} className="border-none ring-1 ring-border bg-muted/20 overflow-hidden">
                        <CardHeader className="pb-3 bg-muted/40">
                          <CardTitle className="text-base font-bold text-primary flex items-center gap-2">
                            <Info className="h-4 w-4 text-accent" />
                            {fault.title}
                          </CardTitle>
                          <CardDescription className="text-sm italic leading-relaxed">
                            "{fault.description}"
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="pt-4">
                          <div className="prose prose-slate prose-sm max-w-none text-muted-foreground">
                            <div className="mb-2 font-bold text-[10px] uppercase tracking-wider text-primary">Rekommenderad åtgärd:</div>
                            <ReactMarkdown className="prose-headings:text-primary prose-strong:text-primary prose-ul:list-decimal prose-li:my-1">
                              {fault.actions}
                            </ReactMarkdown>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      )}
    </div>
  );
}
