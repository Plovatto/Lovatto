import type { ContentCopy } from '@/i18n/content-types'

const vehicleModel = { label: 'Make and model', placeholder: 'e.g. Onix 1.0' }

const vehicleYear = { label: 'Year', placeholder: 'e.g. 2021' }

const overnightCep = { label: 'Overnight CEP (postal code)' }

export const enContent: ContentCopy = {
  insurances: {
    auto: {
      name: 'Auto',
      description: 'Tailored cover for your car and for whoever drives it.',
      benefit: 'Best value for money',
    },
    moto: {
      name: 'Motorcycle',
      description: 'Your motorcycle protected against theft, collisions and the unexpected.',
      benefit: 'Theft protection',
    },
    caminhao: {
      name: 'Truck',
      description: 'Security for your fleet and for everyone who lives on the road.',
      benefit: 'Your fleet, always covered',
    },
    residencial: {
      name: 'Home',
      description: 'Your home and everything in it, in good hands.',
      benefit: 'Home assistance',
    },
    condominio: {
      name: 'Condominium',
      description: 'Cover for common areas, building managers and residents.',
      benefit: 'Common areas protected',
    },
    empresarial: {
      name: 'Business',
      description: 'Protect your business, your assets and your team.',
      benefit: 'Your business, secured',
    },
    vida: {
      name: 'Life',
      description: 'Peace of mind for you and the people you love.',
      benefit: 'Family protection',
    },
    diversos: {
      name: 'Specialty',
      description: 'Travel, equipment, liability and more.',
      benefit: 'Cover for the unexpected',
    },
  },
  navigation: {
    links: {
      '#seguros': 'Insurance',
      '#como-funciona': 'How it works',
      '#por-que': 'Why Lovatto',
      '#contato': 'Contact',
    },
    cta: 'Free quote',
  },
  steps: {
    '01': {
      title: 'Choose your insurance',
      description:
        'Auto, home, life, business and much more. Pick the protection that makes sense for you.',
      stamp: 'Chosen',
      fields: [{ label: 'Type', value: 'Auto' }],
    },
    '02': {
      title: 'Tell us a little about you',
      description: 'Fill in a quick form, no strings attached. Or message us on WhatsApp instead.',
      stamp: 'Filled in',
      fields: [
        { label: 'Name', value: 'Your name' },
        { label: 'WhatsApp', value: '(54) 9 ····-····' },
      ],
    },
    '03': {
      title: 'Get your comparison',
      description:
        'We compare insurers and send you a personalized proposal, explained without the fine print.',
      stamp: 'Approved',
      fields: [
        { label: 'Proposal', value: 'Personalized' },
        { label: 'Fine print', value: 'None' },
      ],
    },
  },
  faq: [
    {
      question: 'How much does car insurance cost?',
      answer:
        'There is no fixed price: it depends on your profile. The insurer looks at the vehicle (make, model and year), the age and driving experience of whoever drives, how the car is used, where it is driven and parked, and your no-claims bonus. That is why we quote with your details and compare insurers.',
    },
    {
      question: 'Can I bring my no-claims bonus class to Lovatto?',
      answer:
        'Yes. Your bonus is personal: it stays with you, not with the insurer, and it is validated by the identification code (C.I.) printed on your current policy. Deadlines vary from insurer to insurer, so get in touch close to your renewal date with your previous policy at hand. Keep in mind that claims lower your class.',
    },
    {
      question: 'How does the deductible work?',
      answer:
        'The deductible is the part of the loss you pay yourself when you file a claim, and it usually applies to partial damage, such as a fender bender. In a total loss, it only applies if the policy says so. A lower deductible makes the insurance more expensive and a higher one makes it cheaper; we help you find the right balance.',
    },
    {
      question: 'Do you insure vacation homes?',
      answer:
        'We do. There are home policies for vacation and weekend houses, designed for properties that sit empty much of the time. Coverage and terms vary between insurers, so we compare them before recommending one. Tell us how the house is used, for example whether it is rented out for short stays.',
    },
    {
      question: 'What is the difference between home insurance and rent guarantee insurance?',
      answer:
        'Home insurance protects the property and what is inside it, according to the coverage you choose. Rent guarantee insurance (seguro fiança locatícia) guarantees the landlord payment of the rent and the tenant’s other obligations, and can be used instead of a guarantor (Brazil’s Tenancy Law, art. 37). One does not replace the other.',
    },
    {
      question: 'Do I need a Carta Verde to drive to Uruguay or Argentina?',
      answer:
        'The Carta Verde (Mercosur Green Card) is the insurance required for vehicles entering Mercosur countries such as Argentina, Uruguay and Paraguay, and it covers damage to third parties, not your own car. Talk to us before your trip so you can buy it with peace of mind and check the requirements for your route.',
    },
  ],
  quoteFields: {
    auto: {
      model: vehicleModel,
      year: vehicleYear,
      cep: overnightCep,
      young: { label: 'Driver aged 18 to 25?', options: ['No', 'Yes'] },
      use: { label: 'Use', options: ['Personal', 'Work', 'Rideshare app'] },
      insured: { label: 'Already insured?', options: ['No', 'Yes, renewing'] },
    },
    moto: {
      model: { ...vehicleModel, placeholder: 'e.g. CG 160' },
      year: vehicleYear,
      displacement: {
        label: 'Engine size',
        options: ['Up to 160cc', '161 to 500cc', 'Over 500cc'],
      },
      cep: overnightCep,
      use: { label: 'Use', options: ['Leisure', 'Work', 'Deliveries/app'] },
    },
    caminhao: {
      model: { ...vehicleModel, placeholder: 'e.g. Volvo FH 540' },
      year: vehicleYear,
      cargo: { label: 'Cargo type', options: ['Own', 'Third-party'] },
      region: { label: 'Main operating region', placeholder: 'e.g. Serra Gaúcha' },
    },
    residencial: {
      property: { label: 'Property type', options: ['House', 'Apartment'] },
      cep: { label: 'Property CEP (postal code)' },
      ownership: { label: 'The property is', options: ['Owned', 'Rented', 'Vacation home'] },
      belongings: {
        label: 'Approximate value of belongings',
        options: ['Up to R$ 50k', 'R$ 50k to 150k', 'Over R$ 150k'],
      },
    },
    condominio: {
      name: { label: 'Condominium name' },
      type: { label: 'Condominium type', options: ['Residential', 'Commercial', 'Mixed-use'] },
      units: { label: 'Number of units' },
      blocks: { label: 'Number of buildings' },
    },
    empresarial: {
      activity: { label: 'Line of business', placeholder: 'e.g. clothing store' },
      cep: { label: 'Business CEP (postal code)' },
      ownership: { label: 'The property is', options: ['Owned', 'Rented'] },
      assets: {
        label: 'Value of stock and equipment',
        options: ['Up to R$ 100k', 'R$ 100k to 500k', 'Over R$ 500k'],
      },
    },
    vida: {
      age: { label: 'Age range', options: ['18 to 30', '31 to 45', '46 to 60', 'Over 60'] },
      profession: { label: 'Occupation' },
      purpose: {
        label: 'Purpose',
        options: ['Protect my family', 'Cover a loan or debts', 'Insurance for a business'],
      },
    },
    diversos: {
      which: {
        label: 'Which insurance?',
        options: [
          'Bike',
          'Equipment and electronics',
          'Professional liability',
          'Travel / Carta Verde',
          'Other',
        ],
      },
      note: {
        label: 'Tell us a little',
        placeholder: 'e.g. R$ 8k bike / trip to Argentina in July',
      },
    },
  },
  reviews: {
    translatedNote: 'Translated from Portuguese',
    texts: {
      'martina-a':
        'The service is amazing. Simone is always attentive and kind. She has been my broker for years and I have never had a problem. I don’t even need to worry about anything, she always sorts everything out. The whole team is always very attentive.',
      'maicon-c':
        'They met my expectations and answered every question I could have. Insuring my vehicle was very practical and easy, and so far everything is fine.',
      'alvaro-b': 'Wonderful team. Super quick and extremely competent!',
      'denise-e': 'Excellent professionals. Great service, clear information, I recommend them.',
      ricardo:
        'Wonderful service. Joice is super kind, attentive and extremely good-humored! A source of good energy!',
      'ivandir-r': 'Very special service, I have been a client for many years',
      'seloi-m': 'Very good service, attentive and always helpful. Highly recommend',
      'willian-t':
        'Excellent service! I was very well looked after throughout the whole process. Joice is an excellent professional, very attentive, helpful and efficient. She was always willing to help and to clear up every question. I was very satisfied with the service from the insurance company and especially with Joice’s work. I recommend them!',
      'graci-a':
        'A serious and competent company. We have been clients for 10 years. Simone and her team are always willing to put together the best proposal and give proper assistance when there is a claim. Being looked after by people and not by robots makes all the difference. I always recommend them.',
      'dioneia-l':
        'Excellent. I have had insurance with them for a few years, and whenever I needed it, it was quick and I was well looked after. Highly recommend',
      'cristian-l':
        'Extremely fast, attentive service, very efficient with the client’s needs. I highly recommend them, because everyone needs this kind of attention when the subject could involve many problems down the road.',
      'mauricio-j':
        'Flawless support and full assistance from Simone, I can’t recommend her enough.',
      'catia-m': 'Congratulations on the wonderful service, as always! Joice is a sweetheart!',
      'angelo-i': 'Quick, practical and to the point. Everything very simple and well explained.',
      'fatima-c': 'Very attentive people, and quick at what they do',
      'kamilli-s': 'Joice’s service was excellent!!',
      'fernanda-c':
        'A client for years. A serious, helpful company with excellent service. I definitely recommend them',
    },
  },
  contact: {
    hours: 'Mon–Fri · 8:15–11:45 am and 1:30–6 pm (Brasília time)',
    whatsappMessage:
      'Hi, Simone! I’m writing from the English version of your website and I’d like a quote.',
    claimsLabel: 'Claims hotline',
  },
}
