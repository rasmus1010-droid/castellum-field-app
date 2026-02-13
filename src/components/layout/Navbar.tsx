"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, LogOut, User, Building2, Users, GraduationCap, Phone, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import Image from 'next/image';

const navItems = [
  { href: '/dashboard/properties', label: 'Mina Fastigheter' },
  { href: '/dashboard/installations', label: 'Tekniska Installationer' },
  { href: '/dashboard/ue-contacts', label: 'Kontaktuppgifter' },
  { href: '/dashboard/faults', label: 'Vanliga Felanmälningar' },
  { href: '/dashboard/quizzes', label: 'Quiz' },
];

export function Navbar({ role = 'User' }: { role?: string }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    // I en riktig app skulle vi anropa Firebase Auth signOut här
    router.push('/');
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="flex items-center gap-2">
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
                  "px-3 py-2 text-sm font-medium transition-colors border-b-2",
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
                      className="text-lg font-semibold text-primary py-2 border-b"
                    >
                      {item.label}
                    </Link>
                  ))}
                  {role === 'Admin' && (
                    <div className="pt-4 space-y-2">
                      <p className="text-xs font-bold text-muted-foreground uppercase px-2">Systemadministration</p>
                      <Link href="/admin/properties" className="flex items-center gap-2 p-2 hover:bg-muted rounded-md"><Building2 className="h-4 w-4" /> Hantera Fastigheter</Link>
                      <Link href="/admin/users" className="flex items-center gap-2 p-2 hover:bg-muted rounded-md"><Users className="h-4 w-4" /> Hantera Användare</Link>
                      <Link href="/admin/ue-contacts" className="flex items-center gap-2 p-2 hover:bg-muted rounded-md"><Phone className="h-4 w-4" /> Kontaktuppgifter UE</Link>
                      <Link href="/admin/quizzes" className="flex items-center gap-2 p-2 hover:bg-muted rounded-md"><GraduationCap className="h-4 w-4" /> Hantera Quiz</Link>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-9 w-9 rounded-full bg-muted overflow-hidden">
                <User className="h-5 w-5 text-primary" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Anders Andersson</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Min profil</DropdownMenuItem>
              {role === 'Admin' && (
                <DropdownMenuItem asChild>
                  <Link href="/admin">Systemadministration</Link>
                </DropdownMenuItem>
              )}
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
