import Link from "next/link";
import { logoMark } from "../brand/artwork";

/** Símbolo oficial do manual de marca: o gato que abraça o mundo. */
export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox={logoMark.viewBox} className={className} aria-hidden fill="currentColor">
      <path transform={logoMark.transform} d={logoMark.d} fillRule="evenodd" />
    </svg>
  );
}

/** Assinatura horizontal: símbolo + logotipo em duas linhas (Plus Jakarta Sans). */
export function Logo({ label, href = "/" }: { label: string; href?: string }) {
  return (
    <Link href={href} className="group flex items-center gap-2.5 rounded-lg text-primary" aria-label={label}>
      {/* O manual proíbe girar ou distorcer o símbolo, então ele não anima. */}
      <LogoMark className="h-10 w-10" />
      <span className="font-display text-[15px] font-bold leading-[1.05] tracking-[-0.01em]">
        <span className="block">Conectados</span>
        <span className="block">pelo Mundo</span>
      </span>
    </Link>
  );
}
