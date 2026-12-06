interface ExtraFieldBase {
  id: string
  label: string
  wide?: boolean
}

export interface TextExtraField extends ExtraFieldBase {
  kind: 'text'
  placeholder?: string
  maxLength?: number
  minLetters?: number
}

export interface NumberExtraField extends ExtraFieldBase {
  kind: 'number'
  maxLength: number
  min?: number
  max?: number
  placeholder?: string
}

export interface CepExtraField extends ExtraFieldBase {
  kind: 'cep'
}

interface OptionsExtraField extends ExtraFieldBase {
  options: readonly string[]
  optionLabels?: readonly string[]
}

export interface SelectExtraField extends OptionsExtraField {
  kind: 'select'
}

export interface ChoiceExtraField extends OptionsExtraField {
  kind: 'choice'
}

export type QuoteExtraField =
  TextExtraField | NumberExtraField | CepExtraField | SelectExtraField | ChoiceExtraField

export type QuoteExtraFieldMap = Readonly<Record<string, readonly QuoteExtraField[]>>

const vehicleModel: TextExtraField = {
  id: 'model',
  label: 'Marca e modelo',
  kind: 'text',
  minLetters: 1,
  placeholder: 'Ex.: Onix 1.0',
}

const vehicleYear: NumberExtraField = {
  id: 'year',
  label: 'Ano',
  kind: 'number',
  maxLength: 4,
  min: 1950,
  max: new Date().getFullYear() + 1,
  placeholder: 'Ex.: 2021',
}

const propertyCep: CepExtraField = { id: 'cep', label: 'CEP do imóvel', kind: 'cep' }

const businessActivity: TextExtraField = {
  id: 'activity',
  label: 'Ramo de atividade',
  kind: 'text',
  placeholder: 'Ex.: loja de roupas',
}

export const quoteExtraFields: QuoteExtraFieldMap = {
  auto: [
    vehicleModel,
    vehicleYear,
    { id: 'cep', label: 'CEP onde o carro dorme', kind: 'cep' },
    { id: 'young', label: 'Condutor de 18 a 25 anos?', kind: 'choice', options: ['Não', 'Sim'] },
    {
      id: 'use',
      label: 'Uso',
      kind: 'choice',
      wide: true,
      options: ['Particular', 'Trabalho', 'Aplicativo'],
    },
    {
      id: 'insured',
      label: 'Já tem seguro?',
      kind: 'choice',
      wide: true,
      options: ['Não', 'Sim, renovação'],
    },
  ],
  moto: [
    { ...vehicleModel, placeholder: 'Ex.: CG 160' },
    vehicleYear,
    {
      id: 'displacement',
      label: 'Cilindrada',
      kind: 'select',
      options: ['Até 160cc', '161 a 500cc', 'Acima de 500cc'],
    },
    { id: 'cep', label: 'CEP onde a moto dorme', kind: 'cep' },
    {
      id: 'use',
      label: 'Uso',
      kind: 'choice',
      wide: true,
      options: ['Lazer', 'Trabalho', 'Entregas/app'],
    },
  ],
  caminhao: [
    { ...vehicleModel, placeholder: 'Ex.: Volvo FH 540' },
    vehicleYear,
    {
      id: 'cargo',
      label: 'Tipo de carga',
      kind: 'choice',
      options: ['Própria', 'De terceiros'],
    },
    {
      id: 'region',
      label: 'Região onde roda',
      kind: 'text',
      placeholder: 'Ex.: Serra gaúcha',
    },
  ],
  residencial: [
    { id: 'property', label: 'Tipo de imóvel', kind: 'choice', options: ['Casa', 'Apartamento'] },
    propertyCep,
    {
      id: 'ownership',
      label: 'O imóvel é',
      kind: 'choice',
      wide: true,
      options: ['Próprio', 'Alugado', 'Veraneio'],
    },
    {
      id: 'belongings',
      label: 'Valor aproximado dos bens',
      kind: 'select',
      wide: true,
      options: ['Até R$ 50 mil', 'R$ 50 a 150 mil', 'Acima de R$ 150 mil'],
    },
  ],
  condominio: [
    { id: 'name', label: 'Nome do condomínio', kind: 'text', wide: true },
    {
      id: 'type',
      label: 'Tipo de condomínio',
      kind: 'choice',
      wide: true,
      options: ['Residencial', 'Comercial', 'Misto'],
    },
    { id: 'units', label: 'Número de unidades', kind: 'number', maxLength: 4, min: 1 },
    { id: 'blocks', label: 'Número de blocos', kind: 'number', maxLength: 3, min: 1 },
  ],
  empresarial: [
    businessActivity,
    { ...propertyCep, label: 'CEP da empresa' },
    {
      id: 'ownership',
      label: 'O imóvel é',
      kind: 'choice',
      wide: true,
      options: ['Próprio', 'Alugado'],
    },
    {
      id: 'assets',
      label: 'Valor de estoque e equipamentos',
      kind: 'select',
      wide: true,
      options: ['Até R$ 100 mil', 'R$ 100 a 500 mil', 'Acima de R$ 500 mil'],
    },
  ],
  vida: [
    {
      id: 'age',
      label: 'Faixa de idade',
      kind: 'select',
      options: ['18 a 30', '31 a 45', '46 a 60', 'Acima de 60'],
    },
    { id: 'profession', label: 'Profissão', kind: 'text' },
    {
      id: 'purpose',
      label: 'Finalidade',
      kind: 'select',
      wide: true,
      options: ['Proteger a família', 'Garantir financiamento/dívidas', 'Seguro para empresa'],
    },
  ],
  diversos: [
    {
      id: 'which',
      label: 'Qual seguro?',
      kind: 'select',
      wide: true,
      options: [
        'Bike',
        'Equipamentos e eletrônicos',
        'Responsabilidade civil profissional',
        'Viagem / Carta Verde',
        'Outro',
      ],
    },
    {
      id: 'note',
      label: 'Conte um pouco',
      kind: 'text',
      wide: true,
      maxLength: 160,
      placeholder: 'Ex.: bike de R$ 8 mil / viagem à Argentina em julho',
    },
  ],
}
