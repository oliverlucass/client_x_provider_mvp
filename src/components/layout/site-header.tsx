import Link from "next/link";
import { Bell } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur-xl">
      <div className="container flex h-14 items-center justify-between px-4">
        <Logo />

        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="/busca"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Encontrar profissionais
          </Link>
          <Link
            href="/como-funciona"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Como funciona
          </Link>
          <Link
            href="/para-profissionais"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Sou profissional
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-emerald-500" />
          </Button>
          <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
            Entrar
          </Button>
          <Button variant="trust" size="sm" className="hidden sm:inline-flex">
            Cadastrar
          </Button>
        </div>
      </div>
    </header>
  );
}
