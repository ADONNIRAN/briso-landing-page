import { Crown, MessageCircle, QrCode } from "lucide-react";

const WHATSAPP_NUMBER = "5581995847520";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-20">
      <div className="absolute inset-0 bg-gradient-to-b from-briso-blue/10 via-transparent to-transparent" />
      <div className="absolute top-20 right-0 h-96 w-96 rounded-full bg-briso-green/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-briso-blue/5 blur-3xl" />

      <div className="container-briso relative px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="animate-fade-in-up">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-briso-gold/30 bg-briso-gold/10 px-4 py-1.5 text-sm font-medium text-briso-gold">
              <Crown className="h-4 w-4" aria-hidden="true" />
              Somente 50 vagas de Fundador
            </div>

            <h1 className="font-display text-4xl leading-tight font-extrabold sm:text-5xl lg:text-6xl">
              Mais tempo{" "}
              <span className="gradient-text">para você!</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg text-briso-muted">
              Lavanderia por assinatura em Paulista com coleta e entrega
              programada, rastreio por QR Code e cuidado premium em cada peça.
            </p>

            <p className="mt-2 text-base text-briso-muted">
              Planos que fazem sua vida mais leve.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href="#pre-assinatura" className="btn-primary text-base">
                Garanta sua vaga de Fundador
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-base"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Fale no WhatsApp
              </a>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="card-briso glow-green relative w-full max-w-md p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-briso-blue to-briso-green">
                  <QrCode className="h-8 w-8 text-white" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-white">
                    Brisô Box
                  </p>
                  <p className="text-sm text-briso-muted">
                    Exclusiva para assinantes
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
                  <div className="h-2 w-2 rounded-full bg-briso-green" />
                  <span className="text-sm">Coleta e entrega no seu endereço</span>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
                  <div className="h-2 w-2 rounded-full bg-briso-blue" />
                  <span className="text-sm">Lava, seca, dobra e entrega</span>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
                  <div className="h-2 w-2 rounded-full bg-briso-gold" />
                  <span className="text-sm">Rastreio por QR Code em tempo real</span>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-briso-gold/30 bg-briso-gold/10 p-4 text-center">
                <p className="text-sm font-semibold text-briso-gold">
                  Pré-assinatura sem custo
                </p>
                <p className="mt-1 text-xs text-briso-muted">
                  Sem taxa de adesão · Sem fidelidade
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
