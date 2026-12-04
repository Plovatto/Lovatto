export interface Step {
  number: string
  badge: string
  title: string
  description: string
}

export const steps: readonly Step[] = [
  {
    number: '01',
    badge: 'Passo 1',
    title: 'Escolha o seguro',
    description:
      'Auto, casa, vida, empresa e muito mais. Selecione a proteção que faz sentido para você.',
  },
  {
    number: '02',
    badge: 'Passo 2',
    title: 'Conte um pouco sobre você',
    description: 'Preencha um formulário rápido, sem compromisso. Se preferir, chame no WhatsApp.',
  },
  {
    number: '03',
    badge: 'Pronto!',
    title: 'Receba seu estudo',
    description:
      'Comparamos as seguradoras e enviamos uma proposta personalizada, explicada sem letras miúdas.',
  },
]
