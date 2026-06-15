"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ProductVisual } from "@/components/product-visual";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/data/products";
import { useStore } from "@/hooks/use-store";

export function CartPage() {
  const { lines, subtotal, shipping, total, setQuantity, removeFromCart } = useStore();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_380px] lg:px-8">
        <section>
          <h1 className="text-3xl font-black text-slate-950">Carrinho</h1>
          <div className="mt-6 grid gap-3">
            {lines.length === 0 ? (
              <div className="rounded-lg border border-slate-200 bg-white p-10 text-center">
                <ShoppingBag className="mx-auto h-10 w-10 text-blue-600" />
                <p className="mt-4 font-bold text-slate-700">Seu carrinho esta vazio.</p>
                <Link href="/">
                  <Button className="mt-5">Ver produtos</Button>
                </Link>
              </div>
            ) : (
              lines.map((line) => (
                <article key={line.productId} className="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[120px_1fr_auto] sm:items-center">
                  <ProductVisual tone={line.product.imageTone} name={line.product.name} compact />
                  <div>
                    <h2 className="font-black text-slate-950">{line.product.name}</h2>
                    <p className="mt-1 text-sm font-semibold text-slate-500">{line.product.installments}</p>
                    <p className="mt-3 text-xl font-black">{formatCurrency(line.product.price)}</p>
                  </div>
                  <div className="flex items-center gap-2 sm:flex-col sm:items-end">
                    <div className="flex h-10 items-center rounded-md border border-slate-200">
                      <button className="grid h-10 w-10 place-items-center" onClick={() => setQuantity(line.productId, line.quantity - 1)}>
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center text-sm font-black">{line.quantity}</span>
                      <button className="grid h-10 w-10 place-items-center" onClick={() => setQuantity(line.productId, line.quantity + 1)}>
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => removeFromCart(line.productId)}>
                      <Trash2 className="h-4 w-4" />
                      Remover
                    </Button>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>
        <aside className="h-fit rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-xl font-black">Resumo do pedido</h2>
          <div className="mt-5 grid gap-3 text-sm">
            <Row label="Subtotal" value={formatCurrency(subtotal)} />
            <Row label="Frete" value={shipping === 0 ? "Gratis" : formatCurrency(shipping)} />
            <div className="border-t border-slate-200 pt-3">
              <Row label="Total" value={formatCurrency(total)} strong />
            </div>
          </div>
          <Link href="/checkout">
            <Button className="mt-6 w-full" size="lg" disabled={lines.length === 0}>
              Finalizar compra
            </Button>
          </Link>
        </aside>
      </main>
      <Footer />
    </div>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex items-center justify-between ${strong ? "text-lg font-black" : "font-semibold text-slate-600"}`}>
      <span>{label}</span>
      <span className="text-slate-950">{value}</span>
    </div>
  );
}
