"use client";

import Link from "next/link";

import {
  FooterContainer,
  FooterContent,
  FooterBrand,
  FooterLinks,
  Copyright,
} from "./styles";

export default function Footer() {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterBrand>
          <h2>Lacrei Acolhe</h2>
          <p>
            Um espaço demonstrativo dedicado à busca de profissionais de saúde
            com atendimento acolhedor, respeitoso e inclusivo.
          </p>
        </FooterBrand>

        <FooterLinks aria-label="Links do rodapé">
          <Link href="/">Início</Link>
          <Link href="/buscar">Buscar atendimento</Link>
        </FooterLinks>
      </FooterContent>

      <Copyright>
        <p>
          © {new Date().getFullYear()} Lacrei Acolhe. Projeto demonstrativo de
          portfólio.
        </p>
      </Copyright>
    </FooterContainer>
  );
}
