import { roundedReviewCount } from '@/lib/reviews'

export interface Review {
  id: string
  author: string
  text: string
}

const reviewCount = 133

export const googleProfile = {
  rating: 5,
  ratingDisplay: '5,0',
  reviewCount,
  countLabel: `+${roundedReviewCount(reviewCount)} avaliações`,
  url: 'https://www.google.com/maps/place/Lovatto+Corretora+de+Seguros/@-29.3601964,-50.806347,17z',
}

export const reviews: readonly Review[] = [
  {
    id: 'martina-a',
    author: 'Martina A.',
    text: 'O atendimento é incrível. A Simone sempre atenciosa e gentil. Minha corretora há anos, nunca tive problema. Nem preciso me preocupar com nada, ela sempre resolve tudo. Toda a equipe sempre muito bem atenciosa.',
  },
  {
    id: 'maicon-c',
    author: 'Maicon C.',
    text: 'Atendeu bem minhas expectativas, tiraram todas as dúvidas possíveis. Foi muito prático e fácil para fazer o seguro em meu veículo, até o momento está tudo certo.',
  },
  {
    id: 'alvaro-b',
    author: 'Alvaro B.',
    text: 'Equipe Maravilhosa. Super ágeis e extremamente competente!',
  },
  {
    id: 'denise-e',
    author: 'Denise E.',
    text: 'Excelentes profissionais. Atendimento ótimo, clareza nas informações, recomendo.',
  },
  {
    id: 'ricardo',
    author: 'Ricardo',
    text: 'Atendimento maravilhoso Joice é super gentil atenciosa e extremamente bem humorada! Uma fonte de energias boas!',
  },
  {
    id: 'ivandir-r',
    author: 'Ivandir R.',
    text: 'Atendimento muito especial sou cliente a muitos anos',
  },
  {
    id: 'seloi-m',
    author: 'Seloi M.',
    text: 'Atendimento muito bom atenciosos e sempre prestativos. Super recomendo',
  },
  {
    id: 'willian-t',
    author: 'Willian T.',
    text: 'Excelente atendimento! Fui muito bem atendido durante todo o processo. A Joice é uma excelente profissional, muito atenciosa, prestativa e eficiente. Sempre demonstrou disposição para ajudar e esclarecer todas as dúvidas. Fiquei muito satisfeito com o atendimento da seguradora e, em especial, com o trabalho da Joice. Recomendo!',
  },
  {
    id: 'graci-a',
    author: 'Graci A.',
    text: 'Empresa séria e competente, somos clientes a 10 anos, Simone e sua equipe estão sempre dispostos a fazer a melhor proposta e dar assistência adequada em caso de sinistro, ser tratado por pessoas e não por robôs faz toda diferença, indico sempre.',
  },
  {
    id: 'dioneia-l',
    author: 'Dioneia L.',
    text: 'Excelente, já tenho seguro com eles a alguns anos, quando precisei sempre foi rápido, bem atendido. Super recomendo',
  },
  {
    id: 'cristian-l',
    author: 'Cristian L.',
    text: 'Atendimento extremamente rápido, atencioso e muito eficiente com as necessidades do cliente. Recomendo muito pois todos necessitam de uma atenção assim quando o assunto possa envolver muitos problemas futuros.',
  },
  {
    id: 'mauricio-j',
    author: 'Maurício J.',
    text: 'Suporte e total auxílio impecável da Simone, recomendo demais.',
  },
  {
    id: 'catia-m',
    author: 'Catia M.',
    text: 'Parabéns pelo atendimento maravilhoso de sempre! Joice uma queridona!',
  },
  {
    id: 'angelo-i',
    author: 'Angelo I.',
    text: 'Rápida, prática e objetiva. Tudo muito simples e bem explicado.',
  },
  {
    id: 'fatima-c',
    author: 'Fatima C.',
    text: 'São pessoas muito atenciosas e ágil no que fazem',
  },
  {
    id: 'kamilli-s',
    author: 'Kamilli S.',
    text: 'Atendimento da Joice foi excelente!!',
  },
  {
    id: 'fernanda-c',
    author: 'Fernanda C.',
    text: 'Cliente a anos Empresa séria, prestativa e excelente atendimento Recomendo com certeza',
  },
]
