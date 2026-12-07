import Link from "next/link";
import { CoreIcon } from "@/components/brand";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-sand px-6 text-center">
      <div>
        <CoreIcon product="wen" className="mx-auto size-16" />
        <h1 className="mt-8 font-display text-4xl font-bold">Esta página se perdeu no caminho.</h1>
        <p className="mt-4 text-lg text-stone">O endereço pode ter mudado. Vamos voltar ao início?</p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-forest px-7 py-3.5 text-[15px] font-semibold text-white hover:bg-[#0a2c21]"
        >
          Voltar ao início
        </Link>
      </div>
    </main>
  );
}
