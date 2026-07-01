import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brisô Lava & Seca Premium | Mais Tempo Para Você",
  description:
    "Lavanderia por assinatura em Paulista com coleta e entrega programada, rastreio por QR Code e planos premium. Garanta sua vaga de Assinante Fundador.",
  keywords: [
    "lavanderia",
    "lava e seca",
    "Paulista",
    "assinatura",
    "coleta e entrega",
    "Brisô",
  ],
  openGraph: {
    title: "Brisô Lava & Seca Premium",
    description:
      "Mais tempo para você! Lavanderia por assinatura com coleta, entrega e rastreio por QR Code.",
    type: "website",
    locale: "pt_BR",
    siteName: "Brisô Premium",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brisô Lava & Seca Premium",
    description:
      "Garanta sua vaga de Assinante Fundador. Coleta, entrega e rastreio por QR Code.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${poppins.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
