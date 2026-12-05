import type { IconName } from '@/components/icons/icons'

export interface QuizCoverage {
  name: string
  description: string
}

export interface QuizCover {
  coverage: string
  because: string
}

export interface QuizOption {
  id: string
  label: string
  icon?: IconName
  consequence: string
  covers?: readonly QuizCover[]
  factor?: string
  checklist?: readonly string[]
  quoteValue?: string
}

export interface QuizCondition {
  questionId: string
  optionIds: readonly string[]
}

export interface QuizQuestion {
  id: string
  tag: string
  title: string
  hint: string
  quoteField?: string
  showWhen?: QuizCondition
  options: readonly QuizOption[]
}

export interface QuizLine {
  slug: string
  coverages: Readonly<Record<string, QuizCoverage>>
  questions: readonly QuizQuestion[]
  checklist: readonly string[]
}

const concernTag = 'Maior preocupação'

const thirdPartyCoverage: QuizCoverage = {
  name: 'Danos a terceiros (RCF)',
  description: 'Cobre os danos materiais e corporais que você causar a outras pessoas e veículos.',
}

const vehicleAssistance: QuizCoverage = {
  name: 'Assistência 24h',
  description: 'Guincho e socorro quando o veículo para por pane ou acidente.',
}

const electricalDamage: QuizCoverage = {
  name: 'Danos elétricos',
  description:
    'Cobre aparelhos, máquinas e instalações queimados por curto-circuito, oscilação de energia ou raio.',
}

const regionFactor = 'A região onde o veículo circula costuma influenciar o preço.'

const driverFactor = 'A idade e o tempo de habilitação de quem dirige costumam influenciar o preço.'

const carUseFactor =
  'O tipo de uso costuma influenciar o preço e precisa ser informado com exatidão: uma resposta errada no questionário pode atrapalhar a indenização.'

const bonusFactor =
  'A classe de bônus da apólice atual costuma influenciar o preço; levar o bônus para outra seguradora segue as regras de cada uma.'

const motorcycleUseFactor =
  'O tipo de uso costuma influenciar o preço: quanto mais tempo na rua, maior a exposição a riscos.'

const overnightFactor =
  'O lugar onde a moto passa a noite, com CEP e garagem, costuma influenciar o preço.'

const displacementFactor =
  'Modelo, ano e cilindrada costumam influenciar o preço; motos mais visadas para roubo tendem a ter seguro mais caro.'

const belongingsFactor =
  'O valor declarado dos bens define o limite da indenização e costuma influenciar o preço; declarar menos do que eles valem pode reduzir o que você recebe.'

const reconstructionFactor =
  'O valor segurado parte do custo de reconstrução (área construída vezes o custo do metro quadrado na região), não do valor de venda das unidades, e costuma influenciar o preço.'

const activityFactor =
  'A atividade é um dos principais fatores de preço: quanto maior o risco da operação, maior tende a ser o valor.'

const businessOwnershipFactor =
  'Ser próprio ou alugado muda o que entra no seguro (prédio, conteúdo ou os dois) e costuma influenciar o preço.'

const businessAssetsFactor =
  'O valor em risco (prédio, máquinas, móveis e mercadorias) define o valor segurado e costuma influenciar o preço.'

const capitalFactor =
  'O capital segurado, que é o valor deixado para os beneficiários, costuma influenciar o preço.'

const ageFactor = 'A idade costuma influenciar o preço do seguro de vida.'

const professionFactor =
  'A profissão costuma influenciar o preço, e algumas atividades de risco podem ter restrições na aceitação.'

const bikeValueFactor =
  'O valor da bike define o limite da indenização e costuma influenciar o preço.'

const equipmentAgeFactor =
  'O tempo de uso do aparelho costuma pesar na aceitação: há seguradoras que só aceitam equipamentos com até 4 anos.'

const claimsFactor = 'O histórico de reclamações de clientes costuma influenciar o preço.'

const travelFactor =
  'O destino e a duração da viagem costumam influenciar o preço do seguro viagem.'

