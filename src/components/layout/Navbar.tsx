"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, LogOut, User, Building2, Users, GraduationCap, Phone, Settings, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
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

  const userProfileRef = useMemoFirebase(() => (db && user) ? doc(db, 'users', user.uid) : null, [db, user]);
  const { data: userProfile } = useDoc(userProfileRef);
  const effectiveRole = userProfile?.role || role;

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
        { href: '/admin/properties', label: 'Hantera Fastigheter', icon: Building2 },
        { href: '/admin/users', label: 'Hantera Användare', icon: Users },
        { href: '/admin/ue-contacts', label: 'Kontaktuppgifter UE', icon: Phone },
        { href: '/admin/installations', label: 'Tekniska Installationer', icon: Settings },
        { href: '/admin/quizzes', label: 'Quiz', icon: GraduationCap },
      ]
    : [
        { href: '/dashboard/properties', label: 'Mina Fastigheter', icon: Building2 },
        { href: '/dashboard/installations', label: 'Tekniska Installationer', icon: Zap },
        { href: '/dashboard/ue-contacts', label: 'Kontaktuppgifter', icon: Phone },
        { href: '/dashboard/quizzes', label: 'Quiz', icon: GraduationCap },
      ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href={effectiveRole === 'Admin' ? '/admin' : '/dashboard'} className="flex items-center gap-2">
            <div className="w-8 h-8 relative">
              <Image 
                src="/logga.png" 
                alt="Castellum Logo" 
                fill
                className="object-contain"
              />
            </div>
            <span className="font-headline font-bold text-lg text-[#12332e] tracking-tight hidden sm:block uppercase">DRIFTKARTAN</span>
          </Link>
          
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-2 text-sm font-medium transition-colors border-b-2 flex items-center gap-2",
                  pathname.startsWith(item.href) 
                    ? "border-primary text-primary" 
                    : "border-transparent text-muted-foreground hover:text-primary"
                )}
              >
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
                <div className="flex flex-col gap-4 mt-8">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "text-lg font-semibold py-2 border-b flex items-center gap-2",
                        pathname.startsWith(item.href) ? "text-primary" : "text-muted-foreground"
                      )}
                    >
                      <item.icon className="h-5 w-5" />
                      {item.label}
                    </Link>
                  ))}
                  {effectiveRole === 'Admin' && pathname.startsWith('/dashboard') && (
                    <Link href="/admin" className="text-lg font-semibold text-accent py-2 border-b">
                      Systemadministration
                    </Link>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-9 w-9 rounded-full bg-muted overflow-hidden flex items-center justify-center">
                <User className="h-5 w-5 text-primary" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="flex flex-col">
                <span>{userProfile?.name || user?.email || 'Användare'}</span>
                <span className="text-[10px] text-muted-foreground font-normal">{effectiveRole}</span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {effectiveRole === 'Admin' ? (
                <DropdownMenuItem asChild>
                  <Link href="/admin">Systemadministration</Link>
                </DropdownMenuItem>
              ) : null}
              <DropdownMenuItem asChild>
                <Link href="/dashboard">Min Dashboard</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive cursor-pointer" onClick={handleLogout}>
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