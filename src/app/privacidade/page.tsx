import Link from "next/link";
import { Logo } from "@/components/brand";

export const metadata = { title: "Política de privacidade · wen" };

// TODO: substituir pelo texto revisado pelo jurídico antes de publicar.
export default function Privacidade() {
  return (
    <main className="mx-auto max-w-[720px] px-6 py-24">
      <Link href="/" aria-label="wen, voltar ao início">
        <Logo className="h-9 w-auto" />
      </Link>
      <h1 className="mt-12 font-display text-4xl font-bold">Política de privacidade</h1>
      <p className="mt-6 text-lg text-stone">
        Estamos preparando nossa política de privacidade. Ela vai explicar, em linguagem simples, quais dados
        coletamos pelo formulário de contato e como cuidamos deles.
      </p>
    </main>
  );
}
