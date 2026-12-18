import { describe, expect, it } from "vitest";

import "@testing-library/jest-dom/vitest";

describe("Configuração do Vitest", () => {
  it("deve executar os testes corretamente", () => {
    expect(1 + 1).toBe(2);
  });
});
