"use client";

import Link from "next/link";
import { CreditCard, MapPin, ShieldCheck } from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/data/products";
import { useStore } from "@/hooks/use-store";

export function CheckoutPage() {
  const { lines, subtotal, shipping, total } = useStore();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_380px] lg:px-8">
        <section>
          <h1 className="text-3xl font-black text-slate-950">Checkout</h1>
          <div className="mt-6 grid gap-4">
            <Panel icon={<MapPin className="h-5 w-5" />} title="Entrega">
              <div className="grid gap-3 sm:grid-cols-2">
                <Input placeholder="Nome completo" />
                <Input placeholder="Telefone" />
                <Input placeholder="CEP" />
                <Input placeholder="Endereco" />
              </div>
            </Panel>
            <Panel icon={<CreditCard className="h-5 w-5" />} title="Pagamento">
              <div className="grid gap-3 sm:grid-cols-2">
                <Input placeholder="Numero do cartao" />
                <Input placeholder="Nome impresso" />
                <Input placeholder="Validade" />
                <Input placeholder="CVV" />
              </div>
            </Panel>
            <Panel icon={<ShieldCheck className="h-5 w-5" />} title="Seguranca">
              <p className="text-sm leading-6 text-slate-600">
                Checkout visual demonstrativo com ambiente preparado para integracao futura de gateway de pagamento.
              </p>
            </Panel>
          </div>
        </section>
        <aside className="h-fit rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-xl font-black">Seu pedido</h2>
          <div className="mt-4 grid gap-3">
            {lines.length === 0 ? (
              <p className="text-sm text-slate-500">Nenhum produto no carrinho.</p>
            ) : (
              lines.map((line) => (
                <div key={line.productId} className="flex justify-between gap-3 text-sm">
                  <span className="font-semibold text-slate-600">{line.quantity}x {line.product.name}</span>
                  <span className="font-black">{formatCurrency(line.product.price * line.quantity)}</span>
                </div>
              ))
            )}
          </div>
          <div className="mt-5 grid gap-2 border-t border-slate-200 pt-4 text-sm font-semibold">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
            <div className="flex justify-between"><span>Frete</span><span>{shipping === 0 ? "Gratis" : formatCurrency(shipping)}</span></div>
            <div className="flex justify-between text-lg font-black"><span>Total</span><span>{formatCurrency(total)}</span></div>
          </div>
          <Button className="mt-6 w-full" size="lg" disabled={lines.length === 0}>
            Confirmar pedido
          </Button>
          <Link href="/carrinho" className="mt-4 block text-center text-sm font-bold text-blue-600">
            Voltar ao carrinho
          </Link>
        </aside>
      </main>
      <Footer />
    </div>
  );
}

function Panel({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-black text-slate-950">
        <span className="grid h-9 w-9 place-items-center rounded-md bg-blue-50 text-blue-600">{icon}</span>
        {title}
      </h2>
      {children}
    </div>
  );
}

function Input({ placeholder }: { placeholder: string }) {
  return (
    <input
      placeholder={placeholder}
      className="h-12 rounded-md border border-slate-200 px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
    />
  );
}
