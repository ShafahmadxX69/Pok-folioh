export type CardRarity = 'common' | 'uncommon' | 'rare' | 'ultra-rare' | 'crown';

export type CardElement = 'grass' | 'fire' | 'water' | 'lightning' | 'psychic' | 'metal' | 'colorless';

export interface CardAttack {
  name: string;
  damage?: string;
  cost: CardElement[];
  description: string;
}

export interface PortfolioCard {
  id: string;
  title: string;
  subtitle: string;
  category: string; // matches Category ID
  description: string;
  tag: string;
  year: string;
  rarity: CardRarity;
  element: CardElement;
  hp: number;
  stage?: string; // e.g. "Basic", "Stage 1", "Expert"
  illustrator: string;
  attacks: CardAttack[];
  weakness?: { element: CardElement; multiplier: string };
  resistance?: { element: CardElement; value: string };
  retreatCost?: number;
  skills: string[];
  technologies: string[];
  responsibilities?: string[];
  achievements?: string[];
  detailsUrl?: string;
  imageUrl?: string;
}

export interface PortfolioCategory {
  id: string;
  title: string;
  color: string;
  icon: string; // Lucide icon name
  packCode: string; // e.g., "A1-01", "A1-02"
  description: string;
  imageUrl?: string;
}

export interface PlayerProfile {
  name: string;
  title: string;
  level: number;
  exp: number;
  expMax: number;
  avatarUrl: string;
  roles: string[];
  bio: string;
  stats: {
    experienceYears: number;
    projectsCompleted: number;
    certificatesCount: number;
    achievementsCount: number;
    languageSkills: { name: string; level: string }[];
  };
}
