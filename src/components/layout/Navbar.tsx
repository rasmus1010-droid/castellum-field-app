
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Building2, BookOpen, GraduationCap, Settings, LogOut, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const CastellumLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 80" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M54.4 72.2c-15.5 0-28.7-4.1-37.1-10.8V49c8.1 6.3 19.8 10.1 32.8 10.1 18.2 0 31.7-7.4 31.7-18.4 0-10.7-13.3-17.9-31.1-17.9-13.4 0-25.4 4.1-33.4 10.8V11.2C25.5 4.3 39 0 55.1 0c26.9 0 44.9 12.8 44.9 31.1 0 21-21.7 32.3-45.6 32.3-1.6 0-3.1 0-4.6-.1 1.6 4.3 8.3 8.9 19.9 8.9h27.3v10H54.4z" />
    <path d="M17.3 54c6.9 5.2 17.5 8.5 29.3 8.5 14.5 0 25-5.3 25-13.3 0-7.7-9.5-12.8-22.3-12.8-9.6 0-18.4 2.8-24.5 7.4V31.5c6.1-4.6 14.9-7.4 24.5-7.4 12.8 0 22.3 5.1 22.3 12.8 0 8-10.5 13.3-25 13.3-11.8 0-22.4-3.3-29.3-8.5V54z" opacity="0.8" />
    <path d="M17.3 41c6.9 5.2 17.5 8.5 29.3 8.5 14.5 0 25-5.3 25-13.3 0-7.7-9.5-12.8-22.3-12.8-9.6 0-18.4 2.8-24.5 7.4V31.5c6.1-4.6 14.9-7.4 24.5-7.4 12.8 0 22.3 5.1 22.3 12.8 0 8-10.5 13.3-25 13.3-11.8 0-22.4-3.3-29.3-8.5V41z" opacity="0.6" />
  </svg>
);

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
          <Link href="/dashboard" className="flex items-center gap-3">
            <CastellumLogo className="w-10 h-8 text-primary" />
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
