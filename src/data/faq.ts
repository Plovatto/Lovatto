import { contact } from '@/data/contact'

export interface FaqItem {
  question: string
  answer: string
}

export const faqItems: readonly FaqItem[] = [
  {
    question: 'Quanto custa um seguro de carro?',
    answer:
      'Não existe um valor fixo: o preço depende do seu perfil. A seguradora avalia o veículo (marca, modelo e ano), a idade e o tempo de habilitação de quem dirige, o uso do carro, a região onde ele circula e fica estacionado, além do seu bônus. Por isso a gente cota com os seus dados e compara as seguradoras.',
  },
  {
    question: 'Posso trazer minha classe de bônus para a Lovatto?',
    answer:
      'Pode. O bônus é pessoal: fica com você, não com a seguradora, e é validado pelo código de identificação (C.I.) que vem impresso na sua apólice atual. Os prazos mudam de seguradora para seguradora, então vale nos procurar perto do vencimento, com a apólice anterior em mãos. Lembrando que sinistros reduzem a classe.',
  },
  {
    question: 'Como funciona a franquia?',
    answer:
      'A franquia é a parte do prejuízo que fica por sua conta quando você aciona o seguro, e costuma valer nos danos parciais, como uma batida. Em perda total, só se a apólice previr. Franquia menor deixa o seguro mais caro e franquia maior deixa mais barato; a gente ajuda a escolher o equilíbrio.',
  },
  {
    question: 'Vocês fazem seguro para casa de veraneio?',
    answer:
      'Fazemos. Existem apólices residenciais para casas de veraneio e de finais de semana, pensadas para imóveis que ficam desocupados boa parte do tempo. As coberturas e condições variam entre as seguradoras, então a gente compara antes de indicar. Conte como a casa é usada, por exemplo se é alugada por temporada.',
  },
  {
    question: 'Qual a diferença entre seguro residencial e seguro fiança?',
    answer:
      'O residencial protege o imóvel e o que há dentro dele, conforme as coberturas contratadas. O seguro fiança locatícia garante ao proprietário o pagamento do aluguel e de outras obrigações do inquilino, e pode ser usado no lugar do fiador (Lei do Inquilinato, art. 37). Um não substitui o outro.',
  },
  {
    question: 'Preciso de Carta Verde para viajar de carro ao Uruguai ou à Argentina?',
    answer:
      'A Carta Verde é o seguro exigido de veículos que entram nos países do Mercosul, como Argentina, Uruguai e Paraguai, e cobre danos a terceiros, não o seu carro. Vale falar com a gente antes de viajar para contratar com tranquilidade e conferir as exigências do seu roteiro.',
  },
]

export function faqMessage(question: string): string {
  return `Olá, ${contact.brokerFirstName}! Vim pelo site. ${question}`
}
