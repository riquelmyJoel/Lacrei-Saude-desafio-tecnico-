import type { Metadata } from "next";
import StyledComponentsRegistry from "@/lib/StyledComponentsRegistry";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Lacrei Acolhe | Saúde inclusiva",
  description:
    "Encontre profissionais de saúde preparados para oferecer um atendimento acolhedor e inclusivo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <StyledComponentsRegistry>
          <Header />
          <a href="#main-content" className="skip-link">
            Pular para o conteúdo principal
          </a>
          {children}
          <Footer />
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
