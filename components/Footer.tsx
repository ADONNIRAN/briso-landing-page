import { Droplets, MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "5581995847520";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-briso-navy-light">
      <div className="section-padding !py-12">
        <div className="container-briso">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-briso-blue to-briso-green">
                <Droplets className="h-5 w-5 text-white" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display font-bold text-white">Brisô</p>
                <p className="text-xs text-briso-green">LAVA & SECA PREMIUM</p>
              </div>
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-briso-muted transition-colors hover:text-briso-green"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span className="text-sm">(81) 99584-7520 — Fale com a gente!</span>
            </a>
          </div>

          <div className="mt-8 rounded-xl bg-gradient-to-r from-briso-blue/20 to-briso-green/20 p-6 text-center">
            <p className="font-display text-lg font-semibold text-white">
              Menos preocupação.{" "}
              <span className="text-briso-green">Mais tempo</span> para o que
              importa.
            </p>
          </div>

          <p className="mt-8 text-center text-xs text-briso-muted">
            &copy; {new Date().getFullYear()} Brisô Lava & Seca Premium. Todos
            os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
