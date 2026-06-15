import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer id="contato" className="border-t border-slate-200 bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-blue-600 text-sm font-black">
              G
            </span>
            <span className="text-xl font-black tracking-tight">GRACESSORIA</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
            Tecnologia premium, compra segura e atendimento proximo para voce
            escolher seu proximo celular com confianca.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-black uppercase tracking-wide text-slate-400">
            Institucional
          </h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-200">
            {["Sobre Nos", "Trocas e Devolucoes", "Politica de Privacidade", "Contato", "Termos de Uso"].map((item) => (
              <Link key={item} href="#" className="hover:text-white">
                {item}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-black uppercase tracking-wide text-slate-400">
            Atendimento
          </h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-200">
            <span className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-blue-400" />
              (11) 99999-9999
            </span>
            <span className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-blue-400" />
              contato@gracessoria.com.br
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-slate-400">
        © 2026 Gracessoria. Loja demonstrativa com dados mocados.
      </div>
    </footer>
  );
}
