import {
  ArrowRight,
  Package,
  QrCode,
  Sparkles,
  Truck,
} from "lucide-react";

const steps = [
  {
    icon: Truck,
    title: "Coleta e entrega programada",
    description:
      "Escolha sua rota e janela de horário. Coletamos no seu endereço sem contato direto.",
    color: "text-briso-blue",
    bg: "bg-briso-blue/10",
  },
  {
    icon: Sparkles,
    title: "Lava, seca e dobra",
    description:
      "Suas roupas passam por lavagem, secagem e dobragem com cuidado premium em cada etapa.",
    color: "text-briso-green",
    bg: "bg-briso-green/10",
  },
  {
    icon: Package,
    title: "Brisô Box exclusiva",
    description:
      "Cada saco é identificado na sua caixa exclusiva, com lacre numerado para segurança.",
    color: "text-briso-gold",
    bg: "bg-briso-gold/10",
  },
  {
    icon: QrCode,
    title: "Rastreio por QR Code",
    description:
      "Acompanhe em tempo real: triagem, lavagem, secagem, dobragem e entrega.",
    color: "text-briso-purple",
    bg: "bg-briso-purple/10",
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="section-padding bg-briso-navy-light/50">
      <div className="container-briso">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Como funciona
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-briso-muted">
            Do agendamento à entrega, tudo transparente e sem complicação.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="card-briso group relative p-6 transition-all hover:border-briso-green/30">
              <div className="mb-4 flex items-center justify-between">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${step.bg}`}>
                  <step.icon className={`h-6 w-6 ${step.color}`} aria-hidden="true" />
                </div>
                <span className="font-display text-2xl font-bold text-white/10">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-briso-muted">{step.description}</p>
              {index < steps.length - 1 && (
                <ArrowRight
                  className="absolute top-1/2 -right-3 hidden h-5 w-5 -translate-y-1/2 text-briso-muted/30 lg:block"
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
