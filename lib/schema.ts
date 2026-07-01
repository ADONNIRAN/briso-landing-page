import { z } from "zod";

export const attentionOptions = [
  { value: "coleta-entrega", label: "Coleta e entrega" },
  { value: "briso-box", label: "Brisô Box" },
  { value: "plano-fundador", label: "Plano Fundador" },
  { value: "briso-club", label: "Brisô Club" },
  { value: "preco", label: "Preço" },
  { value: "seguranca", label: "Segurança e rastreabilidade" },
  { value: "outro", label: "Outro" },
] as const;

export const planOptions = [
  { value: "mensal", label: "Mensal R$ 299,90" },
  { value: "trimestral", label: "Trimestral R$ 279,90" },
  { value: "semestral", label: "Semestral R$ 249,90" },
  { value: "fundador", label: "Fundador R$ 229,90" },
  { value: "indeciso", label: "Ainda não decidiria" },
] as const;

export const leadSchema = z.object({
  name: z
    .string()
    .min(2, "Informe seu nome completo")
    .max(100, "Nome muito longo"),
  whatsapp: z
    .string()
    .min(10, "Informe um WhatsApp válido")
    .max(20, "WhatsApp inválido")
    .regex(/^[\d\s()+-]+$/, "Use apenas números e caracteres de telefone"),
  neighborhood: z
    .string()
    .min(2, "Informe seu bairro")
    .max(100, "Bairro muito longo"),
  route: z.string().min(1, "Selecione uma rota"),
  plan: z.string().min(1, "Selecione um plano de interesse"),
  attention: z.string().optional(),
  score: z
    .string()
    .optional()
    .refine(
      (val) =>
        !val ||
        val.trim() === "" ||
        (/^\d+$/.test(val) && Number(val) >= 0 && Number(val) <= 10),
      { message: "Informe um valor entre 0 e 10" }
    ),
  notes: z.string().max(500, "Máximo 500 caracteres").optional(),
});

export type LeadFormData = z.infer<typeof leadSchema>;
