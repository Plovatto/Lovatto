import type { IconName } from '@/components/icons/icons'

export interface Insurance {
  slug: string
  name: string
  icon: IconName
  description: string
  benefit: string
}

export const insurances: readonly Insurance[] = [
  {
    slug: 'auto',
    name: 'Auto',
    icon: 'auto',
    description: 'Cobertura sob medida para o seu carro e para quem dirige.',
    benefit: 'Melhor custo-benefício',
  },
  {
    slug: 'moto',
    name: 'Moto',
    icon: 'moto',
    description: 'Sua moto protegida contra roubo, colisão e imprevistos.',
    benefit: 'Proteção contra roubo',
  },
  {
    slug: 'caminhao',
    name: 'Caminhão',
    icon: 'caminhao',
    description: 'Segurança para a sua frota e para quem vive na estrada.',
    benefit: 'Frota sempre coberta',
  },
  {
    slug: 'residencial',
    name: 'Residencial',
    icon: 'residencial',
    description: 'Sua casa e tudo o que há dentro dela em boas mãos.',
    benefit: 'Assistência à casa',
  },
  {
    slug: 'condominio',
    name: 'Condomínio',
    icon: 'condominio',
    description: 'Coberturas para áreas comuns, síndicos e moradores.',
    benefit: 'Áreas comuns protegidas',
  },
  {
    slug: 'empresarial',
    name: 'Empresarial',
    icon: 'empresarial',
    description: 'Proteja seu negócio, seu patrimônio e sua equipe.',
    benefit: 'Negócio em segurança',
  },
  {
    slug: 'vida',
    name: 'Vida',
    icon: 'vida',
    description: 'Tranquilidade para você e para quem você ama.',
    benefit: 'Proteção da família',
  },
  {
    slug: 'diversos',
    name: 'Diversos',
    icon: 'diversos',
    description: 'Viagem, equipamentos, responsabilidade civil e mais.',
    benefit: 'Cobertura para o inesperado',
  },
]
