import styled from "styled-components";

export const SearchContainer = styled.main`
  min-height: 70vh;
  background: ${({ theme }) => theme.colors.surface};
`;

export const SearchHeader = styled.section`
  padding: 64px 24px 48px;
  background: ${({ theme }) => theme.colors.primaryLight};
  text-align: center;

  h1 {
    margin-bottom: 16px;
    color: ${({ theme }) => theme.colors.text};
    font-size: clamp(2rem, 4vw, 2.8rem);
  }

  p {
    max-width: 620px;
    margin: 0 auto;
    font-size: 1.05rem;
    line-height: 1.7;
  }

  @media (max-width: 600px) {
    padding: 48px 20px 36px;
  }
`;

export const SearchContent = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 24px 80px;

  @media (max-width: 600px) {
    padding: 32px 20px 56px;
  }
`;

export const FiltersContainer = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr auto;
  align-items: end;
  gap: 16px;
  padding: 24px;
  margin-bottom: 40px;

  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.shadows.sm};

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
    padding: 20px;
  }
`;

export const FilterField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;

  label {
    color: ${({ theme }) => theme.colors.text};
    font-size: 0.9rem;
    font-weight: 700;
  }

  input,
  select {
    width: 100%;
    min-height: 48px;
    padding: 10px 14px;
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.background};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.borderRadius.md};
    outline-offset: 2px;

    &:focus {
      border-color: ${({ theme }) => theme.colors.primary};
    }
  }
`;

export const ClearButton = styled.button`
  min-height: 48px;
  padding: 10px 18px;
  color: ${({ theme }) => theme.colors.textLight};
  background: ${({ theme }) => theme.colors.primaryLight};
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-weight: 700;
  transition: background 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.secondary};
  }

  @media (max-width: 560px) {
    width: 100%;
  }
`;

export const ResultsHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;

  h2 {
    color: ${({ theme }) => theme.colors.text};
    font-size: 1.4rem;
  }

  span {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.9rem;
  }

  @media (max-width: 480px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

export const ProfessionalsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 650px) {
    grid-template-columns: 1fr;
  }
`;

export const ProfessionalCard = styled.article`
  display: flex;
  flex-direction: column;
  padding: 24px;
  min-height: 280px;

  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.shadows.sm};

  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    border-color 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${({ theme }) => theme.shadows.md};
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Specialty = styled.span`
  display: inline-flex;
  align-items: center;
  width: fit-content;
  margin-bottom: 14px;
  padding: 6px 12px;

  color: ${({ theme }) => theme.colors.textLight};
  background: ${({ theme }) => theme.colors.primaryLight};
  border-radius: ${({ theme }) => theme.borderRadius.full};

  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: 700;
`;

export const ProfessionalInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;

  h3 {
    color: ${({ theme }) => theme.colors.text};
    font-size: ${({ theme }) => theme.fontSizes.lg};
    font-weight: 700;
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: ${({ theme }) => theme.fontSizes.sm};
    line-height: 1.6;
  }
`;

export const EmptyState = styled.div`
  padding: 56px 24px;
  background: ${({ theme }) => theme.colors.background};
  border: 1px dashed ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  text-align: center;

  h3 {
    margin-bottom: 12px;
    color: ${({ theme }) => theme.colors.text};
  }

  p {
    margin-bottom: 20px;
  }
`;

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(24, 17, 30, 0.65);
  backdrop-filter: blur(4px);
`;

export const ModalContent = styled.div`
  width: 100%;
  max-width: 520px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 32px;

  background: ${({ theme }) => theme.colors.background};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.shadows.lg};

  @media (max-width: 480px) {
    padding: 24px 20px;
    max-height: 85dvh;
  }
`;

export const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;

  h2 {
    color: ${({ theme }) => theme.colors.text};
    font-size: 1.4rem;
  }
`;

export const CloseButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 40px;
  height: 40px;

  color: ${({ theme }) => theme.colors.text};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.full};

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.primaryLight};
  }
`;

export const ModalInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  h3 {
    color: ${({ theme }) => theme.colors.primary};
  }

  p {
    line-height: 1.8;
  }
`;

export const DetailButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 46px;
  margin-top: 20px;
  padding: 12px 20px;

  color: ${({ theme }) => theme.colors.textLight};
  background: ${({ theme }) => theme.colors.primary};
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.full};

  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: 700;

  transition:
    background 0.2s ease,
    transform 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.textLight};
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.focus};
    outline-offset: 3px;
  }
`;
