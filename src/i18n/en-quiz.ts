import type { QuizCoverage } from '@/data/quiz'
import type { QuizCopy } from '@/i18n/content-types'

const concernTag = 'Biggest concern'

const thirdPartyCoverage: QuizCoverage = {
  name: 'Third-party liability (RCF)',
  description: 'Covers property damage and injuries you cause to other people and their vehicles.',
}

const vehicleAssistance: QuizCoverage = {
  name: '24-hour assistance',
  description: 'Towing and roadside help when the vehicle stops after a breakdown or an accident.',
}

const electricalDamage: QuizCoverage = {
  name: 'Electrical damage',
  description:
    'Covers appliances, machines and wiring burned out by a short circuit, a power surge or lightning.',
}

const regionFactor = 'The area where the vehicle runs tends to affect the price.'

const driverFactor = 'The age and driving experience of whoever drives tend to affect the price.'

const carUseFactor =
  'The type of use tends to affect the price and must be reported accurately: a wrong answer on the questionnaire can get in the way of a claim payout.'

const bonusFactor =
  'The no-claims bonus class on your current policy tends to affect the price; carrying the bonus over to another insurer follows each insurer’s own rules.'

const motorcycleUseFactor =
  'The type of use tends to affect the price: the more time on the road, the greater the exposure to risk.'

const overnightFactor =
  'Where the motorcycle spends the night, including the CEP (postal code) and whether there is a garage, tends to affect the price.'

const displacementFactor =
  'Model, year and engine size tend to affect the price; motorcycles that thieves target more often tend to cost more to insure.'

const belongingsFactor =
  'The declared value of your belongings sets the payout limit and tends to affect the price; declaring less than they are worth can reduce what you receive.'

const reconstructionFactor =
  'The insured amount starts from the rebuilding cost (built area times the cost per square meter in the region), not from the sale value of the units, and tends to affect the price.'

const activityFactor =
  'The business activity is one of the main price factors: the higher the risk of the operation, the higher the price tends to be.'

const businessOwnershipFactor =
  'Owning or renting changes what goes into the policy (building, contents or both) and tends to affect the price.'

const businessAssetsFactor =
  'The value at risk (building, machinery, furniture and goods) sets the insured amount and tends to affect the price.'

const capitalFactor =
  'The insured capital, which is the amount left to your beneficiaries, tends to affect the price.'

const ageFactor = 'Age tends to affect the price of life insurance.'

const professionFactor =
  'Your profession tends to affect the price, and some high-risk occupations may face acceptance restrictions.'

const bikeValueFactor = 'The value of the bike sets the payout limit and tends to affect the price.'

const equipmentAgeFactor =
  'The age of the device tends to weigh on acceptance: some insurers only accept equipment up to 4 years old.'

const claimsFactor = 'Your history of client complaints tends to affect the price.'

const travelFactor =
  'The destination and the length of the trip tend to affect the price of travel insurance.'

