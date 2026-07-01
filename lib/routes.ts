export interface Route {
  id: string;
  name: string;
  timeWindow: string;
  neighborhoods: string[];
  color: "blue" | "green" | "purple";
}

export const routes: Route[] = [
  {
    id: "rota-1",
    name: "Rota 1",
    timeWindow: "06h às 07h",
    neighborhoods: [
      "Maranguape 1",
      "Maranguape 2",
      "Torres Galvão",
      "Jd Paulista",
      "Aurora",
      "Nobre",
      "Alameda Paulista",
      "Jaguarana",
    ],
    color: "blue",
  },
  {
    id: "rota-2",
    name: "Rota 2",
    timeWindow: "07h30 às 08h30",
    neighborhoods: [
      "Janga",
      "Pau Amarelo",
      "Maria Farinha",
      "Loteamento Conceição",
    ],
    color: "green",
  },
  {
    id: "rota-add",
    name: "Rota Add",
    timeWindow: "09h às 10h",
    neighborhoods: ["Coletas adicionais e emergenciais"],
    color: "purple",
  },
];

export const logisticsNotes = [
  "5 sacos coletados por janela de horário",
  "Até 2 sacos por assinante no mesmo dia",
  "Limite de 50kg no baú da moto elétrica",
];
