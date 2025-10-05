'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Code } from 'lucide-react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2" onClick={() => isMobileMenuOpen && handleLinkClick()}>
          <Code className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">Aman's Portfolio</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="font-medium text-foreground/70 transition-colors hover:text-foreground"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[80vw]">
            <div className="flex flex-col h-full">
              <div className="p-6">
                <Link href="/" className="flex items-center gap-2" onClick={handleLinkClick}>
                    <Code className="h-6 w-6 text-primary" />
                    <span className="font-bold text-lg">Aman's Portfolio</span>
                </Link>
              </div>
              <nav className="grid gap-2 p-6 flex-1">
                {navLinks.map((link) => (
                    <Link
                    key={link.name}
                    href={link.href}
                    onClick={handleLinkClick}
                    className="rounded-md p-3 text-lg font-medium text-foreground/80 hover:bg-muted hover:text-foreground"
                    >
                    {link.name}
                    </Link>
                ))}
              </nav>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
