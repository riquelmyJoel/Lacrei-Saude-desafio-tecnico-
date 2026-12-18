
export type Professional = {
  id: number
  name: string
  specialty: string
  modality: 'Online' | 'Presencial'
  location: string
  description: string
}

export const professionals: Professional[] = [
  {
    id: 1,
    name: 'Ana Oliveira',
    specialty: 'Psicologia',
    modality: 'Online',
    location: 'Atendimento em todo o Brasil',
    description:
      'Atendimento psicológico com foco no acolhimento e na escuta individual.',
  },
  {
    id: 2,
    name: 'Mariana Santos',
    specialty: 'Nutrição',
    modality: 'Presencial',
    location: 'Salvador, BA',
    description:
      'Acompanhamento nutricional individualizado e humanizado.',
  },
  {
    id: 3,
    name: 'Rafael Almeida',
    specialty: 'Clínica Geral',
    modality: 'Online',
    location: 'Atendimento em todo o Brasil',
    description:
      'Atendimento clínico com foco na prevenção e promoção da saúde.',
  },
  {
    id: 4,
    name: 'Camila Ferreira',
    specialty: 'Fisioterapia',
    modality: 'Presencial',
    location: 'Feira de Santana, BA',
    description:
      'Atendimento fisioterapêutico com foco na qualidade de vida.',
  },
  {
    id: 5,
    name: 'Lucas Costa',
    specialty: 'Psicologia',
    modality: 'Presencial',
    location: 'Salvador, BA',
    description:
      'Acompanhamento psicológico individual e acolhedor.',
  },
  {
    id: 6,
    name: 'Beatriz Lima',
    specialty: 'Nutrição',
    modality: 'Online',
    location: 'Atendimento em todo o Brasil',
    description:
      'Orientação nutricional respeitando a individualidade de cada pessoa.',
  },
]
