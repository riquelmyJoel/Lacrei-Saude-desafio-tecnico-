import styled from "styled-components";

export const FooterContainer = styled.footer`
  width: 100%;
  padding: 48px 24px 24px;
  background: ${({ theme }) => theme.colors.surfaceHover};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

export const FooterContent = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;

  display: flex;
  flex-direction: column;
  gap: 32px;

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
  }
`;

export const FooterBrand = styled.div`
  max-width: 360px;

  h2 {
    color: ${({ theme }) => theme.colors.primary};
    font-size: ${({ theme }) => theme.fontSizes.xl};
    margin-bottom: 12px;
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: ${({ theme }) => theme.fontSizes.sm};
    line-height: 1.7;
  }
`;

export const FooterLinks = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 16px;

  a {
    width: fit-content;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: ${({ theme }) => theme.fontSizes.sm};
    font-weight: 600;
    transition:
      color 0.2s ease,
      transform 0.2s ease;

    &:hover {
      color: ${({ theme }) => theme.colors.primary};
      transform: translateX(4px);
    }

    &:focus-visible {
      outline: 3px solid ${({ theme }) => theme.colors.focus};
      outline-offset: 4px;
      border-radius: 4px;
    }
  }
`;

export const Copyright = styled.div`
  max-width: 1200px;
  margin: 36px auto 0;
  padding-top: 20px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};

  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  text-align: center;
`;
