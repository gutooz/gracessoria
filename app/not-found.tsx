import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-4 text-center">
      <div>
        <h1 className="text-4xl font-black text-slate-950">Pagina nao encontrada</h1>
        <p className="mt-3 text-slate-600">O conteudo solicitado nao esta disponivel.</p>
        <Link href="/">
          <Button className="mt-6">Voltar para a loja</Button>
        </Link>
      </div>
    </main>
  );
}
