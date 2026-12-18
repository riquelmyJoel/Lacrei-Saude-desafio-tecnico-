"use client";

import imageLogo from "@/app/images/Captura de tela 2026-12-18 163944.png";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import {
  HeaderContainer,
  HeaderContent,
  Logo,
  Navigation,
  NavLink,
  ActionLink,
  MenuButton,
  SpanLogo,
} from "./styles";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <HeaderContainer>
      <HeaderContent>
        <Link href="/" passHref legacyBehavior>
          <Logo onClick={closeMenu}>
            <SpanLogo>
              <img src={imageLogo.src} alt="Logo" />
            </SpanLogo>
            Lacrei <span>Saúde</span>
          </Logo>
        </Link>

        <MenuButton
          type="button"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isOpen}
          aria-controls="main-navigation"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </MenuButton>

        <Navigation
          id="main-navigation"
          aria-label="Navegação principal"
          $isOpen={isOpen}
        >
          <Link href="/" passHref legacyBehavior>
            <NavLink onClick={closeMenu}>Início</NavLink>
          </Link>

          <Link href="/buscar" passHref legacyBehavior>
            <NavLink onClick={closeMenu}>Buscar atendimento</NavLink>
          </Link>

          <Link href="/buscar" passHref legacyBehavior>
            <ActionLink onClick={closeMenu}>Encontrar atendimento</ActionLink>
          </Link>
        </Navigation>
      </HeaderContent>
    </HeaderContainer>
  );
}
