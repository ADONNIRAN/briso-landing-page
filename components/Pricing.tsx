import { Check, Crown } from "lucide-react";
import { clubPartners, plans } from "@/lib/plans";

const headerColors = {
  blue: "bg-briso-blue",
  green: "bg-briso-green",
  gold: "bg-gradient-to-r from-briso-gold to-briso-gold-dark",
};

export default function Pricing() {
  return (
    <section id="planos" className="section-padding">
      <div className="container-briso">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Planos que fazem sua vida mais leve
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-briso-muted">
            Escolha o plano ideal. O Assinante Fundador garante o menor preço
            para sempre.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`card-briso flex flex-col overflow-hidden transition-all ${
                plan.featured
                  ? "glow-gold border-briso-gold/40 ring-1 ring-briso-gold/30 lg:scale-105"
                  : "hover:border-briso-green/30"
              }`}
            >
              <div
                className={`px-4 py-3 text-center ${
                  headerColors[plan.headerColor]
                } ${plan.headerColor === "gold" ? "text-briso-navy" : "text-white"}`}
              >
                {plan.featured && (
                  <p className="text-xs font-bold tracking-wider uppercase">
                    Oferta única
                  </p>
                )}
                <p className="font-display text-lg font-bold">{plan.name}</p>
                {plan.badge && (
                  <p className="mt-1 text-xs font-semibold">{plan.badge}</p>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="text-center">
                  <p className="font-display text-3xl font-extrabold text-white">
                    {plan.priceLabel}
                  </p>
                  <p className="mt-1 text-xs text-briso-muted">por mês</p>
                  <p className="mt-2 text-sm text-briso-muted">
                    {plan.description}
                  </p>
                </div>

                <ul className="mt-5 flex-1 space-y-2.5">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-briso-text"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-briso-green"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {plan.featured && (
                  <div className="mt-4 flex items-center gap-2 rounded-lg border border-briso-gold/30 bg-briso-gold/10 p-3">
                    <Crown className="h-5 w-5 text-briso-gold" aria-hidden="true" />
                    <span className="text-xs font-semibold text-briso-gold">
                      Brisô VIP — Prioridade e condições especiais
                    </span>
                  </div>
                )}

                <div className="mt-4 border-t border-white/10 pt-4">
                  <p className="mb-2 text-xs text-briso-muted">Brisô Club</p>
                  <div className="flex flex-wrap gap-1">
                    {clubPartners.map((partner) => (
                      <span
                        key={partner}
                        className="rounded bg-white/5 px-2 py-0.5 text-[10px] text-briso-muted"
                      >
                        {partner}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href="#pre-assinatura"
                  className={`mt-5 block w-full rounded-xl py-2.5 text-center text-sm font-semibold transition-all ${
                    plan.featured
                      ? "bg-briso-gold text-briso-navy hover:bg-briso-gold-dark"
                      : "bg-white/10 text-white hover:bg-briso-green hover:text-briso-navy"
                  }`}
                >
                  {plan.featured ? "Quero ser Fundador" : "Escolher plano"}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
