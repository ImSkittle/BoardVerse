export type UnoVariant = {
  id: string
  name: string
  tagline: string
  description: string
  players: string
  badge: string
  accent: string
  features: string[]
}

export const unoVariants: UnoVariant[] = [
  {
    id: 'classic',
    name: 'UNO Classic',
    tagline: 'The original card-matching game.',
    description: 'The familiar UNO experience: match a card by colour, number, or symbol, use action cards wisely, and be the first to empty your hand.',
    players: '2–10 players',
    badge: 'Original',
    accent: 'red',
    features: ['Match by colour, number, or symbol', 'Action cards: Skip, Reverse, and Draw Two', 'Wild and Wild Draw Four cards'],
  },
  {
    id: 'flip',
    name: 'UNO Flip',
    tagline: 'Two sides. A whole new game.',
    description: 'A double-sided deck changes the game when a Flip card is played, moving everyone between the Light Side and the Dark Side.',
    players: '2–10 players',
    badge: 'Double-sided',
    accent: 'purple',
    features: ['Light Side and Dark Side', 'Flip cards switch the active side', 'Different action cards on each side'],
  },
  {
    id: 'no-mercy',
    name: 'UNO No Mercy',
    tagline: 'A tougher, more chaotic UNO.',
    description: 'A more intense UNO variant with additional high-impact cards and tougher rules. Expect bigger hands and dramatic turns.',
    players: '2–6 players',
    badge: 'Intense',
    accent: 'orange',
    features: ['More powerful action cards', 'Stacking and other special rules', 'A high card-count elimination rule'],
  },
  {
    id: 'all-wild',
    name: 'UNO All Wild',
    tagline: 'Every card is a Wild card.',
    description: 'There are no colour or number matches to worry about: every card is Wild, so the game moves quickly and unpredictably.',
    players: '2–10 players',
    badge: 'Fast-paced',
    accent: 'blue',
    features: ['Every card is a Wild card', 'Special action cards create surprises', 'Quick, easy-to-learn rounds'],
  },
]

export const otherGames = [
  { id: 'coming-soon', name: 'More games', description: 'New tabletop favourites will find a home here.', icon: '✳' },
]