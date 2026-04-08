export type Politician = {
  id: string
  name: string
  role: string
  email: string
  initials: string
}

export type Country = {
  id: string
  name: string
  flag: string
  desc: string
  politicians: Politician[]
}

export const countries: Country[] = [
  {
    id: 'usa',
    name: 'United States',
    flag: '🇺🇸',
    desc: 'Senate & Administration',
    politicians: [
      { id: 'biden', name: 'Joe Biden', role: 'President', email: 'president@whitehouse.gov', initials: 'JB' },
      { id: 'blinken', name: 'Antony Blinken', role: 'Secretary of State', email: 'secretary@state.gov', initials: 'AB' },
      { id: 'schumer', name: 'Chuck Schumer', role: 'Senate Majority Leader', email: 'senator@schumer.senate.gov', initials: 'CS' },
      { id: 'pelosi', name: 'Nancy Pelosi', role: 'House Representative', email: 'sf.nancy@mail.house.gov', initials: 'NP' },
    ]
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    flag: '🇬🇧',
    desc: 'Prime Minister & Foreign Office',
    politicians: [
      { id: 'sunak', name: 'Rishi Sunak', role: 'Prime Minister', email: 'pm@number10.gov.uk', initials: 'RS' },
      { id: 'cameron', name: 'David Cameron', role: 'Foreign Secretary', email: 'fco.correspondence@fcdo.gov.uk', initials: 'DC' },
    ]
  },
  {
    id: 'pk',
    name: 'Pakistan',
    flag: '🇵🇰',
    desc: 'Prime Minister & Foreign Ministry',
    politicians: [
      { id: 'shehbaz', name: 'Shehbaz Sharif', role: 'Prime Minister', email: 'pm@pm.gov.pk', initials: 'SS' },
      { id: 'dar', name: 'Ishaq Dar', role: 'Foreign Minister', email: 'feedback@mofa.gov.pk', initials: 'ID' },
    ]
  },
  {
    id: 'sa',
    name: 'Saudi Arabia',
    flag: '🇸🇦',
    desc: 'Crown Prince & Foreign Minister',
    politicians: [
      { id: 'mbs', name: 'Mohammed bin Salman', role: 'Crown Prince & PM', email: 'info@mofa.gov.sa', initials: 'MBS' },
      { id: 'faisal', name: 'Prince Faisal bin Farhan', role: 'Foreign Minister', email: 'info@mofa.gov.sa', initials: 'FF' },
    ]
  },
]
