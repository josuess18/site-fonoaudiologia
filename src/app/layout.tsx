import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dra. Fonoaudióloga | Cuidado especializado em comunicação humana",
    template: "%s | Dra. Fonoaudióloga",
  },
  description:
    "Atendimento fonoaudiológico humanizado para crianças, adolescentes e adultos. Avaliação, terapia e acompanhamento personalizado.",
  keywords: [
    "fonoaudiologia",
    "fonoaudióloga",
    "terapia da fala",
    "audiologia",
    "motricidade orofacial",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen font-sans">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
