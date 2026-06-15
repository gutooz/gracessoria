"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  BatteryCharging,
  CheckCircle2,
  Clock3,
  CreditCard,
  Headphones,
  Laptop,
  LockKeyhole,
  MapPin,
  ShieldCheck,
  Smartphone,
  Star,
  TimerReset,
  Truck,
  Watch,
} from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProductVisual } from "@/components/product-visual";
import { categories, products, type Category } from "@/data/products";

const categoryIcons = {
  smartphones: Smartphone,
  smartwatches: Watch,
  fones: Headphones,
  acessorios: BatteryCharging,
  tablets: Laptop,
};

export function Storefront() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category | "todos">("todos");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = category === "todos" || product.category === category;
      const term = search.trim().toLowerCase();
      const matchesSearch =
        !term ||
        [product.name, product.brand, product.color, ...product.specs]
          .join(" ")
          .toLowerCase()
          .includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header search={search} onSearch={setSearch} />
      <main>
        <section className="overflow-hidden bg-white">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 md:grid-cols-[1.05fr_0.95fr] md:py-16 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
              <Badge className="bg-blue-50 text-blue-700">Loja premium de celulares</Badge>
              <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Os Melhores Smartphones com os Menores Precos
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                Modelos selecionados, pagamento facilitado, entrega para todo o Brasil e atendimento rapido no WhatsApp.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" onClick={() => document.getElementById("produtos")?.scrollIntoView({ behavior: "smooth" })}>
                  Comprar Agora
                </Button>
                <Button size="lg" variant="outline" onClick={() => document.getElementById("ofertas")?.scrollIntoView({ behavior: "smooth" })}>
                  Ver Ofertas
                </Button>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-3 text-sm">
                {["Compra Segura", "12x sem complicacao", "Frete Gratis"].map((item) => (
                  <div key={item} className="rounded-md border border-slate-200 bg-white p-3 font-bold text-slate-700 shadow-sm">
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative min-h-[360px] rounded-lg bg-slate-950 p-5 sm:p-8"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(37,99,235,0.35),transparent_35%)]" />
              <div className="relative grid h-full grid-cols-2 items-center gap-4">
                <ProductVisual tone="from-slate-200 via-white to-blue-100" name="iPhone destaque" />
                <div className="text-white">
                  <p className="text-sm font-bold uppercase text-blue-200">Oferta da semana</p>
                  <h2 className="mt-2 text-3xl font-black leading-tight">iPhone 16 Pro Max</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-300">512GB, Camera Pro e acabamento em titanio.</p>
                  <div className="mt-5 rounded-md bg-white p-4 text-slate-950">
                    <p className="text-xs font-black uppercase text-slate-500">a partir de</p>
                    <p className="text-2xl font-black">12x R$ 749,92</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="categorias" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-black uppercase tracking-wide text-blue-600">Categorias</p>
              <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">Compre por departamento</h2>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5">
            {categories.map((item) => {
              const Icon = categoryIcons[item.id];
              return (
                <button
                  key={item.id}
                  onClick={() => setCategory(item.id)}
                  className="rounded-lg border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  <Icon className="h-7 w-7 text-blue-600" />
                  <span className="mt-4 block text-sm font-black text-slate-950">{item.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section id="produtos" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-wide text-blue-600">Produtos</p>
              <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">Celulares em destaque</h2>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              <FilterButton active={category === "todos"} onClick={() => setCategory("todos")}>Todos</FilterButton>
              {categories.map((item) => (
                <FilterButton key={item.id} active={category === item.id} onClick={() => setCategory(item.id)}>
                  {item.label}
                </FilterButton>
              ))}
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <div className="mt-6 rounded-lg border border-slate-200 bg-white p-10 text-center">
              <p className="font-bold text-slate-700">Nenhum produto encontrado.</p>
            </div>
          )}
        </section>

        <section id="ofertas" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-4 rounded-lg bg-slate-950 p-5 text-white md:grid-cols-[1fr_auto] md:items-center md:p-8">
            <div>
              <p className="flex items-center gap-2 text-sm font-black uppercase text-blue-200">
                <TimerReset className="h-4 w-4" />
                Ofertas Relampago
              </p>
              <h2 className="mt-2 text-3xl font-black">Precos especiais terminam em breve</h2>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {["03", "18", "42", "09"].map((value, index) => (
                <div key={index} className="rounded-md bg-white px-3 py-3 text-center text-slate-950">
                  <span className="block text-2xl font-black">{value}</span>
                  <span className="text-[10px] font-black uppercase text-slate-500">{["dias", "hrs", "min", "seg"][index]}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <TrustSection />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

function FilterButton({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`h-10 shrink-0 rounded-md px-4 text-sm font-bold transition ${
        active ? "bg-blue-600 text-white" : "border border-slate-200 bg-white text-slate-700 hover:border-blue-200"
      }`}
    >
      {children}
    </button>
  );
}

function TrustSection() {
  const items = [
    { icon: MapPin, text: "Entrega para todo Brasil" },
    { icon: Truck, text: "Frete Gratis acima de R$ 299" },
    { icon: ShieldCheck, text: "Garantia de 12 meses" },
    { icon: LockKeyhole, text: "Compra Segura" },
    { icon: CreditCard, text: "Parcelamento em ate 12x" },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {items.map(({ icon: Icon, text }) => (
          <div key={text} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <Icon className="h-6 w-6 text-blue-600" />
            <p className="mt-4 text-sm font-black text-slate-900">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    ["Marina Alves", "Comprei meu iPhone e recebi muito rapido. Atendimento claro e embalagem impecavel."],
    ["Rafael Lima", "A loja passa confianca. Gostei do checkout simples e das opcoes de parcelamento."],
    ["Bianca Torres", "Produto original, nota fiscal e suporte pelo WhatsApp no mesmo dia."],
  ];

  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-black text-slate-950 sm:text-3xl">Clientes que compram e recomendam</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {reviews.map(([name, text]) => (
            <article key={name} className="rounded-lg border border-slate-200 p-5 shadow-sm">
              <div className="flex gap-1 text-amber-500">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">{text}</p>
              <p className="mt-4 font-black text-slate-950">{name}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-5 rounded-lg border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-[1fr_420px] md:items-center md:p-8">
        <div>
          <p className="flex items-center gap-2 text-sm font-black uppercase text-blue-600">
            <Clock3 className="h-4 w-4" />
            Newsletter
          </p>
          <h2 className="mt-2 text-2xl font-black text-slate-950">Receba ofertas antes de todo mundo</h2>
        </div>
        <form className="flex flex-col gap-2 sm:flex-row">
          <input
            type="email"
            placeholder="Digite seu e-mail"
            className="h-12 min-w-0 flex-1 rounded-md border border-slate-200 px-4 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
          <Button type="button" className="h-12">
            <CheckCircle2 className="h-5 w-5" />
            Receber Ofertas
          </Button>
        </form>
      </div>
    </section>
  );
}
