import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";

import Home from "./index";
import { renderWithTheme } from "@/test/render";

describe("Home", () => {
  it("deve exibir o título principal", () => {
    renderWithTheme(<Home />);

    expect(
      screen.getByRole("heading", {
        name: "Cuidado e acolhimento para todas as pessoas.",
      }),
    ).toBeInTheDocument();
  });

  it("deve exibir os benefícios da plataforma", () => {
    renderWithTheme(<Home />);

    expect(screen.getByText("Acolhimento")).toBeInTheDocument();
    expect(screen.getByText("Respeito")).toBeInTheDocument();
    expect(screen.getByText("Acessibilidade")).toBeInTheDocument();
    expect(screen.getByText("Diversidade")).toBeInTheDocument();
  });

  it("deve possuir links para a página de busca", () => {
    renderWithTheme(<Home />);

    const links = screen.getAllByRole("link", {
      name: /encontrar atendimento|buscar profissionais/i,
    });

    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute("href", "/buscar");
    expect(links[1]).toHaveAttribute("href", "/buscar");
  });
});
