import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";

import Footer from "./index";
import { renderWithTheme } from "@/test/render";

describe("Footer", () => {
  it("deve exibir a identidade do projeto", () => {
    renderWithTheme(<Footer />);

    expect(screen.getByText("Lacrei")).toBeInTheDocument();
    expect(screen.getByText("Acolhe")).toBeInTheDocument();
  });

  it("deve possuir links de navegação", () => {
    renderWithTheme(<Footer />);

    expect(screen.getByRole("link", { name: "Início" })).toHaveAttribute(
      "href",
      "/",
    );

    expect(
      screen.getByRole("link", { name: "Buscar atendimento" }),
    ).toHaveAttribute("href", "/buscar");
  });

  it("deve exibir o aviso de projeto demonstrativo", () => {
    renderWithTheme(<Footer />);

    expect(
      screen.getByText(/Projeto demonstrativo de portfólio/),
    ).toBeInTheDocument();
  });
});