export const quizLines: readonly QuizLine[] = [
  {
    slug: 'auto',
    coverages: {
      casco: {
        name: 'Colisão, roubo e furto',
        description:
          'Paga o conserto do carro ou o valor dele em caso de batida, roubo, furto ou perda total.',
      },
      thirdParty: thirdPartyCoverage,
      passengers: {
        name: 'Acidentes com passageiros (APP)',
        description:
          'Indeniza morte ou invalidez de quem está no carro e ajuda com despesas médicas depois de um acidente.',
      },
      rental: {
        name: 'Carro reserva',
        description:
          'Garante um carro substituto por alguns dias enquanto o seu fica na oficina depois de um sinistro coberto.',
      },
      assistance: vehicleAssistance,
    },
    questions: [
      {
        id: 'use',
        tag: 'Uso',
        title: 'Como o carro é usado no dia a dia?',
        hint: 'Escolha o uso principal.',
        quoteField: 'use',
        options: [
          {
            id: 'private',
            label: 'Particular',
            icon: 'auto',
            quoteValue: 'Particular',
            consequence: 'Uso particular: passeios e estrada pedem socorro por perto.',
            covers: [
              { coverage: 'assistance', because: 'você usa o carro no dia a dia e em passeios' },
            ],
            factor: carUseFactor,
          },
          {
            id: 'work',
            label: 'Trabalho',
            icon: 'empresarial',
            quoteValue: 'Trabalho',
            consequence: 'Carro de trabalho parado é dia perdido: carro reserva entra na conta.',
            covers: [{ coverage: 'rental', because: 'você depende do carro para trabalhar' }],
            factor: carUseFactor,
          },
          {
            id: 'app',
            label: 'Aplicativo',
            icon: 'phone',
            quoteValue: 'Aplicativo',
            consequence:
              'Quem roda por aplicativo leva passageiros, e esse uso precisa estar declarado na apólice.',
            covers: [{ coverage: 'passengers', because: 'você leva passageiros por aplicativo' }],
            factor: carUseFactor,
          },
        ],
      },
      {
        id: 'young',
        tag: 'Condutor de 18 a 25 anos',
        title: 'Alguém de 18 a 25 anos dirige o carro?',
        hint: 'Conta também quem dirige só de vez em quando.',
        quoteField: 'young',
        options: [
          {
            id: 'no',
            label: 'Não',
            quoteValue: 'Não',
            consequence: 'Nenhum condutor de 18 a 25 anos para declarar.',
            factor: driverFactor,
          },
          {
            id: 'yes',
            label: 'Sim',
            quoteValue: 'Sim',
            consequence: 'Condutor jovem precisa estar declarado, e danos a terceiros ganham peso.',
            covers: [
              { coverage: 'thirdParty', because: 'alguém de 18 a 25 anos também dirige o carro' },
            ],
            factor: driverFactor,
          },
        ],
      },
      {
        id: 'concern',
        tag: concernTag,
        title: 'O que mais te preocupa com o carro?',
        hint: 'Escolha a principal.',
        options: [
          {
            id: 'theft',
            label: 'Roubo ou furto',
            consequence: 'Roubo e furto entram na cobertura do próprio carro.',
            covers: [{ coverage: 'casco', because: 'você se preocupa com roubo e furto' }],
          },
          {
            id: 'others',
            label: 'Causar dano a outra pessoa',
            consequence: 'Numa batida com culpa, o prejuízo do outro lado fica com a RCF.',
            covers: [
              {
                coverage: 'thirdParty',
                because: 'você se preocupa em causar danos a outras pessoas numa batida',
              },
            ],
          },
          {
            id: 'crash',
            label: 'Estragar o meu carro numa batida',
            consequence: 'O conserto do seu carro depende da cobertura de colisão.',
            covers: [
              { coverage: 'casco', because: 'você se preocupa com o conserto do próprio carro' },
            ],
          },
        ],
      },
      {
        id: 'insured',
        tag: 'Seguro atual',
        title: 'Este carro já tem seguro?',
        hint: 'Se tiver, a apólice atual ajuda na cotação.',
        quoteField: 'insured',
        options: [
          {
            id: 'no',
            label: 'Não',
            quoteValue: 'Não',
            consequence: 'Carro sem seguro: a cobertura do próprio carro é o ponto de partida.',
            covers: [{ coverage: 'casco', because: 'o carro ainda está sem seguro' }],
          },
          {
            id: 'renewal',
            label: 'Sim, quero renovar',
            quoteValue: 'Sim, renovação',
            consequence: 'Renovação: a classe de bônus da apólice atual entra na conversa.',
            factor: bonusFactor,
            checklist: ['Apólice atual, que mostra a sua classe de bônus'],
          },
        ],
      },
    ],
    checklist: [
      'Placa do carro, ou marca, modelo e ano',
      'CEP de onde o carro passa a noite',
      'Idade e tempo de habilitação de quem dirige',
    ],
  },
  {
    slug: 'moto',
    coverages: {
      theft: {
        name: 'Roubo, furto e incêndio',
        description:
          'Paga o valor da moto se ela for roubada ou furtada e não for recuperada, ou se for destruída por incêndio.',
      },
      casco: {
        name: 'Cobertura total (colisão)',
        description:
          'Soma batidas e quedas ao roubo, furto e incêndio, pagando o conserto ou o valor da moto.',
      },
      thirdParty: thirdPartyCoverage,
      assistance: vehicleAssistance,
    },
    questions: [
      {
        id: 'use',
        tag: 'Uso',
        title: 'Como você usa a moto?',
        hint: 'Escolha o uso principal.',
        quoteField: 'use',
        options: [
          {
            id: 'leisure',
            label: 'Lazer',
            icon: 'sun',
            quoteValue: 'Lazer',
            consequence: 'Passeio e estrada pedem guincho por perto.',
            covers: [
              { coverage: 'assistance', because: 'você usa a moto para passear e pegar estrada' },
            ],
            factor: motorcycleUseFactor,
          },
          {
            id: 'work',
            label: 'Trabalho',
            icon: 'empresarial',
            quoteValue: 'Trabalho',
            consequence: 'Moto de trabalho parada atrasa a rotina: a assistência 24h ganha peso.',
            covers: [
              { coverage: 'assistance', because: 'você depende da moto para chegar ao trabalho' },
            ],
            factor: motorcycleUseFactor,
          },
          {
            id: 'delivery',
            label: 'Entregas ou aplicativo',
            icon: 'phone',
            quoteValue: 'Entregas/app',
            consequence: 'Uso para entregas precisa estar declarado na apólice.',
            covers: [
              { coverage: 'assistance', because: 'você roda o dia inteiro fazendo entregas' },
            ],
            factor: motorcycleUseFactor,
          },
        ],
      },
      {
        id: 'overnight',
        tag: 'Pernoite',
        title: 'Onde a moto passa a noite?',
        hint: 'Pense no lugar de costume.',
        options: [
          {
            id: 'garage',
            label: 'Garagem fechada',
            icon: 'residencial',
            consequence: 'Garagem fechada reduz o risco de roubo e furto.',
            factor: overnightFactor,
          },
          {
            id: 'street',
            label: 'Na rua ou em local aberto',
            icon: 'mapPin',
            consequence: 'Dormindo na rua, roubo e furto viram a primeira proteção.',
            covers: [
              {
                coverage: 'theft',
                because: 'a moto passa a noite na rua ou em local aberto',
              },
            ],
            factor: overnightFactor,
          },
        ],
      },
      {
        id: 'concern',
        tag: concernTag,
        title: 'O que mais te preocupa com a moto?',
        hint: 'Escolha a principal.',
        options: [
          {
            id: 'theft',
            label: 'Roubo ou furto',
            consequence: 'Roubo e furto são a base do seguro da moto.',
            covers: [{ coverage: 'theft', because: 'você se preocupa com roubo e furto' }],
          },
          {
            id: 'fall',
            label: 'Cair ou bater',
            consequence: 'Quedas e batidas pedem a cobertura total, com colisão.',
            covers: [{ coverage: 'casco', because: 'você se preocupa com quedas e batidas' }],
          },
          {
            id: 'others',
            label: 'Causar dano a outra pessoa',
            consequence: 'Danos a outras pessoas ficam com a cobertura de terceiros.',
            covers: [
              {
                coverage: 'thirdParty',
                because: 'você se preocupa em causar danos a outras pessoas',
              },
            ],
          },
        ],
      },
      {
        id: 'displacement',
        tag: 'Cilindrada',
        title: 'Qual é a cilindrada da moto?',
        hint: 'Ela aparece no documento da moto.',
        quoteField: 'displacement',
        options: [
          {
            id: 'small',
            label: 'Até 160cc',
            quoteValue: 'Até 160cc',
            consequence: 'Cilindrada até 160cc anotada para a cotação.',
            factor: displacementFactor,
          },
          {
            id: 'medium',
            label: '161 a 500cc',
            quoteValue: '161 a 500cc',
            consequence: 'Cilindrada de 161 a 500cc anotada para a cotação.',
            factor: displacementFactor,
          },
          {
            id: 'large',
            label: 'Acima de 500cc',
            quoteValue: 'Acima de 500cc',
            consequence: 'Cilindrada acima de 500cc anotada para a cotação.',
            factor: displacementFactor,
          },
        ],
      },
    ],
    checklist: [
      'Placa da moto, ou marca, modelo e ano',
      'CEP de onde a moto passa a noite',
      'Idade e tempo de habilitação de quem pilota',
      'Apólice atual, se a moto já tiver seguro',
    ],
  },
  {
    slug: 'caminhao',
    coverages: {
      casco: {
        name: 'Casco (colisão, incêndio e roubo)',
        description:
          'Paga o conserto ou o valor do caminhão em caso de batida, incêndio, roubo ou furto.',
      },
      thirdParty: {
        name: 'Danos a terceiros (RCF-V)',
        description:
          'Cobre os danos materiais e corporais que o caminhão causar a outras pessoas e veículos.',
      },
      cargo: {
        name: 'RCTR-C e RC-DC',
        description:
          'Protegem a carga de terceiros em acidentes (RCTR-C) e em roubo ou desaparecimento (RC-DC); a Lei 11.442/2007 exige essas coberturas de quem transporta carga de terceiros.',
      },
      assistance: {
        name: 'Assistência 24h',
        description:
          'Socorro mecânico e elétrico e guincho na estrada, com limite de quilômetros que varia por plano.',
      },
    },
    questions: [
      {
        id: 'cargo',
        tag: 'Carga',
        title: 'De quem é a carga que o caminhão leva?',
        hint: 'Pense no transporte mais comum.',
        quoteField: 'cargo',
        options: [
          {
            id: 'own',
            label: 'Própria',
            icon: 'empresarial',
            quoteValue: 'Própria',
            consequence: 'Carga própria: o foco fica no caminhão e nos danos a terceiros.',
            covers: [
              {
                coverage: 'thirdParty',
                because:
                  'você leva carga própria, e o caminhão divide a estrada com outros veículos',
              },
            ],
          },
          {
            id: 'third',
            label: 'De terceiros',
            icon: 'caminhao',
            quoteValue: 'De terceiros',
            consequence: 'Carga de terceiros: RCTR-C e RC-DC são obrigatórios por lei.',
            covers: [{ coverage: 'cargo', because: 'você transporta carga de terceiros' }],
            checklist: ['Registro de transportador na ANTT (RNTRC) ativo'],
          },
        ],
      },
      {
        id: 'region',
        tag: 'Região',
        title: 'Por onde o caminhão costuma rodar?',
        hint: 'Escolha a área das viagens mais comuns.',
        quoteField: 'region',
        options: [
          {
            id: 'serra',
            label: 'Serra gaúcha e arredores',
            quoteValue: 'Serra gaúcha e arredores',
            consequence: 'Rodando na região, a assistência resolve panes perto de casa.',
            covers: [{ coverage: 'assistance', because: 'você roda pela serra e arredores' }],
            factor: regionFactor,
          },
          {
            id: 'state',
            label: 'Todo o Rio Grande do Sul',
            quoteValue: 'Rio Grande do Sul',
            consequence: 'Viagens pelo estado pedem guincho com boa quilometragem.',
            covers: [{ coverage: 'assistance', because: 'você roda por todo o Rio Grande do Sul' }],
            factor: regionFactor,
          },
          {
            id: 'country',
            label: 'Outros estados',
            quoteValue: 'Outros estados',
            consequence: 'Viagens longas pedem assistência com limite de quilômetros maior.',
            covers: [{ coverage: 'assistance', because: 'você faz viagens para outros estados' }],
            factor: regionFactor,
          },
        ],
      },
      {
        id: 'concern',
        tag: concernTag,
        title: 'O que mais te preocupa na estrada?',
        hint: 'Escolha a principal.',
        options: [
          {
            id: 'crash',
            label: 'Batida ou tombamento',
            consequence: 'Batida e tombamento entram no casco do caminhão.',
            covers: [{ coverage: 'casco', because: 'você se preocupa com batida e tombamento' }],
          },
          {
            id: 'theft',
            label: 'Roubo do caminhão',
            consequence: 'Roubo e furto também entram no casco do caminhão.',
            covers: [{ coverage: 'casco', because: 'você se preocupa com o roubo do caminhão' }],
          },
          {
            id: 'others',
            label: 'Causar dano a outras pessoas',
            consequence: 'Danos a outras pessoas e veículos ficam com a RCF-V.',
            covers: [
              {
                coverage: 'thirdParty',
                because: 'você se preocupa em causar danos a outras pessoas',
              },
            ],
          },
        ],
      },
    ],
    checklist: [
      'Placa do caminhão, ou marca, modelo e ano',
      'Equipamentos instalados, como baú, munck ou refrigeração',
      'Rotas mais comuns',
    ],
  },
  {
    slug: 'residencial',
    coverages: {
      fire: {
        name: 'Incêndio, raio e explosão',
        description:
          'É a cobertura básica do residencial: protege o imóvel e os bens contra incêndio, queda de raio e explosão.',
      },
      windstorm: {
        name: 'Vendaval e granizo',
        description: 'Cobre danos ao telhado e à estrutura causados por ventos fortes e granizo.',
      },
      liability: {
        name: 'Responsabilidade civil familiar',
        description:
          'Cobre danos involuntários que você, sua família ou seus pets causarem a outras pessoas, inclusive nas áreas comuns do condomínio.',
      },
      theft: {
        name: 'Roubo e furto qualificado de bens',
        description:
          'Indeniza bens levados em roubo ou em furto com arrombamento; furto sem vestígios costuma ficar de fora.',
      },
      electrical: electricalDamage,
    },
    questions: [
      {
        id: 'ownership',
        tag: 'Imóvel',
        title: 'Qual é a sua relação com o imóvel?',
        hint: 'Isso muda o que o seguro precisa cobrir.',
        quoteField: 'ownership',
        options: [
          {
            id: 'own',
            label: 'Moro e o imóvel é meu',
            quoteValue: 'Próprio',
            consequence:
              'Imóvel próprio: a cobertura básica protege a construção e o que há dentro.',
            covers: [{ coverage: 'fire', because: 'o imóvel é seu, da construção aos móveis' }],
          },
          {
            id: 'rent',
            label: 'Moro de aluguel',
            quoteValue: 'Alugado',
            consequence:
              'De aluguel, o residencial protege os seus bens. Seguro fiança é outro produto: garante o aluguel ao proprietário.',
            covers: [
              {
                coverage: 'fire',
                because: 'você mora de aluguel, e os móveis e aparelhos são seus',
              },
            ],
          },
          {
            id: 'vacation',
            label: 'Casa de veraneio',
            quoteValue: 'Veraneio',
            consequence:
              'Casa de veraneio costuma ter um seguro próprio, com regras diferentes das do imóvel onde se mora.',
            covers: [
              {
                coverage: 'fire',
                because: 'é uma casa de veraneio, que passa temporadas fechada',
              },
            ],
            checklist: ['Períodos do ano em que a casa fica fechada'],
          },
        ],
      },
      {
        id: 'property',
        tag: 'Tipo de imóvel',
        title: 'É casa ou apartamento?',
        hint: 'O tipo de construção muda os riscos.',
        quoteField: 'property',
        options: [
          {
            id: 'house',
            label: 'Casa',
            icon: 'residencial',
            quoteValue: 'Casa',
            consequence: 'Casa tem telhado exposto: vendaval e granizo entram no diagnóstico.',
            covers: [
              {
                coverage: 'windstorm',
                because: 'você mora em casa, com telhado exposto a vento e granizo',
              },
            ],
          },
          {
            id: 'apartment',
            label: 'Apartamento',
            icon: 'condominio',
            quoteValue: 'Apartamento',
            consequence: 'Em apartamento, um imprevisto na sua unidade pode atingir os vizinhos.',
            covers: [
              {
                coverage: 'liability',
                because: 'você mora em apartamento, perto de vizinhos e áreas comuns',
              },
            ],
          },
        ],
      },
      {
        id: 'belongings',
        tag: 'Valor dos bens',
        title: 'Quanto valem, mais ou menos, os bens dentro do imóvel?',
        hint: 'Some móveis, eletrodomésticos e eletrônicos.',
        quoteField: 'belongings',
        options: [
          {
            id: 'low',
            label: 'Até R$ 50 mil',
            quoteValue: 'Até R$ 50 mil',
            consequence: 'Bens de até R$ 50 mil: esse valor vira o limite da indenização.',
            factor: belongingsFactor,
          },
          {
            id: 'medium',
            label: 'R$ 50 a 150 mil',
            quoteValue: 'R$ 50 a 150 mil',
            consequence: 'Bens de R$ 50 a 150 mil: esse valor vira o limite da indenização.',
            factor: belongingsFactor,
          },
          {
            id: 'high',
            label: 'Acima de R$ 150 mil',
            quoteValue: 'Acima de R$ 150 mil',
            consequence: 'Bens acima de R$ 150 mil: vale listar os itens de maior valor.',
            factor: belongingsFactor,
          },
        ],
      },
      {
        id: 'concern',
        tag: concernTag,
        title: 'O que mais te preocupa em casa?',
        hint: 'Escolha a principal.',
        options: [
          {
            id: 'theft',
            label: 'Roubo ou arrombamento',
            consequence: 'Roubo entra no diagnóstico, com atenção à regra do furto qualificado.',
            covers: [{ coverage: 'theft', because: 'você se preocupa com roubo e arrombamento' }],
          },
          {
            id: 'storm',
            label: 'Temporal com vento e granizo',
            consequence: 'Vendaval e granizo entram no diagnóstico.',
            covers: [{ coverage: 'windstorm', because: 'você se preocupa com temporais' }],
          },
          {
            id: 'power',
            label: 'Aparelhos queimados',
            consequence: 'Danos elétricos entram no diagnóstico.',
            covers: [
              {
                coverage: 'electrical',
                because:
                  'você se preocupa com aparelhos queimados por raio ou oscilação de energia',
              },
            ],
          },
        ],
      },
    ],
    checklist: [
      'CEP e endereço do imóvel',
      'Valor aproximado dos bens, separado em móveis, eletrodomésticos e eletrônicos',
      'Apólice atual, se o imóvel já tiver seguro',
    ],
  },
  {
    slug: 'condominio',
    coverages: {
      building: {
        name: 'Seguro da edificação (incêndio e destruição)',
        description:
          'Obrigatório pelo Código Civil (art. 1.346): protege toda a edificação contra incêndio ou destruição, total ou parcial, e contratá-lo é dever do síndico (art. 1.348).',
      },
      electrical: electricalDamage,
      windstorm: {
        name: 'Vendaval, granizo e impacto de veículos',
        description:
          'Cobre danos de ventos fortes, granizo e batidas de veículos na estrutura; em condomínios de casas, há seguradoras que estendem a cobertura às casas.',
      },
      condoLiability: {
        name: 'Responsabilidade civil do condomínio',
        description:
          'Cobre danos involuntários causados a moradores, visitantes e outras pessoas nas áreas comuns.',
      },
      syndicLiability: {
        name: 'Responsabilidade civil do síndico',
        description:
          'Protege o síndico de prejuízos que um erro na gestão cause ao condomínio ou a terceiros.',
      },
    },
    questions: [
      {
        id: 'type',
        tag: 'Ocupação',
        title: 'Que tipo de condomínio é?',
        hint: 'Pense no uso das unidades.',
        quoteField: 'type',
        options: [
          {
            id: 'residential',
            label: 'Residencial',
            icon: 'residencial',
            quoteValue: 'Residencial',
            consequence: 'Condomínio residencial: o seguro da edificação é obrigatório.',
            covers: [
              {
                coverage: 'building',
                because: 'o condomínio é residencial, e a lei exige o seguro da edificação',
              },
            ],
          },
          {
            id: 'commercial',
            label: 'Comercial',
            icon: 'empresarial',
            quoteValue: 'Comercial',
            consequence: 'Condomínio comercial: o seguro da edificação é obrigatório.',
            covers: [
              {
                coverage: 'building',
                because: 'o condomínio é comercial, e a lei exige o seguro da edificação',
              },
            ],
          },
          {
            id: 'mixed',
            label: 'Misto',
            icon: 'condominio',
            quoteValue: 'Misto',
            consequence: 'Condomínio misto: o seguro da edificação é obrigatório.',
            covers: [
              {
                coverage: 'building',
                because: 'o condomínio é misto, e a lei exige o seguro da edificação',
              },
            ],
          },
        ],
      },
      {
        id: 'structure',
        tag: 'Construção',
        title: 'Como é o condomínio?',
        hint: 'Escolha o formato principal.',
        options: [
          {
            id: 'building',
            label: 'Prédio',
            icon: 'condominio',
            consequence:
              'Prédio tem bombas, portões e iluminação nas áreas comuns: danos elétricos pesam.',
            covers: [
              {
                coverage: 'electrical',
                because: 'é um prédio, com equipamentos elétricos nas áreas comuns',
              },
            ],
            factor: reconstructionFactor,
          },
          {
            id: 'houses',
            label: 'Condomínio de casas',
            icon: 'residencial',
            consequence: 'Casas têm telhados expostos: vendaval e granizo entram no diagnóstico.',
            covers: [
              {
                coverage: 'windstorm',
                because: 'é um condomínio de casas, com telhados expostos',
              },
            ],
            factor: reconstructionFactor,
          },
        ],
      },
      {
        id: 'concern',
        tag: concernTag,
        title: 'O que mais preocupa o condomínio?',
        hint: 'Escolha a principal.',
        options: [
          {
            id: 'people',
            label: 'Acidentes com moradores ou visitantes',
            consequence: 'Acidentes nas áreas comuns ficam com a RC do condomínio.',
            covers: [
              {
                coverage: 'condoLiability',
                because: 'você se preocupa com acidentes nas áreas comuns',
              },
            ],
          },
          {
            id: 'management',
            label: 'Erros de gestão do síndico',
            consequence: 'Erros de gestão ficam com a RC do síndico.',
            covers: [
              {
                coverage: 'syndicLiability',
                because: 'você se preocupa com a responsabilidade do síndico',
              },
            ],
          },
          {
            id: 'storm',
            label: 'Temporais',
            consequence: 'Vendaval e granizo entram no diagnóstico.',
            covers: [{ coverage: 'windstorm', because: 'você se preocupa com temporais' }],
          },
          {
            id: 'power',
            label: 'Equipamentos queimados',
            consequence: 'Danos elétricos entram no diagnóstico.',
            covers: [
              {
                coverage: 'electrical',
                because: 'você se preocupa com equipamentos queimados',
              },
            ],
          },
        ],
      },
    ],
    checklist: [
      'Nome e endereço do condomínio',
      'Número de unidades e de blocos',
      'Área construída total',
      'Lista dos bens de uso comum, como móveis e equipamentos',
      'Apólice atual, para comparar na renovação',
    ],
  },
  {
    slug: 'empresarial',
    coverages: {
      fire: {
        name: 'Incêndio, raio e explosão',
        description:
          'É a cobertura básica do seguro empresarial: protege o prédio, as máquinas, os móveis e o estoque.',
      },
      theft: {
        name: 'Roubo de bens e mercadorias',
        description:
          'Indeniza mercadorias, máquinas e equipamentos levados em roubo ou furto qualificado dentro da empresa.',
      },
      electrical: electricalDamage,
      liability: {
        name: 'Responsabilidade civil operações',
        description:
          'Cobre danos materiais ou corporais que clientes e outras pessoas sofrerem dentro da empresa ou por causa da atividade.',
      },
      lostProfits: {
        name: 'Lucros cessantes',
        description:
          'Paga o lucro e as despesas fixas, como salários e impostos, enquanto a empresa fica parada depois de um sinistro coberto.',
      },
    },
    questions: [
      {
        id: 'activity',
        tag: 'Atividade',
        title: 'Qual é o tipo do negócio?',
        hint: 'Escolha o mais próximo.',
        quoteField: 'activity',
        options: [
          {
            id: 'shop',
            label: 'Comércio ou loja',
            quoteValue: 'Comércio ou loja',
            consequence: 'Loja tem mercadoria à vista: roubo entra no diagnóstico.',
            covers: [{ coverage: 'theft', because: 'você tem mercadorias à venda no local' }],
            factor: activityFactor,
          },
          {
            id: 'office',
            label: 'Escritório ou serviços',
            quoteValue: 'Escritório ou serviços',
            consequence: 'Escritório depende de computadores: danos elétricos pesam.',
            covers: [
              {
                coverage: 'electrical',
                because: 'você trabalha com computadores e equipamentos',
              },
            ],
            factor: activityFactor,
          },
          {
            id: 'hospitality',
            label: 'Pousada, hotel ou restaurante',
            quoteValue: 'Pousada, hotel ou restaurante',
            consequence:
              'Quem recebe hóspedes e clientes responde por eles, e cada dia fechado é faturamento perdido.',
            covers: [
              { coverage: 'liability', because: 'você recebe hóspedes e clientes todos os dias' },
              {
                coverage: 'lostProfits',
                because: 'o faturamento depende de estar de portas abertas',
              },
            ],
            factor: activityFactor,
          },
          {
            id: 'industry',
            label: 'Indústria ou oficina',
            quoteValue: 'Indústria ou oficina',
            consequence: 'Máquinas ligadas à rede pedem danos elétricos.',
            covers: [
              {
                coverage: 'electrical',
                because: 'você depende de máquinas ligadas à rede elétrica',
              },
            ],
            factor: activityFactor,
          },
        ],
      },
      {
        id: 'ownership',
        tag: 'Imóvel',
        title: 'O imóvel da empresa é próprio ou alugado?',
        hint: 'Isso define se o prédio entra no seguro.',
        quoteField: 'ownership',
        options: [
          {
            id: 'own',
            label: 'Próprio',
            quoteValue: 'Próprio',
            consequence: 'Imóvel próprio: o prédio e o conteúdo podem entrar no seguro.',
            covers: [
              {
                coverage: 'fire',
                because: 'o imóvel é da empresa, e a cobertura pode incluir o prédio',
              },
            ],
            factor: businessOwnershipFactor,
          },
          {
            id: 'rent',
            label: 'Alugado',
            quoteValue: 'Alugado',
            consequence: 'Imóvel alugado: o foco fica no conteúdo da empresa.',
            covers: [
              {
                coverage: 'fire',
                because: 'mesmo com o imóvel alugado, o conteúdo é da empresa',
              },
            ],
            factor: businessOwnershipFactor,
          },
        ],
      },
      {
        id: 'assets',
        tag: 'Valor em risco',
        title: 'Quanto valem, mais ou menos, o estoque e os equipamentos?',
        hint: 'Some mercadorias, máquinas, móveis e computadores.',
        quoteField: 'assets',
        options: [
          {
            id: 'low',
            label: 'Até R$ 100 mil',
            quoteValue: 'Até R$ 100 mil',
            consequence: 'Valor em risco de até R$ 100 mil anotado.',
            factor: businessAssetsFactor,
          },
          {
            id: 'medium',
            label: 'R$ 100 a 500 mil',
            quoteValue: 'R$ 100 a 500 mil',
            consequence: 'Valor em risco de R$ 100 a 500 mil anotado.',
            factor: businessAssetsFactor,
          },
          {
            id: 'high',
            label: 'Acima de R$ 500 mil',
            quoteValue: 'Acima de R$ 500 mil',
            consequence: 'Valor em risco acima de R$ 500 mil anotado.',
            factor: businessAssetsFactor,
          },
        ],
      },
    ],
    checklist: [
      'CNPJ e ramo de atividade',
      'Endereço e CEP da empresa',
      'Área construída e tipo de imóvel',
      'Valor estimado de máquinas, móveis e mercadorias',
    ],
  },
  {
    slug: 'vida',
    coverages: {
      death: {
        name: 'Morte natural ou acidental',
        description: 'É a cobertura básica: paga o capital escolhido aos beneficiários.',
      },
      disability: {
        name: 'Invalidez permanente por acidente',
        description:
          'Paga um valor proporcional ao grau da invalidez, conforme a tabela da apólice.',
      },
      illness: {
        name: 'Doenças graves',
        description:
          'Antecipa um valor no diagnóstico de doenças listadas, como câncer, AVC e infarto; a lista muda de seguradora para seguradora.',
      },
      funeral: {
        name: 'Assistência funeral',
        description: 'A seguradora organiza o funeral com a rede dela ou reembolsa a família.',
      },
    },
    questions: [
      {
        id: 'purpose',
        tag: 'Finalidade',
        title: 'Para que você quer o seguro?',
        hint: 'Escolha o motivo principal.',
        quoteField: 'purpose',
        options: [
          {
            id: 'family',
            label: 'Proteger a família',
            icon: 'vida',
            quoteValue: 'Proteger a família',
            consequence: 'Proteger a família: o capital vai para quem fica.',
            covers: [
              { coverage: 'death', because: 'você quer proteger a família' },
              {
                coverage: 'funeral',
                because: 'você quer tirar esse peso da família num momento difícil',
              },
            ],
          },
          {
            id: 'debt',
            label: 'Garantir um financiamento ou dívida',
            icon: 'shield',
            quoteValue: 'Garantir financiamento/dívidas',
            consequence: 'Dívida garantida: o capital precisa cobrir o saldo.',
            covers: [
              { coverage: 'death', because: 'você quer que a dívida possa ser quitada' },
              {
                coverage: 'disability',
                because: 'uma invalidez pode tirar a renda que paga as parcelas',
              },
            ],
          },
          {
            id: 'business',
            label: 'Seguro para a empresa',
            icon: 'empresarial',
            quoteValue: 'Seguro para empresa',
            consequence: 'Seguro para a empresa: a equipe entra no diagnóstico.',
            covers: [
              { coverage: 'death', because: 'você quer proteger a equipe e o negócio' },
              {
                coverage: 'disability',
                because: 'um acidente pode afastar alguém da equipe de vez',
              },
            ],
          },
        ],
      },
      {
        id: 'dependents',
        tag: 'Dependentes',
        title: 'Alguém depende da sua renda?',
        hint: 'Filhos, cônjuge, pais ou qualquer pessoa que conte com você.',
        options: [
          {
            id: 'yes',
            label: 'Sim',
            consequence: 'Quem depende da sua renda ajuda a definir o tamanho do capital.',
            covers: [{ coverage: 'death', because: 'alguém depende da sua renda' }],
            factor: capitalFactor,
          },
          {
            id: 'no',
            label: 'Não',
            consequence: 'Sem dependentes, o foco passa a ser proteger você.',
            covers: [
              {
                coverage: 'disability',
                because: 'ninguém depende da sua renda, então o foco é proteger você',
              },
            ],
          },
        ],
      },
      {
        id: 'age',
        tag: 'Idade',
        title: 'Qual é a sua faixa de idade?',
        hint: 'A idade de quem vai ser segurado.',
        quoteField: 'age',
        options: [
          {
            id: 'young',
            label: '18 a 30',
            quoteValue: '18 a 30',
            consequence: 'Faixa de 18 a 30 anos anotada.',
            factor: ageFactor,
          },
          {
            id: 'adult',
            label: '31 a 45',
            quoteValue: '31 a 45',
            consequence: 'Faixa de 31 a 45 anos anotada.',
            factor: ageFactor,
          },
          {
            id: 'mature',
            label: '46 a 60',
            quoteValue: '46 a 60',
            consequence: 'Faixa de 46 a 60 anos: doenças graves entram no diagnóstico.',
            covers: [{ coverage: 'illness', because: 'você está na faixa de 46 a 60 anos' }],
            factor: ageFactor,
          },
          {
            id: 'senior',
            label: 'Acima de 60',
            quoteValue: 'Acima de 60',
            consequence: 'Acima de 60 anos: doenças graves entram no diagnóstico.',
            covers: [{ coverage: 'illness', because: 'você tem mais de 60 anos' }],
            factor: ageFactor,
          },
        ],
      },
      {
        id: 'risk',
        tag: 'Risco na profissão',
        title: 'Seu trabalho envolve risco físico?',
        hint: 'Por exemplo, altura, estrada, máquinas ou segurança.',
        options: [
          {
            id: 'no',
            label: 'Não',
            consequence: 'Trabalho sem risco físico anotado.',
            factor: professionFactor,
          },
          {
            id: 'yes',
            label: 'Sim',
            consequence: 'Trabalho com risco físico: invalidez por acidente ganha peso.',
            covers: [{ coverage: 'disability', because: 'o seu trabalho envolve risco físico' }],
            factor: professionFactor,
          },
        ],
      },
    ],
    checklist: [
      'Data de nascimento',
      'Profissão e atividade principal',
      'Valor que você gostaria de deixar (capital segurado)',
      'Quem serão os beneficiários',
    ],
  },
  {
    slug: 'diversos',
    coverages: {
      bikeTheft: {
        name: 'Roubo e furto da bike',
        description:
          'Paga o valor da bike em caso de roubo ou de furto com arrombamento, em casa ou na rua.',
      },
      bikeDamage: {
        name: 'Danos à bike',
        description:
          'Cobre estragos por queda, incêndio, tentativa de roubo e durante o transporte em veículo.',
      },
      bikeLiability: {
        name: 'Responsabilidade civil do ciclista',
        description: 'Cobre danos que você causar a outras pessoas enquanto pedala.',
      },
      equipmentTheft: {
        name: 'Roubo e furto qualificado de equipamentos',
        description:
          'Indeniza o aparelho levado em roubo ou furto com arrombamento; furto simples e extravio costumam ficar de fora.',
      },
      accidentalBreak: {
        name: 'Quebra acidental',
        description: 'Cobre o conserto ou a troca do aparelho danificado por queda ou impacto.',
      },
      equipmentElectrical: {
        name: 'Danos elétricos',
        description: 'Cobre o aparelho queimado por oscilação de energia ou curto-circuito.',
      },
      professional: {
        name: 'Responsabilidade civil profissional',
        description:
          'Cobre indenizações a clientes ou terceiros por erros ou omissões no exercício da profissão.',
      },
      defense: {
        name: 'Custos de defesa',
        description:
          'Paga advogados e custas para você se defender de uma reclamação de cliente, conforme a apólice.',
      },
      travelMedical: {
        name: 'Despesas médicas e hospitalares',
        description: 'Cobre atendimento médico e hospitalar de urgência durante a viagem.',
      },
      repatriation: {
        name: 'Traslado e repatriação',
        description: 'Cobre o retorno ao Brasil por motivo médico ou em caso de morte na viagem.',
      },
      cartaVerde: {
        name: 'Carta Verde',
        description:
          'Seguro de responsabilidade civil para danos a terceiros ao dirigir na Argentina, no Uruguai e no Paraguai.',
      },
    },
    questions: [
      {
        id: 'which',
        tag: 'O que proteger',
        title: 'O que você quer proteger?',
        hint: 'Um item por vez; dá para analisar outro no fim.',
        quoteField: 'which',
        options: [
          {
            id: 'bike',
            label: 'Bike',
            icon: 'diversos',
            quoteValue: 'Bike',
            consequence: 'Bike: roubo e furto são a base, e o jeito de pedalar define o resto.',
            covers: [{ coverage: 'bikeTheft', because: 'você quer proteger a sua bike' }],
            checklist: ['Nota fiscal, marca e modelo da bike'],
          },
          {
            id: 'equipment',
            label: 'Equipamentos e eletrônicos',
            icon: 'phone',
            quoteValue: 'Equipamentos e eletrônicos',
            consequence: 'Equipamentos: roubo é a base, e a rotina do aparelho define o resto.',
            covers: [
              {
                coverage: 'equipmentTheft',
                because: 'você quer proteger equipamentos e eletrônicos',
              },
            ],
            checklist: ['Nota fiscal, marca e modelo do equipamento'],
          },
          {
            id: 'professional',
            label: 'Minha atividade profissional',
            icon: 'empresarial',
            quoteValue: 'Responsabilidade civil profissional',
            consequence:
              'Atividade profissional: a RC profissional responde por erros no trabalho.',
            covers: [
              {
                coverage: 'professional',
                because: 'você quer se proteger de erros no exercício da profissão',
              },
            ],
            checklist: ['Registro profissional e área de atuação'],
          },
          {
            id: 'travel',
            label: 'Uma viagem ao exterior',
            icon: 'mapPin',
            quoteValue: 'Viagem / Carta Verde',
            consequence: 'Viagem ao exterior: despesas médicas são a base do seguro viagem.',
            covers: [{ coverage: 'travelMedical', because: 'você vai viajar para fora do país' }],
            checklist: ['Destino, datas e quem vai viajar'],
          },
        ],
      },
      {
        id: 'riding',
        tag: 'Onde pedala',
        title: 'Onde você mais pedala?',
        hint: 'Escolha o uso mais comum.',
        showWhen: { questionId: 'which', optionIds: ['bike'] },
        options: [
          {
            id: 'city',
            label: 'Na cidade',
            icon: 'mapPin',
            consequence: 'Na cidade, entre carros e pedestres, a RC do ciclista ganha peso.',
            covers: [
              {
                coverage: 'bikeLiability',
                because: 'você pedala na cidade, entre carros e pedestres',
              },
            ],
          },
          {
            id: 'trail',
            label: 'Em trilhas e estradas',
            icon: 'sun',
            consequence: 'Em trilhas e estradas, uma queda pode estragar a bike.',
            covers: [{ coverage: 'bikeDamage', because: 'você pedala em trilhas e estradas' }],
          },
          {
            id: 'carried',
            label: 'Levo a bike no carro para pedalar',
            icon: 'auto',
            consequence: 'No transporte de carro, danos à bike entram no diagnóstico.',
            covers: [{ coverage: 'bikeDamage', because: 'você transporta a bike de carro' }],
          },
        ],
      },
      {
        id: 'bikeValue',
        tag: 'Valor da bike',
        title: 'Quanto vale a bike, mais ou menos?',
        hint: 'Conte os acessórios fixos, como pedal e ciclocomputador.',
        showWhen: { questionId: 'which', optionIds: ['bike'] },
        options: [
          {
            id: 'low',
            label: 'Até R$ 5 mil',
            consequence: 'Bike de até R$ 5 mil anotada.',
            factor: bikeValueFactor,
          },
          {
            id: 'medium',
            label: 'R$ 5 a 15 mil',
            consequence: 'Bike de R$ 5 a 15 mil anotada.',
            factor: bikeValueFactor,
          },
          {
            id: 'high',
            label: 'Acima de R$ 15 mil',
            consequence: 'Bike acima de R$ 15 mil anotada.',
            factor: bikeValueFactor,
          },
        ],
      },
      {
        id: 'routine',
        tag: 'Rotina do aparelho',
        title: 'Onde o equipamento passa mais tempo?',
        hint: 'Pense na semana comum.',
        showWhen: { questionId: 'which', optionIds: ['equipment'] },
        options: [
          {
            id: 'outside',
            label: 'Comigo, na rua e em viagens',
            icon: 'mapPin',
            consequence: 'Fora de casa, quedas e impactos pedem quebra acidental.',
            covers: [
              {
                coverage: 'accidentalBreak',
                because: 'você leva o equipamento para a rua e para viagens',
              },
            ],
          },
          {
            id: 'inside',
            label: 'Em casa ou no escritório',
            icon: 'residencial',
            consequence: 'Ligado na tomada quase sempre, danos elétricos pesam.',
            covers: [
              {
                coverage: 'equipmentElectrical',
                because: 'o equipamento fica quase sempre ligado na tomada',
              },
            ],
          },
        ],
      },
      {
        id: 'equipmentAge',
        tag: 'Tempo de uso',
        title: 'Há quanto tempo você tem o equipamento?',
        hint: 'Conte a partir da data da nota fiscal.',
        showWhen: { questionId: 'which', optionIds: ['equipment'] },
        options: [
          {
            id: 'recent',
            label: 'Até 4 anos',
            consequence: 'Equipamento com até 4 anos de uso anotado.',
            factor: equipmentAgeFactor,
          },
          {
            id: 'old',
            label: 'Mais de 4 anos',
            consequence: 'Equipamento com mais de 4 anos: a aceitação precisa ser conferida.',
            factor: equipmentAgeFactor,
          },
        ],
      },
      {
        id: 'area',
        tag: 'Área de atuação',
        title: 'Qual é a sua área de atuação?',
        hint: 'Escolha a mais próxima.',
        showWhen: { questionId: 'which', optionIds: ['professional'] },
        options: [
          {
            id: 'health',
            label: 'Saúde',
            consequence: 'Área da saúde anotada.',
            covers: [{ coverage: 'defense', because: 'você atua na área da saúde' }],
          },
          {
            id: 'law',
            label: 'Direito ou contabilidade',
            consequence: 'Direito ou contabilidade anotados.',
            covers: [{ coverage: 'defense', because: 'você atua com direito ou contabilidade' }],
          },
          {
            id: 'engineering',
            label: 'Engenharia ou arquitetura',
            consequence: 'Engenharia ou arquitetura anotadas.',
            covers: [{ coverage: 'defense', because: 'você atua com engenharia ou arquitetura' }],
          },
          {
            id: 'consulting',
            label: 'Tecnologia ou consultoria',
            consequence: 'Tecnologia ou consultoria anotadas.',
            covers: [{ coverage: 'defense', because: 'você atua com tecnologia ou consultoria' }],
          },
        ],
      },
      {
        id: 'claims',
        tag: 'Reclamações',
        title: 'Algum cliente já fez uma reclamação formal contra você?',
        hint: 'Notificação, processo ou queixa em conselho de classe.',
        showWhen: { questionId: 'which', optionIds: ['professional'] },
        options: [
          {
            id: 'never',
            label: 'Nunca',
            consequence: 'Sem histórico de reclamações anotado.',
            factor: claimsFactor,
          },
          {
            id: 'happened',
            label: 'Já aconteceu',
            consequence: 'Reclamação anterior: vale contar o que houve na cotação.',
            factor: claimsFactor,
          },
        ],
      },
      {
        id: 'travelMode',
        tag: 'Como vai',
        title: 'Como você vai viajar?',
        hint: 'Escolha o meio principal.',
        showWhen: { questionId: 'which', optionIds: ['travel'] },
        options: [
          {
            id: 'car',
            label: 'De carro pela Argentina, Uruguai ou Paraguai',
            icon: 'auto',
            consequence:
              'De carro pelo Mercosul: vale conversar sobre a Carta Verde antes de viajar.',
            covers: [
              {
                coverage: 'cartaVerde',
                because: 'você vai dirigir pela Argentina, pelo Uruguai ou pelo Paraguai',
              },
            ],
            checklist: ['Documento do carro (CRLV) e dados de quem vai dirigir'],
          },
          {
            id: 'other',
            label: 'De avião ou outro transporte',
            icon: 'mapPin',
            consequence:
              'Vale conferir as exigências de entrada do país de destino antes de embarcar.',
            covers: [
              {
                coverage: 'repatriation',
                because: 'você vai estar longe de casa, em outro país',
              },
            ],
          },
        ],
      },
      {
        id: 'travelLength',
        tag: 'Duração',
        title: 'Quantos dias de viagem?',
        hint: 'Da ida até a volta.',
        showWhen: { questionId: 'which', optionIds: ['travel'] },
        options: [
          {
            id: 'short',
            label: 'Até 15 dias',
            consequence: 'Viagem de até 15 dias anotada.',
            factor: travelFactor,
          },
          {
            id: 'long',
            label: 'Mais de 15 dias',
            consequence: 'Viagem de mais de 15 dias anotada.',
            factor: travelFactor,
          },
        ],
      },
    ],
    checklist: [],
  },
]
