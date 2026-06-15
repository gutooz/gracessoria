"use client";

import Link from "next/link";
import { Heart, ShieldCheck, ShoppingCart, Star, Truck } from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ProductVisual } from "@/components/product-visual";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency, type Product } from "@/data/products";
import { useStore } from "@/hooks/use-store";
import { cn } from "@/lib/utils";

export function ProductDetail({ product }: { product: Product }) {
  const { addToCart, toggleFavorite, favorites } = useStore();
  const isFavorite = favorites.includes(product.id);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link href="/" className="text-sm font-bold text-blue-600">
          Voltar para a loja
        </Link>
        <section className="mt-6 grid gap-8 rounded-lg border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-[0.95fr_1.05fr] md:p-8">
          <div className="rounded-lg bg-slate-50 p-6">
            <ProductVisual tone={product.imageTone} name={product.name} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{product.badge}</Badge>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-black uppercase text-emerald-700">
                Frete Gratis
              </span>
            </div>
            <h1 className="mt-4 text-3xl font-black leading-tight text-slate-950 sm:text-4xl">
              {product.name}
            </h1>
            <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-amber-500">
              <Star className="h-4 w-4 fill-current" />
              {product.rating}
              <span className="text-slate-400">({product.reviews} avaliacoes)</span>
            </div>
            <p className="mt-5 max-w-2xl leading-7 text-slate-600">{product.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {product.specs.map((spec) => (
                <span key={spec} className="rounded-md bg-slate-100 px-3 py-2 text-sm font-black text-slate-700">
                  {spec}
                </span>
              ))}
            </div>
            <div className="mt-8 rounded-lg border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-black uppercase text-slate-500">Preco especial</p>
              <p className="mt-1 text-4xl font-black tracking-tight text-slate-950">
                {formatCurrency(product.price)}
              </p>
              <p className="mt-2 font-bold text-slate-600">{product.installments}</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_52px]">
                <Button size="lg" onClick={() => addToCart(product.id)}>
                  <ShoppingCart className="h-5 w-5" />
                  Comprar Agora
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => toggleFavorite(product.id)}
                  aria-label="Favoritar"
                >
                  <Heart className={cn("h-5 w-5", isFavorite && "fill-blue-600 text-blue-600")} />
                </Button>
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Info icon={<Truck className="h-5 w-5" />} text="Entrega para todo Brasil" />
              <Info icon={<ShieldCheck className="h-5 w-5" />} text="Garantia de 12 meses" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function Info({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 text-sm font-black text-slate-700">
      <span className="text-blue-600">{icon}</span>
      {text}
    </div>
  );
}
