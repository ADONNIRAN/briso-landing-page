"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "Como funciona a coleta?",
    answer:
      "Você escolhe sua rota e janela de horário no agendamento. Nossa equipe coleta no seu endereço na janela programada, sem necessidade de contato direto. Até 2 sacos por assinante no mesmo dia.",
  },
  {
    question: "O que é o rastreio por QR Code?",
    answer:
      "Cada saco recebe um QR Code exclusivo vinculado ao seu cadastro. A cada leitura, o sistema atualiza a fase do processo: triagem, lavagem, secagem, dobragem e entrega. Você acompanha tudo em tempo real.",
  },
  {
    question: "O que é a Brisô Box?",
    answer:
      "É a caixa exclusiva de identificação do assinante, com lacre numerado e QR Code. Suas roupas ficam protegidas e rastreadas em todas as etapas. Incluída no kit de boas-vindas.",
  },
  {
    question: "A pré-assinatura tem custo?",
    answer:
      "Não! A pré-assinatura é totalmente gratuita e sem compromisso. Sem taxa de adesão, sem fidelidade e sem complicação. Garante sua prioridade na lista VIP.",
  },
  {
    question: "O que é o Plano Fundador?",
    answer:
      "É uma oferta única com apenas 50 vagas. O Assinante Fundador paga R$ 229,90/mês — o menor preço — e mantém essa condição especial para sempre, com prioridade e benefícios VIP.",
  },
  {
    question: "Quais bairros são atendidos?",
    answer:
      "Atendemos Paulista e região com 3 rotas: Rota 1 (Maranguape, Torres Galvão, Jd Paulista, Aurora, entre outros), Rota 2 (Janga, Pau Amarelo, Maria Farinha) e Rota Add para coletas adicionais.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding">
      <div className="container-briso max-w-3xl">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Perguntas frequentes
          </h2>
          <p className="mt-4 text-briso-muted">
            Tire suas dúvidas sobre o serviço Brisô Premium.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="card-briso overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between p-5 text-left transition-colors hover:bg-white/5"
                  aria-expanded={isOpen}
                >
                  <span className="font-display font-semibold text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-briso-muted transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-white/10 px-5 pb-5 pt-3">
                    <p className="text-sm text-briso-muted">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
