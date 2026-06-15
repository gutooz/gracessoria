"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { ProductVisual } from "@/components/product-visual";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency, type Product } from "@/data/products";
import { useStore } from "@/hooks/use-store";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleFavorite, favorites } = useStore();
  const isFavorite = favorites.includes(product.id);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/80"
    >
      <div className="relative bg-slate-50 px-4 pt-5">
        <div className="absolute left-4 top-4 z-10 flex flex-col gap-2">
          <Badge>{product.badge}</Badge>
          <span className="w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-black uppercase text-emerald-700">
            Frete Gratis
          </span>
        </div>
        <button
          onClick={() => toggleFavorite(product.id)}
          className={cn(
            "absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-md border border-slate-200 bg-white text-slate-500 transition hover:text-blue-600",
            isFavorite && "border-blue-200 bg-blue-50 text-blue-600",
          )}
          aria-label="Favoritar produto"
        >
          <Heart className={cn("h-5 w-5", isFavorite && "fill-current")} />
        </button>
        <Link href={`/produto/${product.slug}`}>
          <ProductVisual tone={product.imageTone} name={product.name} />
        </Link>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-1 text-sm font-semibold text-amber-500">
          <Star className="h-4 w-4 fill-current" />
          {product.rating}
          <span className="font-medium text-slate-400">({product.reviews})</span>
        </div>
        <Link href={`/produto/${product.slug}`} className="mt-2">
          <h3 className="min-h-12 text-base font-black leading-6 text-slate-950 group-hover:text-blue-700">
            {product.name}
          </h3>
        </Link>
        <div className="mt-3 flex flex-wrap gap-2">
          {product.specs.slice(0, 3).map((spec) => (
            <span key={spec} className="rounded-md bg-slate-100 px-2 py-1 text-xs font-bold text-slate-600">
              {spec}
            </span>
          ))}
        </div>
        <div className="mt-auto pt-5">
          <p className="text-2xl font-black tracking-tight text-slate-950">
            {formatCurrency(product.price)}
          </p>
          <p className="mt-1 text-sm font-semibold text-slate-500">
            {product.installments}
          </p>
          <div className="mt-4 grid grid-cols-[1fr_44px] gap-2">
            <Button onClick={() => addToCart(product.id)}>Comprar</Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => addToCart(product.id)}
              aria-label="Adicionar ao carrinho"
            >
              <ShoppingCart className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
