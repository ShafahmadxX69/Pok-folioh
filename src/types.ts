export type CardRarity = 'common' | 'uncommon' | 'rare' | 'ultra-rare' | 'crown';

export type CardElement = 'grass' | 'fire' | 'water' | 'lightning' | 'psychic' | 'metal' | 'colorless';

export interface CardAttack {
  name: string;
  damage?: string;
  cost: CardElement[];
  description: string;
}

export interface ImageTransform {
  x: number; // 0 to 100 (%)
  y: number; // 0 to 100 (%)
  scale: number; // 0.5 to 2.5
  fit?: 'cover' | 'contain' | 'fill';
}

export interface UIUXLayoutConfig {
  globalScale: number; // 75 to 135 (%)
  fontScale: number; // 85 to 130 (%)
  contentWidth: 'max-w-5xl' | 'max-w-6xl' | 'max-w-7xl' | 'max-w-full';
  borderRadius: number; // 0 to 32 (px)
  
  headerHeight: number; // 48 to 84 (px)
  headerOffsetY: number; // -30 to 30 (px)
  headerOpacity: number; // 40 to 100 (%)
  headerBlur: number; // 0 to 24 (px)
  
  carouselPackWidth: number; // 180 to 340 (px)
  carouselPackHeight: number; // 260 to 480 (px)
  carouselSpacing: number; // 12 to 48 (px)
  carouselOffsetY: number; // -80 to 80 (px)
  carouselTiltIntensity: number; // 0 to 35 (deg)
  
  cardScale: number; // 75 to 135 (%)
  cardWidth: number; // 220 to 360 (px)
  cardHeight: number; // 340 to 520 (px)
  cardCornerRadius: number; // 8 to 36 (px)
  cardArtHeight: number; // 120 to 240 (px)
  cardTiltSens: number; // 0 to 200 (%)
  cardGlowStrength: number; // 0 to 200 (%)
  
  heroLogoScale: number; // 70 to 150 (%)
  heroLogoOffsetY: number; // -60 to 60 (px)
  heroScatterSpread: number; // 50 to 180 (%)
  heroCardRotation: number; // 0 to 200 (%)
  
  modalScale: number; // 80 to 125 (%)
  modalWidth: number; // 650 to 1100 (px)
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
  imageTransform?: ImageTransform;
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
