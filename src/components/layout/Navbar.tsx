"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, LogOut, User, Building2, Users, GraduationCap, Phone, Settings, Zap, Fingerprint } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { useAuth, useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

export function Navbar({ role = 'User' }: { role?: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const auth = useAuth();
  const { user } = useUser();
  const db = useFirestore();

  const sessionRef = useMemoFirebase(() => (db && user) ? doc(db, 'users', user.uid) : null, [db, user]);
  const { data: sessionData } = useDoc(sessionRef);

  // Om masterId finns (från provisionerad session), använd det. Annars använd Auth UID om det inte är en session.
  const masterId = sessionData?.masterId || (user?.uid && !sessionData?.isSession ? user.uid : null);
  
  const userProfileRef = useMemoFirebase(() => (db && masterId) ? doc(db, 'users', masterId) : null, [db, masterId]);
  const { data: userProfile } = useDoc(masterId ? userProfileRef : null);

  const effectiveRole = sessionData?.role || userProfile?.role || role;

  const handleLogout = async () => {
    try {
      await auth.signOut();
      router.push('/');
    } catch (error) {
      console.error("Utloggningsfel:", error);
    }
  };

  const navItems = effectiveRole === 'Admin' 
    ? [
        { href: '/admin/properties', label: 'Fastigheter', icon: Building2 },
        { href: '/admin/users', label: 'Användare', icon: Users },
        { href: '/admin/ue-contacts', label: 'UE-kontakter', icon: Phone },
        { href: '/admin/installations', label: 'Installationer', icon: Settings },
        { href: '/admin/quizzes', label: 'Quiz', icon: GraduationCap },
      ]
    : [
        { href: '/dashboard/properties', label: 'Mina Fastigheter', icon: Building2 },
        { href: '/dashboard/installations', label: 'Teknik', icon: Zap },
        { href: '/dashboard/ue-contacts', label: 'Kontakter', icon: Phone },
        { href: '/dashboard/quizzes', label: 'Utbildning', icon: GraduationCap },
      ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href={effectiveRole === 'Admin' ? '/admin' : '/dashboard'} className="flex items-center gap-2">
            <div className="w-8 h-8 relative flex items-center justify-center">
              <Image 
                src="/logga.png" 
                alt="Castellum Logo" 
                width={32}
                height={32}
                className="object-contain"
                priority
              />
            </div>
            <span className="font-headline font-bold text-lg text-[#12332e] tracking-tight hidden sm:block uppercase">CASTELLUM FIELD</span>
          </Link>
          
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-2 text-sm font-semibold transition-all border-b-2 flex items-center gap-2 h-16",
                  pathname.startsWith(item.href) 
                    ? "border-primary text-primary bg-primary/5" 
                    : "border-transparent text-muted-foreground hover:text-primary hover:bg-muted/50"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader className="text-left border-b pb-4 mb-4">
                  <SheetTitle className="text-primary font-headline">Meny</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "text-lg font-semibold py-3 border-b flex items-center gap-3",
                        pathname.startsWith(item.href) ? "text-primary bg-primary/5 px-2 rounded-md" : "text-muted-foreground px-2"
                      )}
                    >
                      <item.icon className="h-5 w-5" />
                      {item.label}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-9 w-9 rounded-full bg-muted overflow-hidden flex items-center justify-center border hover:border-primary/20 transition-all">
                <User className="h-5 w-5 text-primary" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-72 p-2 shadow-xl border-primary/10">
              <DropdownMenuLabel className="flex flex-col p-3 mb-1 bg-muted/30 rounded-md">
                <span className="font-bold text-primary truncate">{userProfile?.name || sessionData?.name || user?.email || 'Användare'}</span>
                <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider mt-1">{effectiveRole}</span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="my-1" />
              
              <div className="px-3 py-2 flex items-center gap-2 text-[10px] text-muted-foreground bg-muted/20 rounded mb-1">
                <Fingerprint className="h-3 w-3" />
                <span className="truncate font-mono">UID: {user?.uid}</span>
              </div>

              {effectiveRole === 'Admin' ? (
                <DropdownMenuItem asChild className="cursor-pointer focus:bg-primary/5 focus:text-primary py-2.5">
                  <Link href="/admin" className="flex items-center gap-2 font-medium">
                    <Settings className="h-4 w-4" />
                    Systemadministration
                  </Link>
                </DropdownMenuItem>
              ) : null}
              <DropdownMenuItem asChild className="cursor-pointer focus:bg-primary/5 focus:text-primary py-2.5">
                <Link href="/dashboard" className="flex items-center gap-2 font-medium">
                  <Building2 className="h-4 w-4" />
                  Min Dashboard
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-1" />
              <DropdownMenuItem 
                className="text-destructive cursor-pointer focus:bg-destructive/5 py-2.5" 
                onClick={handleLogout}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Logga ut
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
}
