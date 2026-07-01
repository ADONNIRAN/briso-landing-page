import { Droplets } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#planos", label: "Planos" },
  { href: "#cobertura", label: "Cobertura" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-briso-navy/90 backdrop-blur-md">
      <div className="container-briso flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="#" className="flex items-center gap-2" aria-label="Brisô - Página inicial">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-briso-blue to-briso-green">
            <Droplets className="h-5 w-5 text-white" aria-hidden="true" />
          </div>
          <div className="hidden sm:block">
            <span className="font-display text-lg font-bold text-white">Brisô</span>
            <span className="ml-1 text-xs font-medium text-briso-green">PREMIUM</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-briso-muted transition-colors hover:text-briso-green"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#pre-assinatura" className="btn-primary text-sm">
          Seja Fundador
        </a>
      </div>
    </header>
  );
}
