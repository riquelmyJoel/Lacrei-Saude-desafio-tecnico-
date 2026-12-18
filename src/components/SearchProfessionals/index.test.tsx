import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import userEvent from "@testing-library/user-event";

import SearchProfessionals from "./index";
import { renderWithTheme } from "@/test/render";

describe("SearchProfessionals", () => {
  it("deve exibir os seis profissionais inicialmente", () => {
    renderWithTheme(<SearchProfessionals />);

    expect(screen.getByText("6 resultados")).toBeInTheDocument();
  });

  it("deve pesquisar profissionais por especialidade", async () => {
    const user = userEvent.setup();

    renderWithTheme(<SearchProfessionals />);

    const searchInput = screen.getByLabelText("Nome ou especialidade");

    await user.type(searchInput, "Psicologia");

    expect(screen.getByText("2 resultados")).toBeInTheDocument();
  });

  it("deve filtrar profissionais por modalidade", async () => {
    const user = userEvent.setup();

    renderWithTheme(<SearchProfessionals />);

    const modalitySelect = screen.getByLabelText("Modalidade");

    await user.selectOptions(modalitySelect, "Online");

    expect(screen.getByText("3 resultados")).toBeInTheDocument();
  });

  it("deve combinar os filtros de especialidade e modalidade", async () => {
    const user = userEvent.setup();

    renderWithTheme(<SearchProfessionals />);

    await user.selectOptions(
      screen.getByLabelText("Especialidade"),
      "Nutrição",
    );

    await user.selectOptions(screen.getByLabelText("Modalidade"), "Online");

    expect(screen.getByText("1 resultados")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Beatriz Lima" }),
    ).toBeInTheDocument();
  });

  it("deve limpar todos os filtros", async () => {
    const user = userEvent.setup();

    renderWithTheme(<SearchProfessionals />);

    await user.type(
      screen.getByLabelText("Nome ou especialidade"),
      "Psicologia",
    );

    await user.click(screen.getByRole("button", { name: "Limpar filtros" }));

    expect(screen.getByText("6 resultados")).toBeInTheDocument();
  });

  it("deve exibir mensagem quando não houver resultados", async () => {
    const user = userEvent.setup();

    renderWithTheme(<SearchProfessionals />);

    await user.type(
      screen.getByLabelText("Nome ou especialidade"),
      "Cardiologia",
    );

    expect(
      screen.getByText("Nenhum profissional encontrado"),
    ).toBeInTheDocument();
  });
});
