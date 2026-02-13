
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Building2, BookOpen, GraduationCap, Settings, LogOut, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/properties', label: 'Mina Fastigheter', icon: Building2 },
  { href: '/dashboard/documentation', label: 'Dokumentation', icon: BookOpen },
  { href: '/dashboard/quizzes', label: 'Utbildning', icon: GraduationCap },
];

const adminItems = [
  { href: '/admin', label: 'Administration', icon: Settings },
];

export function Navbar({ role = 'User' }: { role?: string }) {
  const pathname = usePathname();
  const logoConfig = PlaceHolderImages.find(img => img.id === 'castellum-logo');

  const NavLinks = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
            pathname === item.href 
              ? "bg-primary text-primary-foreground" 
              : "text-muted-foreground hover:bg-muted hover:text-foreground",
            mobile && "text-lg py-4"
          )}
        >
          <item.icon className="h-4 w-4" />
          {item.label}
        </Link>
      ))}
      {role === 'Admin' && adminItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors border-t mt-2 pt-4",
            pathname === item.href 
              ? "bg-primary text-primary-foreground" 
              : "text-muted-foreground hover:bg-muted hover:text-foreground",
            mobile && "text-lg py-4"
          )}
        >
          <item.icon className="h-4 w-4" />
          {item.label}
        </Link>
      ))}
    </>
  );

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/dashboard" className="flex items-center gap-4">
            {logoConfig && (
              <Image 
                src={logoConfig.imageUrl} 
                alt="Castellum Logo" 
                width={120} 
                height={32} 
                className="object-contain"
              />
            )}
            <span className="font-headline font-bold text-xl text-primary tracking-tight">DRIFTKARTAN</span>
          </Link>
          <div className="hidden md:flex items-center gap-2">
            <NavLinks />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Menu className="h-6 w-6" />
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col gap-4 mt-8">
                  <NavLinks mobile />
                </div>
              </SheetContent>
            </Sheet>
          </Button>
          <div className="hidden md:flex items-center gap-4">
            <span className="text-sm text-primary font-medium">Anders A.</span>
            <Button variant="outline" size="sm" className="gap-2 border-primary text-primary hover:bg-primary/10">
              <LogOut className="h-4 w-4" />
              Logga ut
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
