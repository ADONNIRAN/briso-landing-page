import {
  Clock,
  Crown,
  Shield,
  Tag,
  Truck,
  WashingMachine,
} from "lucide-react";
import { clubPartners } from "@/lib/plans";

const benefits = [
  {
    icon: Truck,
    title: "Coleta e entrega",
    description: "Programada e sem custo extra no seu endereço.",
  },
  {
    icon: WashingMachine,
    title: "Lava, seca, dobra e entrega",
    description: "Tudo pronto. Você só aproveita o tempo livre.",
  },
  {
    icon: Shield,
    title: "Segurança e pontualidade",
    description: "Lacre numerado e rastreio por QR Code em cada etapa.",
  },
  {
    icon: Clock,
    title: "Mais tempo para você",
    description: "Menos preocupação com roupas, mais tempo para o que importa.",
  },
  {
    icon: Tag,
    title: "Vantagens exclusivas",
    description: "Benefícios especiais para assinantes Brisô Premium.",
  },
  {
    icon: Crown,
    title: "Brisô Club",
    description: "Parcerias com negócios locais para você economizar ainda mais.",
  },
];

export default function Benefits() {
  return (
    <section className="section-padding">
      <div className="container-briso">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Por que escolher a Brisô?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-briso-muted">
            Um novo conceito de lavanderia por assinatura em Paulista.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="card-briso flex gap-4 p-6 transition-all hover:border-briso-green/30"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-briso-green/10">
                <benefit.icon className="h-6 w-6 text-briso-green" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-white">
                  {benefit.title}
                </h3>
                <p className="mt-1 text-sm text-briso-muted">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="mb-4 text-sm font-medium text-briso-muted">
            Parceiros do Brisô Club
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {clubPartners.map((partner) => (
              <span
                key={partner}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-briso-text"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
