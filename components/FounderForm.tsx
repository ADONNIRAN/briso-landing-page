"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  attentionOptions,
  leadSchema,
  planOptions,
  type LeadFormData,
} from "@/lib/schema";
import { routes } from "@/lib/routes";

const WHATSAPP_NUMBER = "5581995847520";

function buildWhatsAppMessage(data: LeadFormData): string {
  const planLabel =
    planOptions.find((p) => p.value === data.plan)?.label ?? data.plan;
  const attentionLabel = data.attention
    ? attentionOptions.find((a) => a.value === data.attention)?.label
    : null;

  const lines = [
    "Olá! Quero fazer minha pré-assinatura Brisô Premium.",
    "",
    `Nome: ${data.name}`,
    `WhatsApp: ${data.whatsapp}`,
    `Bairro: ${data.neighborhood}`,
    `Rota: ${data.route}`,
    `Plano de interesse: ${planLabel}`,
  ];

  if (attentionLabel) lines.push(`O que mais chamou atenção: ${attentionLabel}`);
  if (data.score && data.score.trim() !== "") {
    lines.push(`Chance de assinar (0-10): ${data.score}`);
  }
  if (data.notes) lines.push(`Observações: ${data.notes}`);

  return encodeURIComponent(lines.join("\n"));
}

export default function FounderForm() {
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [submittedData, setSubmittedData] = useState<LeadFormData | null>(
    null
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      plan: "fundador",
      route: "",
    },
  });

  const onSubmit = async (data: LeadFormData) => {
    setSubmitStatus("loading");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Falha ao enviar");
      }

      setSubmittedData(data);
      setSubmitStatus("success");
      reset();
    } catch {
      setSubmitStatus("error");
    }
  };

  if (submitStatus === "success" && submittedData) {
    return (
      <section id="pre-assinatura" className="section-padding bg-briso-navy-light/50">
        <div className="container-briso max-w-2xl text-center">
          <div className="card-briso glow-green p-8">
            <CheckCircle2
              className="mx-auto h-16 w-16 text-briso-green"
              aria-hidden="true"
            />
            <h2 className="mt-4 font-display text-2xl font-bold text-white">
              Pré-assinatura registrada!
            </h2>
            <p className="mt-2 text-briso-muted">
              Obrigado, {submittedData.name}! Sua vaga na lista VIP foi
              garantida. Em breve entraremos em contato.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${buildWhatsAppMessage(submittedData)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-6"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Continuar no WhatsApp
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmitStatus("idle");
                setSubmittedData(null);
              }}
              className="mt-4 block w-full text-sm text-briso-muted hover:text-briso-green"
            >
              Enviar outro cadastro
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="pre-assinatura" className="section-padding bg-briso-navy-light/50">
      <div className="container-briso">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Faça sua pré-assinatura{" "}
              <span className="gradient-text">sem custo!</span>
            </h2>
            <p className="mt-4 text-lg text-briso-muted">
              Garanta sua vaga de Assinante Fundador. Vagas limitadas — somente
              50 disponíveis.
            </p>

            <ul className="mt-8 space-y-3">
              {[
                "Sem taxa de adesão",
                "Sem fidelidade",
                "Sem complicação",
                "Atendimento humanizado",
                "Mais tempo para você",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-briso-text">
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-briso-green"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-xl border border-briso-gold/30 bg-briso-gold/10 p-4">
              <p className="text-sm font-semibold text-briso-gold">
                Garanta sua vaga de Fundador e pague menos para sempre!
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="card-briso p-6 sm:p-8"
            noValidate
          >
            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="label-briso">
                  Nome completo *
                </label>
                <input
                  id="name"
                  type="text"
                  className="input-briso"
                  placeholder="Seu nome"
                  {...register("name")}
                  aria-invalid={!!errors.name}
                />
                {errors.name && (
                  <p className="error-briso" role="alert">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="whatsapp" className="label-briso">
                  WhatsApp *
                </label>
                <input
                  id="whatsapp"
                  type="tel"
                  className="input-briso"
                  placeholder="(81) 99999-9999"
                  {...register("whatsapp")}
                  aria-invalid={!!errors.whatsapp}
                />
                {errors.whatsapp && (
                  <p className="error-briso" role="alert">
                    {errors.whatsapp.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="neighborhood" className="label-briso">
                  Bairro *
                </label>
                <input
                  id="neighborhood"
                  type="text"
                  className="input-briso"
                  placeholder="Ex: Maranguape 1"
                  {...register("neighborhood")}
                  aria-invalid={!!errors.neighborhood}
                />
                {errors.neighborhood && (
                  <p className="error-briso" role="alert">
                    {errors.neighborhood.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="route" className="label-briso">
                  Rota de interesse *
                </label>
                <select
                  id="route"
                  className="input-briso"
                  {...register("route")}
                  aria-invalid={!!errors.route}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Selecione uma rota
                  </option>
                  {routes.map((route) => (
                    <option key={route.id} value={route.name}>
                      {route.name} — {route.timeWindow}
                    </option>
                  ))}
                </select>
                {errors.route && (
                  <p className="error-briso" role="alert">
                    {errors.route.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="plan" className="label-briso">
                  Plano de interesse *
                </label>
                <select
                  id="plan"
                  className="input-briso"
                  {...register("plan")}
                  aria-invalid={!!errors.plan}
                >
                  {planOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {errors.plan && (
                  <p className="error-briso" role="alert">
                    {errors.plan.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="attention" className="label-briso">
                  O que mais chamou sua atenção?
                </label>
                <select
                  id="attention"
                  className="input-briso"
                  {...register("attention")}
                >
                  <option value="">Selecione (opcional)</option>
                  {attentionOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="score" className="label-briso">
                  De 0 a 10, qual a chance de você assinar? (opcional)
                </label>
                <input
                  id="score"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  className="input-briso"
                  placeholder="Ex: 8"
                  {...register("score")}
                  aria-invalid={!!errors.score}
                />
                {errors.score && (
                  <p className="error-briso" role="alert">
                    {errors.score.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="notes" className="label-briso">
                  O que falta para você fazer sua pré-assinatura hoje?
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  className="input-briso resize-none"
                  placeholder="Conte-nos (opcional)"
                  {...register("notes")}
                  aria-invalid={!!errors.notes}
                />
                {errors.notes && (
                  <p className="error-briso" role="alert">
                    {errors.notes.message}
                  </p>
                )}
              </div>
            </div>

            {submitStatus === "error" && (
              <p className="error-briso mt-4" role="alert">
                Erro ao enviar. Tente novamente ou fale conosco no WhatsApp.
              </p>
            )}

            <button
              type="submit"
              disabled={submitStatus === "loading"}
              className="btn-primary mt-6 w-full disabled:opacity-60"
            >
              {submitStatus === "loading" ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  Enviando...
                </>
              ) : (
                "Garantir minha vaga de Fundador"
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
