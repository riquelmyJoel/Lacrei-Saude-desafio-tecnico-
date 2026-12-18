"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { professionals } from "@/data/professionals";

import {
  SearchContainer,
  SearchHeader,
  SearchContent,
  FiltersContainer,
  FilterField,
  ClearButton,
  ResultsHeader,
  ProfessionalsGrid,
  ProfessionalCard,
  Specialty,
  ProfessionalInfo,
  EmptyState,
  DetailButton,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  CloseButton,
  ModalInfo,
} from "./styles";

export default function SearchProfessionals() {
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [modality, setModality] = useState("");

  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const [selectedProfessional, setSelectedProfessional] = useState<
    (typeof professionals)[number] | null
  >(null);

  useEffect(() => {
    if (!selectedProfessional) return;

    const previousElement = document.activeElement as HTMLElement;

    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedProfessional(null);
        return;
      }

      if (event.key === "Tab") {
        const focusableElements =
          modalRef.current?.querySelectorAll<HTMLElement>(
            'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
          );

        if (!focusableElements?.length) {
          event.preventDefault();
          return;
        }

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousElement?.focus();
    };
  }, [selectedProfessional]);

  const filteredProfessionals = useMemo(() => {
    return professionals.filter((professional) => {
      const matchesSearch =
        professional.name.toLowerCase().includes(search.toLowerCase()) ||
        professional.specialty.toLowerCase().includes(search.toLowerCase());

      const matchesSpecialty =
        !specialty || professional.specialty === specialty;

      const matchesModality = !modality || professional.modality === modality;

      return matchesSearch && matchesSpecialty && matchesModality;
    });
  }, [search, specialty, modality]);

  function clearFilters() {
    setSearch("");
    setSpecialty("");
    setModality("");
  }

  return (
    <SearchContainer id="main-content">
      <SearchHeader>
        <h1>Encontre seu profissional</h1>

        <p>
          Busque profissionais de saúde preparados para oferecer um atendimento
          respeitoso, inclusivo e acolhedor.
        </p>
      </SearchHeader>

      <SearchContent>
        {selectedProfessional && (
          <ModalOverlay>
            <ModalContent
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="professional-name"
              tabIndex={-1}
            >
              <ModalHeader>
                <h2 id="professional-name">{selectedProfessional.name}</h2>

                <CloseButton
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Fechar detalhes"
                  onClick={() => setSelectedProfessional(null)}
                >
                  ×
                </CloseButton>
              </ModalHeader>

              <ModalInfo>
                <div>
                  <h3>Especialidade</h3>
                  <p>{selectedProfessional.specialty}</p>
                </div>

                <div>
                  <h3>Modalidade</h3>
                  <p>{selectedProfessional.modality}</p>
                </div>

                <div>
                  <h3>Localização</h3>
                  <p>{selectedProfessional.location}</p>
                </div>

                <div>
                  <h3>Sobre o atendimento</h3>
                  <p>{selectedProfessional.description}</p>
                </div>
              </ModalInfo>
            </ModalContent>
          </ModalOverlay>
        )}

        <FiltersContainer>
          <FilterField>
            <label htmlFor="search">Nome ou especialidade</label>

            <input
              id="search"
              type="search"
              placeholder="Ex.: Psicologia"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </FilterField>

          <FilterField>
            <label htmlFor="specialty">Especialidade</label>

            <select
              id="specialty"
              value={specialty}
              onChange={(event) => setSpecialty(event.target.value)}
            >
              <option value="">Todas</option>
              <option value="Psicologia">Psicologia</option>
              <option value="Nutrição">Nutrição</option>
              <option value="Clínica Geral">Clínica Geral</option>
              <option value="Fisioterapia">Fisioterapia</option>
            </select>
          </FilterField>

          <FilterField>
            <label htmlFor="modality">Modalidade</label>

            <select
              id="modality"
              value={modality}
              onChange={(event) => setModality(event.target.value)}
            >
              <option value="">Todas</option>
              <option value="Online">Online</option>
              <option value="Presencial">Presencial</option>
            </select>
          </FilterField>

          <ClearButton type="button" onClick={clearFilters}>
            Limpar filtros
          </ClearButton>
        </FiltersContainer>

        <ResultsHeader>
          <h2>Profissionais disponíveis</h2>
          <span aria-live="polite">
            {filteredProfessionals.length} resultados
          </span>
        </ResultsHeader>

        {filteredProfessionals.length > 0 ? (
          <ProfessionalsGrid>
            {filteredProfessionals.map((professional) => (
              <ProfessionalCard key={professional.id}>
                <Specialty>{professional.specialty}</Specialty>

                <h3>{professional.name}</h3>

                <ProfessionalInfo>
                  <span>
                    {professional.modality === "Online"
                      ? "Atendimento online"
                      : "Atendimento presencial"}
                  </span>

                  <span>• {professional.location}</span>
                </ProfessionalInfo>

                <p>{professional.description}</p>
                <DetailButton
                  type="button"
                  onClick={() => setSelectedProfessional(professional)}
                >
                  Ver detalhes
                </DetailButton>
              </ProfessionalCard>
            ))}
          </ProfessionalsGrid>
        ) : (
          <EmptyState>
            <h3>Nenhum profissional encontrado</h3>

            <p>Tente alterar os filtros ou realizar uma nova pesquisa.</p>
          </EmptyState>
        )}
      </SearchContent>
    </SearchContainer>
  );
}
