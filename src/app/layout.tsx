import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wencorporate.com"),
  title: "wen · Conectamos o cotidiano à oportunidade financeira",
  description:
    "A wen reúne comida, transporte e pagamentos num só ecossistema digital, feito para o Haiti e para a diáspora.",
  openGraph: {
    title: "wen · WEN Corporate Technologies",
    description:
      "Comida, transporte e pagamentos num só ecossistema digital, feito para o Haiti e para a diáspora.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${montserrat.variable}`}>
      <body className="min-h-full bg-white text-graphite">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
