import styled from "styled-components";

export const HomeContainer = styled.main`
  width: 100%;
  min-height: 70vh;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.background};
`;

export const Hero = styled.section`
  background: ${({ theme }) => theme.colors.surface};
  padding: 88px 24px;
`;

export const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;

  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  gap: 64px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 40px;
    text-align: center;
  }

  @media (max-width: 480px) {
    gap: 28px;
  }
`;

export const HeroText = styled.div`
  h1 {
    max-width: 650px;
    margin-bottom: 24px;
    color: ${({ theme }) => theme.colors.text};
    font-size: clamp(2.3rem, 5vw, 3.8rem);
    line-height: 1.12;

    span {
      color: ${({ theme }) => theme.colors.primary};
    }

    @media (max-width: 900px) {
      margin: 0 auto 24px;
    }
  }

  p {
    max-width: 540px;
    margin-bottom: 32px;
    font-size: 1.125rem;
    line-height: 1.8;

    @media (max-width: 900px) {
      margin: 0 auto 32px;
    }
  }
`;

export const PrimaryButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 52px;
  padding: 14px 28px;

  color: ${({ theme }) => theme.colors.textLight};
  background: ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.borderRadius.full};

  font-weight: 700;
  transition:
    background 0.2s ease,
    transform 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryDark};
    transform: translateY(-3px);
  }
`;

export const HeroIllustration = styled.div`
  min-height: 350px;
  display: flex;
  align-items: center;
  justify-content: center;

  background: ${({ theme }) => theme.colors.primaryLight};
  border-radius: 40% 60% 55% 45%;
  color: ${({ theme }) => theme.colors.primary};
  font-size: 5rem;

  @media (max-width: 900px) {
    display: none;
  }
`;

export const Section = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 88px 24px;

  @media (max-width: 768px) {
    padding: 64px 20px;
  }
`;

export const SectionHeading = styled.div`
  max-width: 680px;
  margin: 0 auto 48px;
  text-align: center;

  h2 {
    margin-bottom: 16px;
    color: ${({ theme }) => theme.colors.text};
    font-size: clamp(1.8rem, 4vw, 2.5rem);
  }

  p {
    font-size: 1.05rem;
  }
`;

export const BenefitsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

export const BenefitCard = styled.article`
  padding: 32px 24px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadows.md};
  }

  h3 {
    margin: 20px 0 12px;
    color: ${({ theme }) => theme.colors.text};
    font-size: 1.2rem;
  }

  p {
    font-size: 0.95rem;
    line-height: 1.7;
  }
`;

export const FinalCTA = styled.section`
  padding: 80px 24px;
  background: ${({ theme }) => theme.colors.primaryLight};
  text-align: center;
`;

export const SecondaryButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 52px;
  margin-top: 24px;
  padding: 14px 28px;

  color: ${({ theme }) => theme.colors.textLight};
  background: ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  font-weight: 700;

  transition:
    background 0.2s ease,
    transform 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryDark};
    transform: translateY(-3px);
  }
`;
