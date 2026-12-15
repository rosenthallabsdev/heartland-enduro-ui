export type Race = {
  name: string
  date: string
  location: string
  stages: number
  status: 'Registration open' | 'Coming soon' | 'Registration closed'
}

export const races: Race[] = [
  {
    name: 'King Kong Krusher',
    date: 'May 1-2, 2026',
    location: 'Crescent, IA',
    stages: 5,
    status: 'Registration open',
  },
  {
    name: 'Ridge Runner',
    date: 'May 23, 2026',
    location: 'Lake Ozark, MO',
    stages: 6,
    status: 'Registration open',
  },
  {
    name: 'Loess Hills Classic',
    date: 'July 11, 2026',
    location: 'Harrison County, IA',
    stages: 5,
    status: 'Coming soon',
  },
  {
    name: 'River Bluff Rally',
    date: 'August 22, 2026',
    location: 'Perry, KS',
    stages: 6,
    status: 'Coming soon',
  },
  {
    name: 'Heartland Finale',
    date: 'October 3, 2026',
    location: 'Brown County, NE',
    stages: 7,
    status: 'Coming soon',
  },
]

export const raceResults = [
  { place: 1, rider: 'Maya Thompson', category: 'Pro Women', time: '31:42.8' },
  { place: 2, rider: 'Elena Torres', category: 'Pro Women', time: '32:05.1' },
  { place: 3, rider: 'Samira Cole', category: 'Pro Women', time: '32:18.6' },
  { place: 4, rider: 'Nina Patel', category: 'Pro Women', time: '33:01.3' },
]

export const standings = [
  { place: 1, rider: 'Cole Winters', category: 'Pro Men', points: 498 },
  { place: 2, rider: 'Eli Mercer', category: 'Pro Men', points: 472 },
  { place: 3, rider: 'Jordan Blake', category: 'Pro Men', points: 455 },
  { place: 4, rider: 'Theo Grant', category: 'Pro Men', points: 421 },
]

export const categories = [
  {
    name: 'Pro',
    description: 'Elite racers competing for series points and the overall title.',
    ages: '18+',
  },
  {
    name: 'Expert',
    description: 'Fast, experienced riders ready for technical terrain and long stages.',
    ages: '18+',
  },
  {
    name: 'Sport',
    description: 'Our most popular category for confident trail riders.',
    ages: '18+',
  },
  {
    name: 'Junior',
    description: 'A welcoming category for developing racers aged 14-17.',
    ages: '14-17',
  },
]

export const sponsors = [
  { name: 'Trailforge', type: 'Title partner', color: 'bg-emerald-500' },
  { name: 'North Ridge', type: 'Bike partner', color: 'bg-orange-500' },
  { name: 'Highline Coffee', type: 'Community partner', color: 'bg-amber-500' },
  { name: 'Rally Nutrition', type: 'Fuel partner', color: 'bg-lime-500' },
]
