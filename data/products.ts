export type Category =
  | "smartphones"
  | "smartwatches"
  | "fones"
  | "acessorios"
  | "tablets";

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  installments: string;
  rating: number;
  reviews: number;
  specs: string[];
  color: string;
  badge: string;
  stock: number;
  imageTone: string;
  description: string;
};

export const categories = [
  { id: "smartphones", label: "Smartphones" },
  { id: "smartwatches", label: "Smartwatches" },
  { id: "fones", label: "Fones Bluetooth" },
  { id: "acessorios", label: "Acessorios" },
  { id: "tablets", label: "Tablets" },
] satisfies { id: Category; label: string }[];

export const products: Product[] = [
  {
    id: "iphone-16-pro-max",
    slug: "iphone-16-pro-max",
    name: "iPhone 16 Pro Max",
    brand: "Apple",
    category: "smartphones",
    price: 8999,
    installments: "12x de R$ 749,92",
    rating: 4.9,
    reviews: 284,
    specs: ["512GB", "Titanio Natural", "Camera Pro", "Tela 6.9\""],
    color: "Titanio Natural",
    badge: "Mais desejado",
    stock: 18,
    imageTone: "from-slate-200 via-zinc-100 to-stone-300",
    description:
      "Performance extrema, acabamento em titanio e um conjunto Pro de cameras para quem exige o maximo.",
  },
  {
    id: "samsung-galaxy-s25-ultra",
    slug: "samsung-galaxy-s25-ultra",
    name: "Samsung Galaxy S25 Ultra",
    brand: "Samsung",
    category: "smartphones",
    price: 7499,
    installments: "12x de R$ 624,92",
    rating: 4.8,
    reviews: 231,
    specs: ["512GB", "12GB RAM", "Tela AMOLED", "S-Pen"],
    color: "Azul Titanio",
    badge: "Oferta premium",
    stock: 24,
    imageTone: "from-blue-200 via-sky-100 to-slate-300",
    description:
      "Tela AMOLED expansiva, produtividade com S-Pen e potencia para multitarefa pesada.",
  },
  {
    id: "iphone-15",
    slug: "iphone-15",
    name: "iPhone 15",
    brand: "Apple",
    category: "smartphones",
    price: 5499,
    installments: "12x de R$ 458,25",
    rating: 4.8,
    reviews: 418,
    specs: ["256GB", "Dynamic Island", "Camera 48MP"],
    color: "Preto",
    badge: "Top vendas",
    stock: 31,
    imageTone: "from-slate-900 via-slate-700 to-slate-400",
    description:
      "Design refinado, camera de 48MP e Dynamic Island em uma experiencia Apple completa.",
  },
  {
    id: "samsung-galaxy-a56",
    slug: "samsung-galaxy-a56",
    name: "Samsung Galaxy A56",
    brand: "Samsung",
    category: "smartphones",
    price: 2499,
    installments: "12x de R$ 208,25",
    rating: 4.7,
    reviews: 176,
    specs: ["256GB", "8GB RAM", "5G"],
    color: "Grafite",
    badge: "Custo-beneficio",
    stock: 45,
    imageTone: "from-zinc-300 via-slate-200 to-zinc-500",
    description:
      "5G, armazenamento generoso e desempenho equilibrado para o dia a dia.",
  },
  {
    id: "motorola-edge-60-pro",
    slug: "motorola-edge-60-pro",
    name: "Motorola Edge 60 Pro",
    brand: "Motorola",
    category: "smartphones",
    price: 3999,
    installments: "12x de R$ 333,25",
    rating: 4.7,
    reviews: 149,
    specs: ["512GB", "OLED", "5G"],
    color: "Verde Nebula",
    badge: "Novo",
    stock: 28,
    imageTone: "from-emerald-200 via-teal-100 to-slate-300",
    description:
      "Tela OLED fluida, conectividade 5G e memoria de sobra para fotos, videos e apps.",
  },
  {
    id: "xiaomi-15-ultra",
    slug: "xiaomi-15-ultra",
    name: "Xiaomi 15 Ultra",
    brand: "Xiaomi",
    category: "smartphones",
    price: 6799,
    installments: "12x de R$ 566,58",
    rating: 4.8,
    reviews: 203,
    specs: ["512GB", "Leica Camera", "Snapdragon"],
    color: "Branco Ceramico",
    badge: "Camera Leica",
    stock: 16,
    imageTone: "from-white via-stone-100 to-zinc-300",
    description:
      "Fotografia avancada com assinatura Leica e plataforma Snapdragon de alto desempenho.",
  },
];

export const featuredAccessories: Product[] = [
  {
    id: "watch-pro",
    slug: "watch-pro",
    name: "Galaxy Watch Pro LTE",
    brand: "Samsung",
    category: "smartwatches",
    price: 1899,
    installments: "10x de R$ 189,90",
    rating: 4.7,
    reviews: 91,
    specs: ["LTE", "AMOLED", "GPS"],
    color: "Preto",
    badge: "Fitness",
    stock: 20,
    imageTone: "from-slate-800 via-slate-600 to-blue-300",
    description: "Relogio inteligente com LTE, monitoramento de saude e GPS.",
  },
  {
    id: "buds-air",
    slug: "buds-air",
    name: "Buds Air Max ANC",
    brand: "Gracessoria",
    category: "fones",
    price: 499,
    installments: "6x de R$ 83,17",
    rating: 4.6,
    reviews: 76,
    specs: ["Bluetooth 5.3", "ANC", "36h bateria"],
    color: "Branco",
    badge: "Frete gratis",
    stock: 64,
    imageTone: "from-sky-100 via-white to-slate-200",
    description: "Audio limpo, cancelamento ativo de ruido e estojo compacto.",
  },
];

export const allProducts = [...products, ...featuredAccessories];

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);
}

export function getProductBySlug(slug: string) {
  return allProducts.find((product) => product.slug === slug);
}
