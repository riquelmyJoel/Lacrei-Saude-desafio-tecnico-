import styled from "styled-components";

export const HeaderContainer = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
  background: ${({ theme }) => theme.colors.background};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: ${({ theme }) => theme.shadows.sm};
`;

export const HeaderContent = styled.div`
  position: relative;
  max-width: 1200px;
  min-height: 76px;
  margin: 0 auto;
  padding: 0 24px;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;

  @media (max-width: 768px) {
    min-height: 68px;
    padding: 0 20px;
  }
`;

export const Logo = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: ${({ theme }) => theme.colors.primary};
  font-size: 1.4rem;
  font-weight: 800;
  letter-spacing: -0.8px;
  white-space: nowrap;

  span {
    color: ${({ theme }) => theme.colors.text};
  }
`;

export const Navigation = styled.nav<{ $isOpen: boolean }>`
  display: flex;
  align-items: center;
  gap: 32px;

  @media (max-width: 768px) {
    display: ${({ $isOpen }) => ($isOpen ? "flex" : "none")};
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    padding: 24px;
    background: ${({ theme }) => theme.colors.background};
    box-shadow: ${({ theme }) => theme.shadows.md};
    border-top: 1px solid ${({ theme }) => theme.colors.border};

    flex-direction: column;
    align-items: stretch;
    gap: 20px;
  }
`;

export const NavLink = styled.a`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 600;
  font-size: 0.95rem;
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const ActionLink = styled.a`
  display: inline-flex;
  justify-content: center;
  align-items: center;
  min-height: 44px;
  padding: 10px 22px;

  color: ${({ theme }) => theme.colors.textLight};
  background: ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.borderRadius.full};

  font-weight: 700;
  transition:
    background 0.2s ease,
    transform 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryDark};
    transform: translateY(-2px);
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const MenuButton = styled.button`
  display: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;

  color: ${({ theme }) => theme.colors.textLight};
  background: ${({ theme }) => theme.colors.primaryLight};
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.md};

  @media (max-width: 768px) {
    display: flex;
  }
`;

export const SpanLogo = styled.span`
  img {
    width: 40px;
    height: 40px;
    object-fit: contain;
  }
`;
