"use client";

import Link from "next/link";
import { Heart, Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/hooks/use-store";

type HeaderProps = {
  search?: string;
  onSearch?: (value: string) => void;
};

export function Header({ search = "", onSearch }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const { totalItems, favorites } = useStore();

  const nav = [
    { label: "Ofertas", href: "/#ofertas" },
    { label: "Categorias", href: "/#categorias" },
    { label: "Produtos", href: "/#produtos" },
    { label: "Atendimento", href: "/#contato" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2" aria-label="Gracessoria">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-slate-900 text-sm font-black text-white">
            G
          </span>
          <span className="text-lg font-black tracking-tight text-slate-900">
            GRACESSORIA
          </span>
        </Link>

        <div className="relative ml-auto hidden flex-1 max-w-xl md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(event) => onSearch?.(event.target.value)}
            placeholder="Buscar iPhone, Samsung, Xiaomi..."
            className="h-11 w-full rounded-md border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
          />
        </div>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-1 sm:flex">
          <LinkIcon href="/#favoritos" icon={<Heart className="h-5 w-5" />} count={favorites.length} label="Favoritos" />
          <LinkIcon href="/carrinho" icon={<ShoppingCart className="h-5 w-5" />} count={totalItems} label="Carrinho" />
          <Button variant="outline" size="icon" aria-label="Login">
            <User className="h-5 w-5" />
          </Button>
        </div>

        <Button
          variant="outline"
          size="icon"
          className="ml-auto sm:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Abrir menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      <div className="border-t border-slate-100 px-4 py-3 md:hidden">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(event) => onSearch?.(event.target.value)}
            placeholder="Buscar produtos"
            className="h-11 w-full rounded-md border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:bg-white"
          />
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 shadow-xl sm:hidden">
          <div className="grid gap-2">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm font-bold text-slate-700 hover:bg-slate-100"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-3 gap-2">
              <LinkIcon href="/#favoritos" icon={<Heart className="h-5 w-5" />} count={favorites.length} label="Favoritos" />
              <LinkIcon href="/carrinho" icon={<ShoppingCart className="h-5 w-5" />} count={totalItems} label="Carrinho" />
              <Button variant="outline" className="h-12" aria-label="Login">
                <User className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function LinkIcon({
  href,
  icon,
  count,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  count: number;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="relative inline-flex h-11 min-w-11 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
      aria-label={label}
    >
      {icon}
      {count > 0 && (
        <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-blue-600 px-1 text-[11px] font-black text-white">
          {count}
        </span>
      )}
    </Link>
  );
}