export const enQuiz: QuizCopy = {
  auto: {
    coverages: {
      casco: {
        name: 'Collision, theft and robbery',
        description:
          'Pays for repairs to the car, or its value, after a crash, theft, robbery or total loss.',
      },
      thirdParty: thirdPartyCoverage,
      passengers: {
        name: 'Passenger accident cover (APP)',
        description:
          'Pays out for death or disability of people in the car and helps with medical expenses after an accident.',
      },
      rental: {
        name: 'Rental car',
        description:
          'Provides a replacement car for a few days while yours is in the shop after a covered claim.',
      },
      assistance: vehicleAssistance,
    },
    questions: {
      use: {
        tag: 'Use',
        title: 'How do you use the car day to day?',
        hint: 'Pick the main use.',
        options: {
          private: {
            label: 'Private',
            consequence: 'Private use: outings and road trips call for roadside help nearby.',
            because: {
              assistance: 'you use the car every day and on outings',
            },
            factor: carUseFactor,
          },
          work: {
            label: 'Work',
            consequence: 'A work car sitting idle is a lost day: a rental car counts here.',
            because: {
              rental: 'you depend on the car to work',
            },
            factor: carUseFactor,
          },
          app: {
            label: 'Rideshare app',
            consequence:
              'Rideshare drivers carry passengers, and that use must be declared on the policy.',
            because: {
              passengers: 'you carry passengers through a rideshare app',
            },
            factor: carUseFactor,
          },
        },
      },
      young: {
        tag: 'Driver aged 18 to 25',
        title: 'Does anyone aged 18 to 25 drive the car?',
        hint: 'Include people who only drive now and then.',
        options: {
          no: {
            label: 'No',
            consequence: 'No driver aged 18 to 25 to declare.',
            factor: driverFactor,
          },
          yes: {
            label: 'Yes',
            consequence: 'A young driver must be declared, and third-party liability gains weight.',
            because: {
              thirdParty: 'someone aged 18 to 25 also drives the car',
            },
            factor: driverFactor,
          },
        },
      },
      concern: {
        tag: concernTag,
        title: 'What worries you most about the car?',
        hint: 'Pick the main one.',
        options: {
          theft: {
            label: 'Theft or robbery',
            consequence: 'Theft and robbery fall under the cover for the car itself.',
            because: {
              casco: 'you worry about theft and robbery',
            },
          },
          others: {
            label: 'Causing damage to someone else',
            consequence: 'In an at-fault crash, the other party’s losses fall under the RCF.',
            because: {
              thirdParty: 'you worry about causing damage to others in a crash',
            },
          },
          crash: {
            label: 'Wrecking my own car in a crash',
            consequence: 'Repairs to your own car depend on collision cover.',
            because: {
              casco: 'you worry about repairs to your own car',
            },
          },
        },
      },
      insured: {
        tag: 'Current insurance',
        title: 'Is this car already insured?',
        hint: 'If it is, your current policy helps with the quote.',
        options: {
          no: {
            label: 'No',
            consequence: 'An uninsured car: cover for the car itself is the starting point.',
            because: {
              casco: 'the car is still uninsured',
            },
          },
          renewal: {
            label: 'Yes, I want to renew',
            consequence:
              'Renewal: the no-claims bonus class on your current policy comes into play.',
            factor: bonusFactor,
            checklist: ['Current policy, which shows your no-claims bonus class'],
          },
        },
      },
    },
    checklist: [
      'Car license plate, or make, model and year',
      'CEP (postal code) where the car spends the night',
      'Age and driving experience of whoever drives',
    ],
  },
  moto: {
    coverages: {
      theft: {
        name: 'Theft, robbery and fire',
        description:
          'Pays the value of the motorcycle if it is stolen and not recovered, or destroyed by fire.',
      },
      casco: {
        name: 'Comprehensive cover (collision)',
        description:
          'Adds crashes and falls to theft, robbery and fire, paying for repairs or the value of the motorcycle.',
      },
      thirdParty: thirdPartyCoverage,
      assistance: vehicleAssistance,
    },
    questions: {
      use: {
        tag: 'Use',
        title: 'How do you use the motorcycle?',
        hint: 'Pick the main use.',
        options: {
          leisure: {
            label: 'Leisure',
            consequence: 'Rides and road trips call for towing nearby.',
            because: {
              assistance: 'you ride for fun and take road trips',
            },
            factor: motorcycleUseFactor,
          },
          work: {
            label: 'Work',
            consequence:
              'A work motorcycle that stops disrupts your routine: 24-hour assistance gains weight.',
            because: {
              assistance: 'you depend on the motorcycle to get to work',
            },
            factor: motorcycleUseFactor,
          },
          delivery: {
            label: 'Deliveries or app work',
            consequence: 'Delivery use must be declared on the policy.',
            because: {
              assistance: 'you ride all day making deliveries',
            },
            factor: motorcycleUseFactor,
          },
        },
      },
      overnight: {
        tag: 'Overnight parking',
        title: 'Where does the motorcycle spend the night?',
        hint: 'Think of the usual spot.',
        options: {
          garage: {
            label: 'Closed garage',
            consequence: 'A closed garage lowers the risk of theft and robbery.',
            factor: overnightFactor,
          },
          street: {
            label: 'On the street or in an open area',
            consequence: 'Parked on the street overnight, theft and robbery cover comes first.',
            because: {
              theft: 'the motorcycle spends the night on the street or in an open area',
            },
            factor: overnightFactor,
          },
        },
      },
      concern: {
        tag: concernTag,
        title: 'What worries you most about the motorcycle?',
        hint: 'Pick the main one.',
        options: {
          theft: {
            label: 'Theft or robbery',
            consequence: 'Theft and robbery are the foundation of motorcycle insurance.',
            because: {
              theft: 'you worry about theft and robbery',
            },
          },
          fall: {
            label: 'Falling or crashing',
            consequence: 'Falls and crashes call for comprehensive cover, including collision.',
            because: {
              casco: 'you worry about falls and crashes',
            },
          },
          others: {
            label: 'Causing damage to someone else',
            consequence: 'Damage to other people falls under third-party cover.',
            because: {
              thirdParty: 'you worry about causing damage to others',
            },
          },
        },
      },
      displacement: {
        tag: 'Engine size',
        title: 'What is the engine size of the motorcycle?',
        hint: 'It appears on the motorcycle’s registration document.',
        options: {
          small: {
            label: 'Up to 160cc',
            consequence: 'Engine size up to 160cc noted for the quote.',
            factor: displacementFactor,
          },
          medium: {
            label: '161 to 500cc',
            consequence: 'Engine size from 161 to 500cc noted for the quote.',
            factor: displacementFactor,
          },
          large: {
            label: 'Over 500cc',
            consequence: 'Engine size over 500cc noted for the quote.',
            factor: displacementFactor,
          },
        },
      },
    },
    checklist: [
      'Motorcycle license plate, or make, model and year',
      'CEP (postal code) where the motorcycle spends the night',
      'Age and riding experience of whoever rides',
      'Current policy, if the motorcycle is already insured',
    ],
  },
  caminhao: {
    coverages: {
      casco: {
        name: 'Hull (collision, fire and theft)',
        description:
          'Pays for repairs to the truck, or its value, after a crash, fire, robbery or theft.',
      },
      thirdParty: {
        name: 'Third-party liability (RCF-V)',
        description:
          'Covers property damage and injuries the truck causes to other people and their vehicles.',
      },
      cargo: {
        name: 'RCTR-C and RC-DC cargo liability',
        description:
          'Protect third-party cargo in accidents (RCTR-C) and in theft or disappearance (RC-DC); Brazilian Law 11.442/2007 requires these covers from anyone hauling cargo for others.',
      },
      assistance: {
        name: '24-hour assistance',
        description:
          'Mechanical and electrical help and towing on the road, with a mileage limit that varies by plan.',
      },
    },
    questions: {
      cargo: {
        tag: 'Cargo',
        title: 'Whose cargo does the truck carry?',
        hint: 'Think of the most common haul.',
        options: {
          own: {
            label: 'My own',
            consequence: 'Your own cargo: the focus stays on the truck and third-party liability.',
            because: {
              thirdParty:
                'you carry your own cargo, and the truck shares the road with other vehicles',
            },
          },
          third: {
            label: 'Someone else’s',
            consequence: 'Third-party cargo: RCTR-C and RC-DC are required by law.',
            because: {
              cargo: 'you haul cargo for others',
            },
            checklist: ['Active ANTT carrier registration (RNTRC)'],
          },
        },
      },
      region: {
        tag: 'Region',
        title: 'Where does the truck usually run?',
        hint: 'Pick the area of your most common trips.',
        options: {
          serra: {
            label: 'Serra Gaúcha and surroundings',
            consequence: 'Running in the region, assistance handles breakdowns close to home.',
            because: {
              assistance: 'you run in the Serra Gaúcha and surroundings',
            },
            factor: regionFactor,
          },
          state: {
            label: 'All of Rio Grande do Sul',
            consequence: 'Trips across the state call for towing with generous mileage.',
            because: {
              assistance: 'you run across all of Rio Grande do Sul',
            },
            factor: regionFactor,
          },
          country: {
            label: 'Other states',
            consequence: 'Long trips call for assistance with a higher mileage limit.',
            because: {
              assistance: 'you make trips to other states',
            },
            factor: regionFactor,
          },
        },
      },
      concern: {
        tag: concernTag,
        title: 'What worries you most on the road?',
        hint: 'Pick the main one.',
        options: {
          crash: {
            label: 'Crash or rollover',
            consequence: 'Crashes and rollovers fall under the truck’s hull cover.',
            because: {
              casco: 'you worry about crashes and rollovers',
            },
          },
          theft: {
            label: 'Truck theft',
            consequence: 'Robbery and theft also fall under the truck’s hull cover.',
            because: {
              casco: 'you worry about the truck being stolen',
            },
          },
          others: {
            label: 'Causing damage to other people',
            consequence: 'Damage to other people and vehicles falls under the RCF-V.',
            because: {
              thirdParty: 'you worry about causing damage to others',
            },
          },
        },
      },
    },
    checklist: [
      'Truck license plate, or make, model and year',
      'Installed equipment, such as a cargo box, crane or refrigeration unit',
      'Most common routes',
    ],
  },
  residencial: {
    coverages: {
      fire: {
        name: 'Fire, lightning and explosion',
        description:
          'The basic home cover: protects the property and your belongings against fire, lightning strikes and explosion.',
      },
      windstorm: {
        name: 'Windstorm and hail',
        description: 'Covers damage to the roof and structure caused by strong winds and hail.',
      },
      liability: {
        name: 'Family liability',
        description:
          'Covers accidental damage that you, your family or your pets cause to other people, including in the common areas of a condominium.',
      },
      theft: {
        name: 'Robbery and burglary of belongings',
        description:
          'Pays for belongings taken in a robbery or in a theft with forced entry; theft with no signs of break-in is usually excluded.',
      },
      electrical: electricalDamage,
    },
    questions: {
      ownership: {
        tag: 'Property',
        title: 'What is your relationship to the property?',
        hint: 'This changes what the insurance needs to cover.',
        options: {
          own: {
            label: 'I live here and own it',
            consequence:
              'Owned property: the basic cover protects the building and everything inside.',
            because: {
              fire: 'the property is yours, from the structure to the furniture',
            },
          },
          rent: {
            label: 'I rent',
            consequence:
              'When you rent, home insurance protects your belongings. Rental guarantee insurance is a different product: it guarantees the rent to the landlord.',
            because: {
              fire: 'you rent, and the furniture and appliances are yours',
            },
          },
          vacation: {
            label: 'Vacation home',
            consequence:
              'A vacation home usually needs its own policy, with different rules from the home where you live.',
            because: {
              fire: 'it is a vacation home that sits closed for long stretches',
            },
            checklist: ['Times of year when the house stays closed'],
          },
        },
      },
      property: {
        tag: 'Property type',
        title: 'Is it a house or an apartment?',
        hint: 'The type of building changes the risks.',
        options: {
          house: {
            label: 'House',
            consequence: 'A house has an exposed roof: windstorm and hail come into the picture.',
            because: {
              windstorm: 'you live in a house, with a roof exposed to wind and hail',
            },
          },
          apartment: {
            label: 'Apartment',
            consequence: 'In an apartment, an accident in your unit can reach your neighbors.',
            because: {
              liability: 'you live in an apartment, close to neighbors and common areas',
            },
          },
        },
      },
      belongings: {
        tag: 'Value of belongings',
        title: 'Roughly how much are the belongings inside the property worth?',
        hint: 'Add up furniture, appliances and electronics.',
        options: {
          low: {
            label: 'Up to R$ 50k',
            consequence: 'Belongings up to R$ 50k: that amount becomes the payout limit.',
            factor: belongingsFactor,
          },
          medium: {
            label: 'R$ 50k to 150k',
            consequence: 'Belongings from R$ 50k to 150k: that amount becomes the payout limit.',
            factor: belongingsFactor,
          },
          high: {
            label: 'Over R$ 150k',
            consequence: 'Belongings over R$ 150k: it is worth listing the highest-value items.',
            factor: belongingsFactor,
          },
        },
      },
      concern: {
        tag: concernTag,
        title: 'What worries you most at home?',
        hint: 'Pick the main one.',
        options: {
          theft: {
            label: 'Robbery or break-ins',
            consequence: 'Robbery comes into the picture, with attention to the rule on burglary.',
            because: {
              theft: 'you worry about robbery and break-ins',
            },
          },
          storm: {
            label: 'Storms with wind and hail',
            consequence: 'Windstorm and hail come into the picture.',
            because: {
              windstorm: 'you worry about storms',
            },
          },
          power: {
            label: 'Burned-out appliances',
            consequence: 'Electrical damage comes into the picture.',
            because: {
              electrical: 'you worry about appliances burned out by lightning or power surges',
            },
          },
        },
      },
    },
    checklist: [
      'CEP (postal code) and address of the property',
      'Approximate value of belongings, split into furniture, appliances and electronics',
      'Current policy, if the property is already insured',
    ],
  },
  condominio: {
    coverages: {
      building: {
        name: 'Building insurance (fire and destruction)',
        description:
          'Required by the Brazilian Civil Code (art. 1,346): protects the whole building against fire or total or partial destruction, and taking it out is the building manager’s duty (art. 1,348).',
      },
      electrical: electricalDamage,
      windstorm: {
        name: 'Windstorm, hail and vehicle impact',
        description:
          'Covers damage to the structure from strong winds, hail and vehicle impacts; in gated communities of houses, some insurers extend the cover to the houses.',
      },
      condoLiability: {
        name: 'Condominium liability',
        description:
          'Covers accidental damage caused to residents, visitors and other people in the common areas.',
      },
      syndicLiability: {
        name: 'Building manager liability',
        description:
          'Protects the building manager (síndico) from losses that a management mistake causes to the condominium or to third parties.',
      },
    },
    questions: {
      type: {
        tag: 'Occupancy',
        title: 'What type of condominium is it?',
        hint: 'Think of how the units are used.',
        options: {
          residential: {
            label: 'Residential',
            consequence: 'Residential condominium: building insurance is mandatory.',
            because: {
              building: 'the condominium is residential, and the law requires building insurance',
            },
          },
          commercial: {
            label: 'Commercial',
            consequence: 'Commercial condominium: building insurance is mandatory.',
            because: {
              building: 'the condominium is commercial, and the law requires building insurance',
            },
          },
          mixed: {
            label: 'Mixed use',
            consequence: 'Mixed-use condominium: building insurance is mandatory.',
            because: {
              building: 'the condominium is mixed use, and the law requires building insurance',
            },
          },
        },
      },
      structure: {
        tag: 'Construction',
        title: 'What kind of condominium is it?',
        hint: 'Pick the main format.',
        options: {
          building: {
            label: 'Apartment building',
            consequence:
              'A building has pumps, gates and lighting in the common areas: electrical damage weighs heavily.',
            because: {
              electrical: 'it is a building, with electrical equipment in the common areas',
            },
            factor: reconstructionFactor,
          },
          houses: {
            label: 'Condominium of houses',
            consequence: 'Houses have exposed roofs: windstorm and hail come into the picture.',
            because: {
              windstorm: 'it is a condominium of houses, with exposed roofs',
            },
            factor: reconstructionFactor,
          },
        },
      },
      concern: {
        tag: concernTag,
        title: 'What worries the condominium most?',
        hint: 'Pick the main one.',
        options: {
          people: {
            label: 'Accidents with residents or visitors',
            consequence:
              'Accidents in the common areas fall under the condominium’s liability cover.',
            because: {
              condoLiability: 'you worry about accidents in the common areas',
            },
          },
          management: {
            label: 'Management mistakes by the building manager',
            consequence: 'Management mistakes fall under the building manager’s liability cover.',
            because: {
              syndicLiability: 'you worry about the building manager’s liability',
            },
          },
          storm: {
            label: 'Storms',
            consequence: 'Windstorm and hail come into the picture.',
            because: {
              windstorm: 'you worry about storms',
            },
          },
          power: {
            label: 'Burned-out equipment',
            consequence: 'Electrical damage comes into the picture.',
            because: {
              electrical: 'you worry about burned-out equipment',
            },
          },
        },
      },
    },
    checklist: [
      'Name and address of the condominium',
      'Number of units and blocks',
      'Total built area',
      'List of shared assets, such as furniture and equipment',
      'Current policy, to compare at renewal',
    ],
  },
  empresarial: {
    coverages: {
      fire: {
        name: 'Fire, lightning and explosion',
        description:
          'The basic business cover: protects the building, machinery, furniture and inventory.',
      },
      theft: {
        name: 'Robbery of assets and goods',
        description:
          'Pays for goods, machinery and equipment taken in a robbery or a theft with forced entry inside the business.',
      },
      electrical: electricalDamage,
      liability: {
        name: 'Operations liability',
        description:
          'Covers property damage or injuries that customers and other people suffer inside the business or because of its activity.',
      },
      lostProfits: {
        name: 'Loss of profits',
        description:
          'Pays profit and fixed expenses, such as salaries and taxes, while the business is shut down after a covered claim.',
      },
    },
    questions: {
      activity: {
        tag: 'Activity',
        title: 'What type of business is it?',
        hint: 'Pick the closest one.',
        options: {
          shop: {
            label: 'Retail or store',
            consequence: 'A store has goods on display: robbery comes into the picture.',
            because: {
              theft: 'you have goods for sale on the premises',
            },
            factor: activityFactor,
          },
          office: {
            label: 'Office or services',
            consequence: 'An office depends on computers: electrical damage weighs heavily.',
            because: {
              electrical: 'you work with computers and equipment',
            },
            factor: activityFactor,
          },
          hospitality: {
            label: 'Inn, hotel or restaurant',
            consequence:
              'Whoever hosts guests and customers is responsible for them, and every closed day is lost revenue.',
            because: {
              liability: 'you host guests and customers every day',
              lostProfits: 'your revenue depends on staying open',
            },
            factor: activityFactor,
          },
          industry: {
            label: 'Industry or workshop',
            consequence: 'Machines plugged into the grid call for electrical damage cover.',
            because: {
              electrical: 'you depend on machines plugged into the electrical grid',
            },
            factor: activityFactor,
          },
        },
      },
      ownership: {
        tag: 'Property',
        title: 'Does the business own or rent its property?',
        hint: 'This decides whether the building goes into the policy.',
        options: {
          own: {
            label: 'Owned',
            consequence: 'Owned property: the building and its contents can go into the policy.',
            because: {
              fire: 'the property belongs to the business, and the cover can include the building',
            },
            factor: businessOwnershipFactor,
          },
          rent: {
            label: 'Rented',
            consequence: 'Rented property: the focus stays on the business’s contents.',
            because: {
              fire: 'even with a rented property, the contents belong to the business',
            },
            factor: businessOwnershipFactor,
          },
        },
      },
      assets: {
        tag: 'Value at risk',
        title: 'Roughly how much are the inventory and equipment worth?',
        hint: 'Add up goods, machinery, furniture and computers.',
        options: {
          low: {
            label: 'Up to R$ 100k',
            consequence: 'Value at risk up to R$ 100k noted.',
            factor: businessAssetsFactor,
          },
          medium: {
            label: 'R$ 100k to 500k',
            consequence: 'Value at risk from R$ 100k to 500k noted.',
            factor: businessAssetsFactor,
          },
          high: {
            label: 'Over R$ 500k',
            consequence: 'Value at risk over R$ 500k noted.',
            factor: businessAssetsFactor,
          },
        },
      },
    },
    checklist: [
      'CNPJ (company tax ID) and line of business',
      'Business address and CEP (postal code)',
      'Built area and type of property',
      'Estimated value of machinery, furniture and goods',
    ],
  },
  vida: {
    coverages: {
      death: {
        name: 'Natural or accidental death',
        description: 'The basic cover: pays the chosen capital to your beneficiaries.',
      },
      disability: {
        name: 'Permanent disability from accident',
        description:
          'Pays an amount proportional to the degree of disability, according to the policy table.',
      },
      illness: {
        name: 'Critical illness',
        description:
          'Advances an amount on diagnosis of listed illnesses, such as cancer, stroke and heart attack; the list varies from insurer to insurer.',
      },
      funeral: {
        name: 'Funeral assistance',
        description:
          'The insurer arranges the funeral through its network or reimburses the family.',
      },
    },
    questions: {
      purpose: {
        tag: 'Purpose',
        title: 'What do you want the insurance for?',
        hint: 'Pick the main reason.',
        options: {
          family: {
            label: 'Protect my family',
            consequence: 'Protecting the family: the capital goes to the people left behind.',
            because: {
              death: 'you want to protect your family',
              funeral: 'you want to lift that burden from your family at a hard time',
            },
          },
          debt: {
            label: 'Secure a loan or debt',
            consequence: 'Securing a debt: the capital needs to cover the balance.',
            because: {
              death: 'you want the debt to be payable',
              disability: 'a disability could take away the income that pays the installments',
            },
          },
          business: {
            label: 'Insurance for the business',
            consequence: 'Insurance for the business: your team comes into the picture.',
            because: {
              death: 'you want to protect your team and the business',
              disability: 'an accident could take someone off the team for good',
            },
          },
        },
      },
      dependents: {
        tag: 'Dependents',
        title: 'Does anyone depend on your income?',
        hint: 'Children, spouse, parents or anyone who counts on you.',
        options: {
          yes: {
            label: 'Yes',
            consequence: 'Whoever depends on your income helps set the size of the capital.',
            because: {
              death: 'someone depends on your income',
            },
            factor: capitalFactor,
          },
          no: {
            label: 'No',
            consequence: 'With no dependents, the focus shifts to protecting you.',
            because: {
              disability: 'nobody depends on your income, so the focus is protecting you',
            },
          },
        },
      },
      age: {
        tag: 'Age',
        title: 'What is your age range?',
        hint: 'The age of the person being insured.',
        options: {
          young: {
            label: '18 to 30',
            consequence: 'Age range 18 to 30 noted.',
            factor: ageFactor,
          },
          adult: {
            label: '31 to 45',
            consequence: 'Age range 31 to 45 noted.',
            factor: ageFactor,
          },
          mature: {
            label: '46 to 60',
            consequence: 'Age range 46 to 60: critical illness comes into the picture.',
            because: {
              illness: 'you are in the 46 to 60 age range',
            },
            factor: ageFactor,
          },
          senior: {
            label: 'Over 60',
            consequence: 'Over 60: critical illness comes into the picture.',
            because: {
              illness: 'you are over 60',
            },
            factor: ageFactor,
          },
        },
      },
      risk: {
        tag: 'Job risk',
        title: 'Does your work involve physical risk?',
        hint: 'For example, heights, roads, machinery or security.',
        options: {
          no: {
            label: 'No',
            consequence: 'Work without physical risk noted.',
            factor: professionFactor,
          },
          yes: {
            label: 'Yes',
            consequence: 'Work with physical risk: disability from accident gains weight.',
            because: {
              disability: 'your work involves physical risk',
            },
            factor: professionFactor,
          },
        },
      },
    },
    checklist: [
      'Date of birth',
      'Profession and main activity',
      'Amount you would like to leave behind (insured capital)',
      'Who the beneficiaries will be',
    ],
  },
  diversos: {
    coverages: {
      bikeTheft: {
        name: 'Bike theft and robbery',
        description:
          'Pays the value of the bike after a robbery or a theft with forced entry, at home or on the street.',
      },
      bikeDamage: {
        name: 'Bike damage',
        description:
          'Covers damage from falls, fire, attempted theft and while the bike is carried in a vehicle.',
      },
      bikeLiability: {
        name: 'Cyclist liability',
        description: 'Covers damage you cause to other people while riding.',
      },
      equipmentTheft: {
        name: 'Equipment robbery and burglary',
        description:
          'Pays for the device taken in a robbery or a theft with forced entry; simple theft and loss are usually excluded.',
      },
      accidentalBreak: {
        name: 'Accidental breakage',
        description: 'Covers repair or replacement of a device damaged by a fall or impact.',
      },
      equipmentElectrical: {
        name: 'Electrical damage',
        description: 'Covers a device burned out by a power surge or short circuit.',
      },
      professional: {
        name: 'Professional liability',
        description:
          'Covers compensation to clients or third parties for errors or omissions in the practice of your profession.',
      },
      defense: {
        name: 'Defense costs',
        description:
          'Pays lawyers and court costs for you to defend yourself against a client complaint, as the policy provides.',
      },
      travelMedical: {
        name: 'Medical and hospital expenses',
        description: 'Covers emergency medical and hospital care during the trip.',
      },
      repatriation: {
        name: 'Medical transport and repatriation',
        description:
          'Covers the return to Brazil for medical reasons or in case of death during the trip.',
      },
      cartaVerde: {
        name: 'Carta Verde (Mercosur Green Card)',
        description:
          'Liability insurance for damage to third parties when driving in Argentina, Uruguay and Paraguay.',
      },
    },
    questions: {
      which: {
        tag: 'What to protect',
        title: 'What do you want to protect?',
        hint: 'One item at a time; you can review another at the end.',
        options: {
          bike: {
            label: 'Bike',
            consequence:
              'Bike: theft and robbery are the foundation, and how you ride sets the rest.',
            because: {
              bikeTheft: 'you want to protect your bike',
            },
            checklist: ['Receipt, make and model of the bike'],
          },
          equipment: {
            label: 'Equipment and electronics',
            consequence:
              'Equipment: robbery is the foundation, and the device’s routine sets the rest.',
            because: {
              equipmentTheft: 'you want to protect equipment and electronics',
            },
            checklist: ['Receipt, make and model of the equipment'],
          },
          professional: {
            label: 'My professional activity',
            consequence:
              'Professional activity: professional liability responds to mistakes at work.',
            because: {
              professional:
                'you want to be protected from mistakes in the practice of your profession',
            },
            checklist: ['Professional registration and field of practice'],
          },
          travel: {
            label: 'A trip abroad',
            consequence: 'Trip abroad: medical expenses are the foundation of travel insurance.',
            because: {
              travelMedical: 'you are going to travel abroad',
            },
            checklist: ['Destination, dates and who is traveling'],
          },
        },
      },
      riding: {
        tag: 'Where you ride',
        title: 'Where do you ride the most?',
        hint: 'Pick the most common use.',
        options: {
          city: {
            label: 'In the city',
            consequence: 'In the city, among cars and pedestrians, cyclist liability gains weight.',
            because: {
              bikeLiability: 'you ride in the city, among cars and pedestrians',
            },
          },
          trail: {
            label: 'On trails and roads',
            consequence: 'On trails and roads, a fall can wreck the bike.',
            because: {
              bikeDamage: 'you ride on trails and roads',
            },
          },
          carried: {
            label: 'I take the bike in the car to ride',
            consequence: 'When carried by car, damage to the bike comes into the picture.',
            because: {
              bikeDamage: 'you carry the bike by car',
            },
          },
        },
      },
      bikeValue: {
        tag: 'Bike value',
        title: 'Roughly how much is the bike worth?',
        hint: 'Count fixed accessories, such as pedals and a bike computer.',
        options: {
          low: {
            label: 'Up to R$ 5k',
            consequence: 'Bike worth up to R$ 5k noted.',
            factor: bikeValueFactor,
          },
          medium: {
            label: 'R$ 5k to 15k',
            consequence: 'Bike worth R$ 5k to 15k noted.',
            factor: bikeValueFactor,
          },
          high: {
            label: 'Over R$ 15k',
            consequence: 'Bike worth over R$ 15k noted.',
            factor: bikeValueFactor,
          },
        },
      },
      routine: {
        tag: 'Device routine',
        title: 'Where does the equipment spend most of its time?',
        hint: 'Think of a typical week.',
        options: {
          outside: {
            label: 'With me, out and about and on trips',
            consequence: 'Away from home, falls and impacts call for accidental breakage cover.',
            because: {
              accidentalBreak: 'you take the equipment out and on trips',
            },
          },
          inside: {
            label: 'At home or in the office',
            consequence: 'Plugged in almost all the time, electrical damage weighs heavily.',
            because: {
              equipmentElectrical: 'the equipment stays plugged in almost all the time',
            },
          },
        },
      },
      equipmentAge: {
        tag: 'Age of equipment',
        title: 'How long have you had the equipment?',
        hint: 'Count from the date on the receipt.',
        options: {
          recent: {
            label: 'Up to 4 years',
            consequence: 'Equipment up to 4 years old noted.',
            factor: equipmentAgeFactor,
          },
          old: {
            label: 'More than 4 years',
            consequence: 'Equipment over 4 years old: acceptance needs to be checked.',
            factor: equipmentAgeFactor,
          },
        },
      },
      area: {
        tag: 'Field of practice',
        title: 'What is your field of practice?',
        hint: 'Pick the closest one.',
        options: {
          health: {
            label: 'Health',
            consequence: 'Health field noted.',
            because: {
              defense: 'you work in healthcare',
            },
          },
          law: {
            label: 'Law or accounting',
            consequence: 'Law or accounting noted.',
            because: {
              defense: 'you work in law or accounting',
            },
          },
          engineering: {
            label: 'Engineering or architecture',
            consequence: 'Engineering or architecture noted.',
            because: {
              defense: 'you work in engineering or architecture',
            },
          },
          consulting: {
            label: 'Technology or consulting',
            consequence: 'Technology or consulting noted.',
            because: {
              defense: 'you work in technology or consulting',
            },
          },
        },
      },
      claims: {
        tag: 'Complaints',
        title: 'Has a client ever filed a formal complaint against you?',
        hint: 'A notice, a lawsuit or a complaint to a professional board.',
        options: {
          never: {
            label: 'Never',
            consequence: 'No history of complaints noted.',
            factor: claimsFactor,
          },
          happened: {
            label: 'It has happened',
            consequence: 'A previous complaint: it is worth telling us what happened in the quote.',
            factor: claimsFactor,
          },
        },
      },
      travelMode: {
        tag: 'How you travel',
        title: 'How are you going to travel?',
        hint: 'Pick the main means.',
        options: {
          car: {
            label: 'By car through Argentina, Uruguay or Paraguay',
            consequence:
              'By car through Mercosur: it is worth discussing the Carta Verde (Mercosur Green Card) before you travel.',
            because: {
              cartaVerde: 'you are going to drive through Argentina, Uruguay or Paraguay',
            },
            checklist: ['Car registration document (CRLV) and details of who will drive'],
          },
          other: {
            label: 'By plane or other transport',
            consequence:
              'It is worth checking the entry requirements of your destination country before you board.',
            because: {
              repatriation: 'you will be far from home, in another country',
            },
          },
        },
      },
      travelLength: {
        tag: 'Length',
        title: 'How many days is the trip?',
        hint: 'From departure to return.',
        options: {
          short: {
            label: 'Up to 15 days',
            consequence: 'Trip of up to 15 days noted.',
            factor: travelFactor,
          },
          long: {
            label: 'More than 15 days',
            consequence: 'Trip of more than 15 days noted.',
            factor: travelFactor,
          },
        },
      },
    },
    checklist: [],
  },
}
