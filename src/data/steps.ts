export interface StepField {
  label: string
  value: string
}

export interface Step {
  number: string
  title: string
  description: string
  stamp: string
  fields: readonly StepField[]
}

export const steps: readonly Step[] = [
  {
    number: '01',
    title: 'Escolha o seguro',
    description:
      'Auto, casa, vida, empresa e muito mais. Selecione a proteção que faz sentido para você.',
    stamp: 'Escolhido',
    fields: [{ label: 'Ramo', value: 'Auto' }],
  },
  {
    number: '02',
    title: 'Conte um pouco sobre você',
    description: 'Preencha um formulário rápido, sem compromisso. Se preferir, chame no WhatsApp.',
    stamp: 'Preenchido',
    fields: [
      { label: 'Nome', value: 'Seu nome' },
      { label: 'WhatsApp', value: '(54) 9 ····-····' },
    ],
  },
  {
    number: '03',
    title: 'Receba seu estudo',
    description:
      'Comparamos as seguradoras e enviamos uma proposta personalizada, explicada sem letras miúdas.',
    stamp: 'Aprovado',
    fields: [
      { label: 'Proposta', value: 'Personalizada' },
      { label: 'Letras miúdas', value: 'Nenhuma' },
    ],
  },
]
