"use client";

import imageHome from "@/app/images/Captura de tela 2026-12-18 164713.png";
import Link from "next/link";
import {
  HeartHandshake,
  ShieldCheck,
  Accessibility,
  Users,
} from "lucide-react";

import {
  HomeContainer,
  Hero,
  HeroContent,
  HeroText,
  HeroIllustration,
  PrimaryButton,
  Section,
  SectionHeading,
  BenefitsGrid,
  BenefitCard,
  FinalCTA,
  SecondaryButton,
} from "./styles";

const benefits = [
  {
    title: "Acolhimento",
    description:
      "Um ambiente que valoriza a escuta, o cuidado e o atendimento humanizado.",
    icon: HeartHandshake,
  },
  {
    title: "Respeito",
    description:
      "Profissionais comprometidos com o respeito à individualidade de cada pessoa.",
    icon: ShieldCheck,
  },
  {
    title: "Acessibilidade",
    description:
      "Uma experiência pensada para facilitar o acesso aos serviços de saúde.",
    icon: Accessibility,
  },
  {
    title: "Diversidade",
    description:
      "Um espaço que reconhece e respeita a diversidade em todas as suas formas.",
    icon: Users,
  },
];

export default function Home() {
  return (
    <HomeContainer id="main-content">
      <Hero>
        <HeroContent>
          <HeroText>
            <h1>Cuidado e acolhimento para todas as pessoas.</h1>

            <p>
              Encontre profissionais de saúde preparados para oferecer um
              atendimento inclusivo, respeitoso e humanizado.
            </p>

            <Link href="/buscar" passHref legacyBehavior>
              <PrimaryButton>Encontrar atendimento</PrimaryButton>
            </Link>
          </HeroText>

          <HeroIllustration aria-hidden="true">
            <img src={imageHome.src} alt="Ilustração do hero" />
          </HeroIllustration>
        </HeroContent>
      </Hero>

      <Section>
        <SectionHeading>
          <h2>Saúde com respeito e inclusão</h2>
          <p>
            Acreditamos que todas as pessoas merecem acesso a um atendimento de
            saúde seguro, digno e acolhedor.
          </p>
        </SectionHeading>

        <BenefitsGrid>
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <BenefitCard key={benefit.title}>
                <Icon size={32} aria-hidden="true" />

                <h3>{benefit.title}</h3>

                <p>{benefit.description}</p>
              </BenefitCard>
            );
          })}
        </BenefitsGrid>
      </Section>

      <FinalCTA>
        <h2>Seu cuidado merece respeito.</h2>

        <p>Encontre profissionais preparados para acolher você.</p>

        <Link href="/buscar" passHref legacyBehavior>
          <SecondaryButton>Buscar profissionais</SecondaryButton>
        </Link>
      </FinalCTA>
    </HomeContainer>
  );
}
