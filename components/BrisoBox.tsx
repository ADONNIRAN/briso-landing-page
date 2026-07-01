import { Lock, Package, QrCode } from "lucide-react";

export default function BrisoBox() {
  return (
    <section className="section-padding bg-briso-navy-light/50">
      <div className="container-briso">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative flex justify-center">
            <div className="card-briso glow-blue w-full max-w-sm p-8">
              <div className="mx-auto flex h-40 w-40 items-center justify-center rounded-2xl bg-gradient-to-br from-briso-blue to-briso-blue-light">
                <Package className="h-20 w-20 text-white/90" aria-hidden="true" />
              </div>
              <div className="mt-6 flex justify-center">
                <div className="rounded-xl border border-white/20 bg-white p-3">
                  <QrCode className="h-16 w-16 text-briso-navy" aria-hidden="true" />
                </div>
              </div>
              <p className="mt-4 text-center text-sm text-briso-muted">
                QR Code exclusivo por cliente
              </p>
            </div>
          </div>

          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-briso-blue/30 bg-briso-blue/10 px-4 py-1.5 text-sm font-medium text-briso-blue-light">
              <Lock className="h-4 w-4" aria-hidden="true" />
              Exclusiva para assinantes
            </div>

            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Brisô Box
            </h2>
            <p className="mt-4 text-lg text-briso-muted">
              Sua caixa exclusiva de identificação. Cada saco de roupa é
              vinculado ao seu QR Code, garantindo segurança, pontualidade e
              rastreabilidade em todas as etapas.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "Roupas identificadas e protegidas",
                "Lacre numerado em cada coleta",
                "Rastreio completo por QR Code",
                "Incluída no kit de boas-vindas",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-briso-text">
                  <div className="h-2 w-2 rounded-full bg-briso-green" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
