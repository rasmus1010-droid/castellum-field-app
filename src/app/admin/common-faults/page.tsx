
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Search, Edit2, Trash2, ArrowLeft, Loader2, AlertCircle, Database } from 'lucide-react';
import { collection, doc } from 'firebase/firestore';
import { useFirestore, useCollection, useMemoFirebase, useUser } from '@/firebase';
import { deleteDocumentNonBlocking, addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function AdminCommonFaultsList() {
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const [filterText, setFilterText] = useState('');
  const [isImporting, setIsImporting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const faultsQuery = useMemoFirebase(() => (db && user) ? collection(db, 'common_faults') : null, [db, user]);
  const { data: faults, isLoading: isCollectionLoading } = useCollection(faultsQuery);

  const handleDelete = (id: string, title: string) => {
    if (!db || !window.confirm(`Är du säker på att du vill ta bort felet "${title}"?`)) return;
    deleteDocumentNonBlocking(doc(db, 'common_faults', id));
  };

  const handleSeedDefaults = () => {
    console.log("DEBUG: handleSeedDefaults anropad");
    
    if (!db) {
      console.error("DEBUG: Firestore (db) saknas");
      return;
    }
    if (!user) {
      console.error("DEBUG: Användare (user) saknas");
      return;
    }

    if (!window.confirm("Vill du ladda in standardbiblioteket med 30 vanliga fel?")) {
      console.log("DEBUG: Användaren avbröt importen");
      return;
    }
    
    console.log("DEBUG: Startar import av 30 fel...");
    setIsImporting(true);
    
    const defaults = [
      // Vatten och avlopp
      { title: 'Stopp i handfat/kök', category: 'Vatten och avlopp', description: 'Vattnet rinner inte undan, bubblar upp', actions: '### Orsak\nFett, matrester, hår.\n\n### Åtgärder\n1. **Rensa vattenlås**: Skruva loss vattenlåset under handfatet och töm smuts.\n2. **Vaskrensare**: Använd vaskrensare och pumpa kraftigt 10–20 gånger.\n3. **Hetta upp**: Häll i kokande vatten blandat med diskmedel.\n\n**Ring specialist:** Om problemet kvarstår efter 2 försök eller om det luktar illa.' },
      { title: 'Stopp i toalett', category: 'Vatten och avlopp', description: 'Toaletten rinner inte, vattnet stiger', actions: '### Orsak\nFör mycket papper, våtservetter, föremål.\n\n### Åtgärder\n1. **Vaskrensare**: Använd en stor vaskrensare och utför kraftig pumpning.\n2. **Lös upp**: Häll i kokande vatten blandat med ättika.\n\n**Ring specialist:** Om problemet kvarstår eller om toaletten är helt blockerad.' },
      { title: 'Läckande kran/handfat', category: 'Vatten och avlopp', description: 'Det droppar från kranen hela tiden', actions: '### Orsak\nOtät ventil eller sliten packning.\n\n### Åtgärder\n1. **Dra åt**: Prova att dra åt kranen ordentligt.\n2. **Byt packning**: Byt packning (finns ofta små reservdelar i fastighetsskåpet).\n3. **Nödstopp**: Stäng av ventilen (ballofix) under handfatet om det läcker kraftigt.\n\n**Ring specialist:** Om läckan är i rör bakom vägg.' },
      { title: 'Varmvatten blir kallt snabbt', category: 'Vatten och avlopp', description: 'Det tar evigheter att få varmt vatten', actions: '### Orsak\nCirkulationspump har stannat eller luft i systemet.\n\n### Åtgärder\n1. **Pumpkontroll**: Kontrollera cirkulationspumpen (lyssna efter ljud eller se om lampa lyser).\n2. **Ventiler**: Öppna och stäng ventiler i cirkulationskretsen för att säkerställa flöde.\n\n**Ring specialist:** Om pumpen inte startar eller om luften inte försvinner.' },
      { title: 'Lukt från golvbrunn', category: 'Vatten och avlopp', description: 'Det luktar avlopp från golvbrunnen', actions: '### Orsak\nVattenlåset har torkat ut.\n\n### Åtgärder\n1. **Fyll på**: Häll vatten i brunnen för att fylla vattenlåset igen.\n2. **Rensa**: Rensa hårsilen från smuts och avlagringar.\n\n**Ring specialist:** Om lukten kvarstår trots att vattenlåset är fyllt.' },
      { title: 'Vatten droppar från tak/vägg', category: 'Vatten och avlopp', description: 'Det droppar från taket eller väggen', actions: '### Orsak\nLäckage från rör eller otätt tak.\n\n### Åtgärder\n1. **Begränsa skadan**: Placera en hink under droppet.\n2. **Stäng av**: Stäng av huvudvattenkranen om möjligt.\n\n**Ring specialist:** **Omedelbart** – risk för omfattande vattenskada.' },
      { title: 'Toalettspolning fungerar inte', category: 'Vatten och avlopp', description: 'Toaletten spolar inte', actions: '### Orsak\nStopp i spolmekanismen eller fel i spolknappen.\n\n### Åtgärder\n1. **Motionera**: Tryck på spolknappen flera gånger.\n2. **Rensa**: Kontrollera och rensa spolventilen i cisternen.\n\n**Ring specialist:** Om mekanismen är trasig.' },
      { title: 'Högt vattenflöde i kran', category: 'Vatten och avlopp', description: 'Vattnet sprutar för hårt', actions: '### Orsak\nFelaktig inställning på tryckreduceringen.\n\n### Åtgärder\n1. **Justera lokalt**: Minska flödet via kranens eget reglage.\n\n**Ring specialist:** Om hela fastigheten verkar ha för högt tryck.' },

      // Ventilation
      { title: 'Kallt i lokal', category: 'Ventilation och inomhusklimat', description: 'Det är kallt och dragigt', actions: '### Orsak\nKallras från fönster eller felinställd termostat.\n\n### Åtgärder\n1. **Mät**: Kontrollera temperaturen (ska ligga mellan 20–24°C).\n2. **Termostat**: Kontrollera termostaten på radiatorn (vrid upp).\n3. **Värmekontroll**: Känn om radiatorn är varm.\n\n**Ring specialist:** Om ingen värme alls når fram till lokalen.' },
      { title: 'För varmt i lokal', category: 'Ventilation och inomhusklimat', description: 'Det är kvavt och varmt', actions: '### Orsak\nSolinstrålning, värme från datorer eller fel på kylan.\n\n### Åtgärder\n1. **Mät**: Kontrollera temperaturen.\n2. **Solskydd**: Dra ned persienner eller aktivera solskydd.\n3. **Kylkontroll**: Kontrollera att kylan är igång (lyssna efter fläktljud).\n\n**Ring specialist:** Om kylan inte fungerar trots rätt inställningar.' },
      { title: 'Dålig luft / lukt', category: 'Ventilation och inomhusklimat', description: 'Det luktar gammalt eller unket', actions: '### Orsak\nIgensatta filter eller för lågt luftflöde.\n\n### Åtgärder\n1. **Flödeskontroll**: Kontrollera att ventilationen går (håll ett papper mot donet).\n2. **Filter**: Byt filter i ventilationsaggregatet om möjligt.\n\n**Ring specialist:** Om lukten kvarstår trots fungerande flöde.' },
      { title: 'Drag från ventiler', category: 'Ventilation och inomhusklimat', description: 'Det drar vid fönster eller ventiler', actions: '### Orsak\nFeljusterat luftdon.\n\n### Åtgärder\n1. **Justera don**: Vrid försiktigt på luftdonet för att minska eller styra om flödet.\n\n**Ring specialist:** Om draget kvarstår eller skapar obehag.' },
      { title: 'Bullrigt från ventilation', category: 'Ventilation och inomhusklimat', description: 'Det brummar högt från taket', actions: '### Orsak\nSmutsig fläkt eller obalans i systemet.\n\n### Åtgärder\n1. **Kontroll**: Se efter om filtren är rena.\n\n**Ring specialist:** Om bullret är onormalt högt eller mekaniskt.' },
      { title: 'Fuktig luft / imma på fönster', category: 'Ventilation och inomhusklimat', description: 'Fönstren immar igen', actions: '### Orsak\nHög relativ luftfuktighet i lokalen.\n\n### Åtgärder\n1. **Öka flödet**: Öka ventilationen genom att öppna tillgängliga ventiler.\n\n**Ring specialist:** Om fuktigheten är över 60% eller om det finns tecken på mögel.' },
      { title: 'Ingen friskluft / kvavt', category: 'Ventilation och inomhusklimat', description: 'Det känns kvavt och syrefattigt', actions: '### Orsak\nStängda ventiler eller driftstopp i aggregat.\n\n### Åtgärder\n1. **Öppna**: Kontrollera att alla don och ventiler är helt öppna.\n\n**Ring specialist:** Om inget luftflöde alls känns från donen.' },
      { title: 'Kallras från fönster', category: 'Ventilation och inomhusklimat', description: 'Det känns kallt vid fönstren', actions: '### Orsak\nKall yta på glaset vid låga utetemperaturer.\n\n### Åtgärder\n1. **Skärma av**: Dra ned persienner eller gardiner på natten och vid behov.\n\n**Ring specialist:** Om fönstren är trasiga eller otäta.' },

      // El och belysning
      { title: 'Lampor slocknar', category: 'El och belysning', description: 'Belysningen fungerar inte', actions: '### Orsak\nTrasig ljuskälla.\n\n### Åtgärder\n1. **Byt lampa**: Byt glödlampa eller lysrör (reserv finns i förråd).\n\n**Ring specialist:** Om flera lampor i rad slocknar samtidigt.' },
      { title: 'Säkring löst ut', category: 'El och belysning', description: 'Det är strömlöst i rummet', actions: '### Orsak\nÖverbelastning i elnätet.\n\n### Åtgärder\n1. **Elcentral**: Hitta lokalens elcentral och återställ säkringen (slå på).\n\n**Ring specialist:** Om säkringen löser ut igen omedelbart.' },
      { title: 'Jordat uttag funkar inte', category: 'El och belysning', description: 'Ingen ström i vägguttaget', actions: '### Orsak\nInternt fel i uttaget eller utlöst säkring.\n\n### Åtgärder\n1. **Testa**: Prova uttaget med en annan elektrisk apparat.\n\n**Ring specialist:** Om uttaget fortfarande är dött.' },
      { title: 'Belysning blinkar', category: 'El och belysning', description: 'Lampan blinkar eller flimrar', actions: '### Orsak\nDålig kontakt eller åldrande ljuskälla.\n\n### Åtgärder\n1. **Byt**: Byt ut lampan eller tändaren (glimtändare).\n\n**Ring specialist:** Om flimret beror på elsystemet.' },
      { title: 'Hisslarm / hiss står still', category: 'El och belysning', description: 'Hissen rör sig inte', actions: '### Orsak\nStrömavbrott eller aktiverat säkerhetsstopp.\n\n### Åtgärder\n1. **Ström**: Kontrollera om fastigheten i övrigt har ström.\n\n**Ring specialist:** **Omedelbart**.' },
      { title: 'Dörrlås funkar inte', category: 'El och belysning', description: 'Dörren går inte att låsa upp', actions: '### Orsak\nBatteriet i kodlåset är slut.\n\n### Åtgärder\n1. **Batteribyte**: Byt batterier i låsenheten.\n\n**Ring specialist:** Om låset fortfarande inte fungerar.' },

      // Övriga dagliga fel
      { title: 'Dörr går inte att öppna/stänga', category: 'Övriga dagliga fel', description: 'Dörren hakar upp sig eller kärvar', actions: '### Orsak\nSmuts i gångjärn eller feljustering.\n\n### Åtgärder\n1. **Smörj**: Applicera WD-40 eller liknande smörjmedel på gångjärnen.\n\n**Ring specialist:** Om dörren är skev eller kräver justering.' },
      { title: 'Fönstret är fast', category: 'Övriga dagliga fel', description: 'Det går inte att öppna fönstret', actions: '### Orsak\nSmuts i spåren eller fel på låsmekanismen.\n\n### Åtgärder\n1. **Rengör**: Rengör spåren från skräp.\n\n**Ring specialist:** Om handtaget är trasigt.' },
      { title: 'Toalettpapper slut', category: 'Övriga dagliga fel', description: 'Inget papper på toaletten', actions: '### Åtgärder\n1. **Fyll på**: Hämta nytt papper från städ- eller materialförrådet och fyll på behållaren.' },
      { title: 'Tvål/handdesinfektion slut', category: 'Övriga dagliga fel', description: 'Inget tvål vid handfatet', actions: '### Åtgärder\n1. **Fyll på**: Fyll på behållaren med ny tvål från förrådet.' },
      { title: 'Sopkorg full', category: 'Övriga dagliga fel', description: 'Soporna rinner över', actions: '### Åtgärder\n1. **Töm**: Byt soppåse och bär ut soporna till avsett miljörum.' },
      { title: 'Kylskåp i fikarum varmt', category: 'Övriga dagliga fel', description: 'Kylskåpet håller inte temperaturen', actions: '### Orsak\nDörren har lämnats öppen eller smutsig baksida.\n\n### Åtgärder\n1. **Stäng**: Se till att dörren sluter tätt.\n2. **Rengör**: Rengör kondensorn på baksidan vid behov.\n\n**Ring specialist:** Om kylen fortfarande är varm efter några timmar.' },
      { title: 'Kaffemaskin läcker', category: 'Övriga dagliga fel', description: 'Det rinner vatten under maskinen', actions: '### Orsak\nSliten tätningsring eller felaktigt placerad kanna.\n\n### Åtgärder\n1. **Rengör**: Rengör maskinen och kontrollera kannan.\n\n**Ring specialist:** Om läckaget fortsätter.' },
      { title: 'Dörrkarm slår i', category: 'Övriga dagliga fel', description: 'Dörren slår i karmen vid stängning', actions: '### Orsak\nFeljusterade gångjärn eller temperaturskillnader.\n\n### Åtgärder\n1. **Justera**: Justera gångjärnen med en skruvmejsel för att räta upp dörren.\n\n**Ring specialist:** Om karmen sitter löst.' }
    ];

    const colRef = collection(db, 'common_faults');
    
    defaults.forEach((item, index) => {
      console.log(`DEBUG: Lägger till objekt ${index + 1}: ${item.title}`);
      addDocumentNonBlocking(colRef, {
        ...item,
        createdAt: new Date().toISOString(),
        createdBy: user.uid
      });
    });

    toast({ title: "Import startad", description: "30 standardfel läggs nu till i biblioteket." });
    
    setTimeout(() => {
      console.log("DEBUG: Importprocess avslutad visuellt.");
      setIsImporting(false);
    }, 3000);
  };

  const filteredFaults = faults?.filter(f => 
    f.title.toLowerCase().includes(filterText.toLowerCase()) ||
    f.category.toLowerCase().includes(filterText.toLowerCase())
  ) || [];

  const isLoading = isUserLoading || isCollectionLoading;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">Vanliga fel & åtgärder</h1>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={() => {
              console.log("DEBUG: Knapp klickad direkt i onClick!");
              handleSeedDefaults();
            }} 
            disabled={isImporting} 
            className="gap-2"
          >
            {isImporting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Database className="h-4 w-4" />}
            Ladda in standardbiblioteket
          </Button>
          <Button className="bg-accent" asChild>
            <Link href="/admin/common-faults/new">
              <Plus className="mr-2 h-4 w-4" /> Nytt fel
            </Link>
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3 border-b bg-muted/10">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Sök på titel eller kategori..." 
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
          ) : filteredFaults.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed rounded-xl text-muted-foreground my-8">
              {filterText ? "Inga matchande fel hittades." : "Inga fel registrerade än. Använd knappen ovan för att ladda in standardbiblioteket."}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12"></TableHead>
                  <TableHead>Titel</TableHead>
                  <TableHead>Kategori</TableHead>
                  <TableHead className="text-right">Åtgärder</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFaults.sort((a, b) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title)).map((fault) => (
                  <TableRow key={fault.id} className="hover:bg-muted/50 transition-colors">
                    <TableCell>
                      <AlertCircle className="h-5 w-5 text-accent/60" />
                    </TableCell>
                    <TableCell className="font-bold text-primary">{fault.title}</TableCell>
                    <TableCell className="text-sm">
                      <span className="px-2 py-0.5 rounded-full bg-muted text-[10px] font-bold uppercase tracking-wider border">
                        {fault.category}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" asChild title="Redigera">
                          <Link href={`/admin/common-faults/${fault.id}/edit`}>
                            <Edit2 className="h-4 w-4 text-muted-foreground" />
                          </Link>
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(fault.id, fault.title)} title="Ta bort">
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
