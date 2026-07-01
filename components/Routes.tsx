import { Clock, MapPin } from "lucide-react";
import { logisticsNotes, routes } from "@/lib/routes";

const routeColors = {
  blue: {
    border: "border-briso-blue/30",
    bg: "bg-briso-blue/10",
    text: "text-briso-blue-light",
    dot: "bg-briso-blue",
  },
  green: {
    border: "border-briso-green/30",
    bg: "bg-briso-green/10",
    text: "text-briso-green",
    dot: "bg-briso-green",
  },
  purple: {
    border: "border-briso-purple/30",
    bg: "bg-briso-purple/10",
    text: "text-briso-purple",
    dot: "bg-briso-purple",
  },
};

export default function Routes() {
  return (
    <section id="cobertura" className="section-padding bg-briso-navy-light/50">
      <div className="container-briso">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Cobertura e horários
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-briso-muted">
            Janelas de horários por rota. Escolha a que atende seu bairro.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {routes.map((route) => {
            const colors = routeColors[route.color];
            return (
              <div
                key={route.id}
                className={`card-briso border ${colors.border} p-6`}
              >
                <div className="flex items-center justify-between">
                  <h3 className={`font-display text-xl font-bold ${colors.text}`}>
                    {route.name}
                  </h3>
                  <div className={`flex items-center gap-1.5 rounded-full ${colors.bg} px-3 py-1 text-sm ${colors.text}`}>
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {route.timeWindow}
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-2">
                  <MapPin className={`mt-0.5 h-4 w-4 shrink-0 ${colors.text}`} aria-hidden="true" />
                  <div className="flex flex-wrap gap-2">
                    {route.neighborhoods.map((neighborhood) => (
                      <span
                        key={neighborhood}
                        className="rounded-lg bg-white/5 px-2.5 py-1 text-sm text-briso-text"
                      >
                        {neighborhood}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {logisticsNotes.map((note) => (
            <div
              key={note}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-briso-muted"
            >
              <div className="h-1.5 w-1.5 rounded-full bg-briso-green" />
              {note}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
