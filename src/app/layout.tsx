import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { BarraMovel, Cabecalho } from "@/components/Cabecalho";
import { Consentimento } from "@/components/Consentimento";
import { EscolhaProvider } from "@/components/Escolha";
import { JsonLd } from "@/components/JsonLd";
import { Rodape } from "@/components/Rodape";
import { clinica, unidades } from "@/data/clinica";
import "./globals.css";

const texto = localFont({ src: "../fonts/hanken-grotesk-latin-wght-normal.woff2", variable: "--fonte-texto", weight: "100 900", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(clinica.site),
  title: { default: "Clínica Veterinária em Itu | Dr. Niva, desde 2006", template: "%s | Dr. Niva, Itu" },
  description: "Clínica veterinária em Itu para cães, gatos e pets exóticos, com exames, cirurgia e laboratório próprios desde 2006. Agende pelo WhatsApp.",
  openGraph: { type: "website", locale: "pt_BR", siteName: "Dr. Niva" },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: "#FFFFFF" };

const dias = (d: string[]) => d.map((x) => `https://schema.org/${x}`);

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={texto.variable}>
      <body>
        <a href="#conteudo" className="sr-only z-60 bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Pular para o conteúdo</a>
        <EscolhaProvider>
          <Cabecalho />
          <main id="conteudo" tabIndex={-1} className="outline-none">{children}</main>
          <Rodape />
          <BarraMovel />
          <Consentimento />
        </EscolhaProvider>
        <JsonLd dados={{
          "@context": "https://schema.org", "@type": "VeterinaryCare", "@id": `${clinica.site}/#clinica`,
          name: unidades.cia.nome, legalName: clinica.razaoSocial, url: clinica.site, foundingDate: "2006",
          image: `${clinica.site}/fotos/fachada-cia.jpg`, logo: `${clinica.site}/marca/logo-cia.png`,
          telephone: "+55 11 4013-5453",
          address: { "@type": "PostalAddress", streetAddress: clinica.endereco.rua, addressLocality: "Itu", addressRegion: "SP", postalCode: clinica.endereco.cep, addressCountry: "BR" },
          contactPoint: [
            { "@type": "ContactPoint", contactType: "Agendamento", telephone: "+55 11 95328-8650", availableLanguage: "pt-BR" },
            { "@type": "ContactPoint", contactType: "Agendamento, Dr. Niva & Gatos", telephone: "+55 11 95091-0101", availableLanguage: "pt-BR" },
          ],
          openingHoursSpecification: [
            { "@type": "OpeningHoursSpecification", dayOfWeek: dias(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]), opens: "07:30", closes: "20:00" },
            { "@type": "OpeningHoursSpecification", dayOfWeek: dias(["Saturday"]), opens: "07:30", closes: "17:00" },
            { "@type": "OpeningHoursSpecification", dayOfWeek: dias(["Sunday", "PublicHolidays"]), opens: "07:30", closes: "12:00" },
          ],
          sameAs: [clinica.instagram, clinica.facebook],
        }} />
      </body>
    </html>
  );
}
