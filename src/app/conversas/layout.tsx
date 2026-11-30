import { AuthGate } from "@/components/layout/AuthGate";

/** Área da conta: sem sessão, mostra o convite para entrar ou criar conta. */
export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return <AuthGate>{children}</AuthGate>;
}
