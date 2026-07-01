export interface Plan {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  description: string;
  headerColor: "blue" | "green" | "gold";
  featured?: boolean;
  badge?: string;
  features: string[];
}

export const plans: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: 299.9,
    priceLabel: "R$ 299,90",
    description: "Flexível e sem compromisso.",
    headerColor: "blue",
    features: [
      "4 coletas premium (lava, seca, dobra e entrega)",
      "1 add-on gratuito (coleta extra)",
      "1 Brisô Experience (ciclo na loja)",
      "Kit de boas-vindas com 1 Brisô Box",
      "Acesso ao Brisô Club",
    ],
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: 279.9,
    priceLabel: "R$ 279,90",
    description: "Mais praticidade.",
    headerColor: "blue",
    features: [
      "4 coletas premium (lava, seca, dobra e entrega)",
      "1 coleta extra nos meses com 5 semanas",
      "1 add-on gratuito (coleta extra)",
      "1 Brisô Experience (ciclo na loja)",
      "Kit de boas-vindas com 1 Brisô Box",
      "Acesso ao Brisô Club",
    ],
  },
  {
    id: "semestral",
    name: "Semestral",
    price: 249.9,
    priceLabel: "R$ 249,90",
    description: "Mais economia.",
    headerColor: "green",
    features: [
      "4 coletas premium (lava, seca, dobra e entrega)",
      "1 coleta extra nos meses com 5 semanas",
      "1 add-on gratuito (coleta extra)",
      "1 Brisô Experience (ciclo na loja)",
      "Kit de boas-vindas com 1 Brisô Box",
      "Acesso ao Brisô Club",
    ],
  },
  {
    id: "fundador",
    name: "Assinante Fundador",
    price: 229.9,
    priceLabel: "R$ 229,90",
    description: "Oferta única — pague menos para sempre.",
    headerColor: "gold",
    featured: true,
    badge: "Somente 50 vagas",
    features: [
      "4 coletas premium (lava, seca, dobra e entrega)",
      "1 coleta extra nos meses com 5 semanas",
      "1 add-on gratuito (coleta extra)",
      "1 Brisô Experience (ciclo na loja)",
      "Kit de boas-vindas com 1 Brisô Box",
      "Acesso VIP ao Brisô Club",
      "Prioridade na lista e condições especiais",
    ],
  },
];

export const clubPartners = [
  "Pilates",
  "Pet Shop",
  "Coworking",
  "Estética Automotiva",
  "Beleza & Bem-Estar",
];
