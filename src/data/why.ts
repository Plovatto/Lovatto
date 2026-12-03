import type { IconName } from '@/components/icons/icons'

export interface Feature {
  icon: IconName
  title: string
  description: string
  highlight?: boolean
}

export interface ComparisonBar {
  id: string
  label: string
  score: number
}

export const features: readonly Feature[] = [
  {
    icon: 'scale',
    title: 'Comparamos por você',
    description:
      'Analisamos as opções das principais seguradoras e indicamos o melhor custo-benefício.',
    highlight: true,
  },
  {
    icon: 'shieldCheck',
    title: 'Do seu lado no sinistro',
    description: 'Quando algo acontece, é a gente que corre atrás. Você não resolve nada sozinho.',
  },
  {
    icon: 'users',
    title: 'Atendimento humano',
    description: 'Gente de verdade, que conhece Canela e responde pelo WhatsApp.',
  },
  {
    icon: 'renewal',
    title: 'Renovação sem sustos',
    description: 'Acompanhamos o vencimento e revisamos as condições antes de renovar.',
  },
]

export const comparisonBars: readonly ComparisonBar[] = [
  { id: 'a', label: 'A', score: 62 },
  { id: 'b', label: 'B', score: 94 },
  { id: 'c', label: 'C', score: 48 },
  { id: 'd', label: 'D', score: 78 },
]
