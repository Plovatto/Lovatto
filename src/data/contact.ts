const address = {
  street: 'R. Sete de Setembro, 465',
  district: 'Centro',
  city: 'Canela',
  state: 'RS',
  postalCode: '95680-264',
}

export const contact = {
  companyName: 'Lovatto Corretora de Seguros',
  brokerName: 'Simone Lovatto',
  brokerFirstName: 'Simone',
  cnpj: '22.606.435/0001-17',
  foundedYear: 2015,
  whatsapp: {
    display: '(54) 98100-4100',
    phone: '5554981004100',
    defaultMessage: 'Olá, Simone! Vim pelo site e quero fazer uma cotação.',
  },
  claims: {
    label: 'Plantão de sinistro',
    display: '(54) 9 9176-3919',
    phone: '5554991763919',
  },
  email: 'simone@lovattocorretora.com.br',
  susep: '202069832',
  technicalLead: {
    name: 'Simone Lorandi Lovatto',
    susep: '201069822',
  },
  social: {
    facebook: '',
    instagram: 'https://www.instagram.com/lovattocorretora/',
  },
  address: {
    ...address,
    lines: [
      `${address.street} · ${address.district}`,
      `${address.city}/${address.state} · ${address.postalCode}`,
    ],
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      `${address.street}, ${address.district}, ${address.city} - ${address.state}, ${address.postalCode}`,
    )}`,
  },
  hours: {
    display: 'Seg a sex · 8h15–11h45 e 13h30–18h',
    periods: [
      { opens: '08:15', closes: '11:45' },
      { opens: '13:30', closes: '18:00' },
    ],
  },
}

export type Contact = typeof contact
