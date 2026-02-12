"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Mountain, Menu, X } from "lucide-react";

const navigation = [
  { name: "Главная", href: "/" },
  { name: "Атлас ледников", href: "/atlas" },
  { name: "Анализ деградации", href: "/analysis" },
  { name: "Прогноз водной безопасности", href: "/simulator" },
  { name: "Инициативы", href: "/initiatives" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-glacier">
            <Mountain className="h-6 w-6 text-background" />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-foreground">Glacier-Smart</p>
            <p className="text-xs text-muted-foreground">Tajikistan</p>
          </div>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden lg:flex lg:gap-1">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex lg:items-center lg:gap-3">
          <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-medium text-accent">
            2025 - Год ледников
          </span>
        </div>

        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-background lg:hidden">
          <div className="space-y-1 px-4 py-3">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-3">
              <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-medium text-accent">
                2025 - Год ледников
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
