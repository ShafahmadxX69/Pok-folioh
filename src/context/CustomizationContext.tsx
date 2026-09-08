import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CATEGORIES, PORTFOLIO_CARDS, PROFILE_DATA } from '../data/portfolioData';
import { ImageTransform, PlayerProfile, PortfolioCard, PortfolioCategory, UIUXLayoutConfig } from '../types';
import { audioEngine } from '../utils/audioEngine';

export interface MusicTrackConfig {
  type: 'file' | 'synth' | 'url';
  title: string;
  url?: string;
  synthStyle?: 'ambient' | 'lofi' | 'chiptune' | 'cyberpunk';
}

export const DEFAULT_IMAGE_TRANSFORM: ImageTransform = {
  x: 50,
  y: 50,
  scale: 1,
  fit: 'cover',
};

export const DEFAULT_UI_CONFIG: UIUXLayoutConfig = {
  globalScale: 100,
  fontScale: 100,
  contentWidth: 'max-w-6xl',
  borderRadius: 16,
  
  headerHeight: 60,
  headerOffsetY: 0,
  headerOpacity: 75,
  headerBlur: 12,
  
  carouselPackWidth: 240,
  carouselPackHeight: 368,
  carouselSpacing: 24,
  carouselOffsetY: 0,
  carouselTiltIntensity: 18,
  
  cardScale: 100,
  cardWidth: 288,
  cardHeight: 410,
  cardCornerRadius: 16,
  cardArtHeight: 176,
  cardTiltSens: 100,
  cardGlowStrength: 100,
  
  heroLogoScale: 100,
  heroLogoOffsetY: 0,
  heroScatterSpread: 100,
  heroCardRotation: 100,
  
  modalScale: 100,
  modalWidth: 896,
};

export function getImageTransformStyle(transform?: ImageTransform) {
  if (!transform) {
    return {
      objectPosition: '50% 50%',
      objectFit: 'cover' as const,
      transform: 'none',
    };
  }
  const { x = 50, y = 50, scale = 1, fit = 'cover' } = transform;
  return {
    objectPosition: `${x}% ${y}%`,
    objectFit: fit,
    transform: scale !== 1 ? `scale(${scale})` : undefined,
  };
}

interface CustomizationContextType {
  customAvatar: string | null;
  setCustomAvatar: (url: string | null) => void;
  avatarTransform: ImageTransform;
  setAvatarTransform: (transform: ImageTransform) => void;

  customCategoryImages: Record<string, string>;
  setCustomCategoryImage: (categoryId: string, url: string | null) => void;
  categoryTransforms: Record<string, ImageTransform>;
  setCategoryTransform: (categoryId: string, transform: ImageTransform) => void;

  customCardImages: Record<string, string>;
  setCustomCardImage: (cardId: string, url: string | null) => void;
  cardTransforms: Record<string, ImageTransform>;
  setCardTransform: (cardId: string, transform: ImageTransform) => void;

  // Cards management
  customCards: PortfolioCard[];
  addCard: (card: PortfolioCard) => void;
  updateCard: (cardId: string, updated: Partial<PortfolioCard>) => void;
  deleteCard: (cardId: string) => void;
  duplicateCard: (cardId: string) => void;
  resetCards: () => void;

  // UI/UX Live Calibration
  uiConfig: UIUXLayoutConfig;
  updateUIConfig: (updates: Partial<UIUXLayoutConfig>) => void;
  resetUIConfig: () => void;
  isLiveTunerOpen: boolean;
  setIsLiveTunerOpen: (open: boolean) => void;

  // Master Admin Authentication (Passcode: 252516)
  isAdminAuthenticated: boolean;
  setAdminAuthenticated: (auth: boolean) => void;
  verifyPassword: (code: string) => boolean;
  lockAdmin: () => void;

  customMusic: MusicTrackConfig;
  setCustomMusic: (config: MusicTrackConfig) => void;
  resetAllCustomizations: () => void;
  effectiveProfile: PlayerProfile;
  effectiveCategories: PortfolioCategory[];
  effectiveCards: PortfolioCard[];
}

const DEFAULT_MUSIC: MusicTrackConfig = {
  type: 'file',
  title: 'TCG Pocket Main Theme',
  url: '/music/BGM.mp3'
};

const CustomizationContext = createContext<CustomizationContextType | undefined>(undefined);

const STORAGE_KEY_AVATAR = 'pokefolio_custom_avatar';
const STORAGE_KEY_AVATAR_TRANSFORM = 'pokefolio_custom_avatar_transform';
const STORAGE_KEY_CATEGORIES = 'pokefolio_custom_categories';
const STORAGE_KEY_CATEGORIES_TRANSFORM = 'pokefolio_custom_categories_transform';
const STORAGE_KEY_CARDS = 'pokefolio_custom_cards';
const STORAGE_KEY_CARDS_TRANSFORM = 'pokefolio_custom_cards_transform';
const STORAGE_KEY_CARDS_LIST = 'pokefolio_custom_cards_list';
const STORAGE_KEY_UI_CONFIG = 'pokefolio_ui_layout_config';
const STORAGE_KEY_MUSIC = 'pokefolio_custom_music';
const SESSION_KEY_ADMIN_AUTH = 'pokefolio_admin_god_hand_auth';

export function CustomizationProvider({ children }: { children: ReactNode }) {
  // Avatar
  const [customAvatar, setCustomAvatarState] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_AVATAR) || null;
    } catch {
      return null;
    }
  });

  const [avatarTransform, setAvatarTransformState] = useState<ImageTransform>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_AVATAR_TRANSFORM);
      return saved ? JSON.parse(saved) : DEFAULT_IMAGE_TRANSFORM;
    } catch {
      return DEFAULT_IMAGE_TRANSFORM;
    }
  });

  // Category images & transforms
  const [customCategoryImages, setCustomCategoryImagesState] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CATEGORIES);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [categoryTransforms, setCategoryTransformsState] = useState<Record<string, ImageTransform>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CATEGORIES_TRANSFORM);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Card images & transforms
  const [customCardImages, setCustomCardImagesState] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CARDS);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [cardTransforms, setCardTransformsState] = useState<Record<string, ImageTransform>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CARDS_TRANSFORM);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Full Cards List (Allows adding, editing, deleting cards)
  const [customCards, setCustomCardsState] = useState<PortfolioCard[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CARDS_LIST);
      return saved ? JSON.parse(saved) : PORTFOLIO_CARDS;
    } catch {
      return PORTFOLIO_CARDS;
    }
  });

  // UI/UX Layout Config
  const [uiConfig, setUiConfigState] = useState<UIUXLayoutConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_UI_CONFIG);
      return saved ? { ...DEFAULT_UI_CONFIG, ...JSON.parse(saved) } : DEFAULT_UI_CONFIG;
    } catch {
      return DEFAULT_UI_CONFIG;
    }
  });

  const [isLiveTunerOpen, setIsLiveTunerOpen] = useState(false);

  // Master Admin Authentication State (Passcode: 252516)
  const [isAdminAuthenticated, setIsAdminAuthenticatedState] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY_ADMIN_AUTH) === 'true';
    } catch {
      return false;
    }
  });

  const setAdminAuthenticated = (authenticated: boolean) => {
    setIsAdminAuthenticatedState(authenticated);
    try {
      if (authenticated) {
        sessionStorage.setItem(SESSION_KEY_ADMIN_AUTH, 'true');
      } else {
        sessionStorage.removeItem(SESSION_KEY_ADMIN_AUTH);
      }
    } catch {
      // Ignore storage errors in restricted context
    }
  };

  const verifyPassword = (code: string): boolean => {
    return code.trim() === '252516';
  };

  const lockAdmin = () => {
    setAdminAuthenticated(false);
    setIsLiveTunerOpen(false);
    audioEngine.playTap();
  };

  // Music
  const [customMusic, setCustomMusicState] = useState<MusicTrackConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_MUSIC);
      return saved ? JSON.parse(saved) : DEFAULT_MUSIC;
    } catch {
      return DEFAULT_MUSIC;
    }
  });

  const setCustomAvatar = (url: string | null) => {
    setCustomAvatarState(url);
    try {
      if (url) {
        localStorage.setItem(STORAGE_KEY_AVATAR, url);
      } else {
        localStorage.removeItem(STORAGE_KEY_AVATAR);
      }
    } catch (e) {
      console.warn('Could not save avatar to localStorage', e);
    }
  };

  const setAvatarTransform = (transform: ImageTransform) => {
    setAvatarTransformState(transform);
    try {
      localStorage.setItem(STORAGE_KEY_AVATAR_TRANSFORM, JSON.stringify(transform));
    } catch (e) {
      console.warn('Could not save avatar transform to localStorage', e);
    }
  };

  const setCustomCategoryImage = (categoryId: string, url: string | null) => {
    setCustomCategoryImagesState(prev => {
      const next = { ...prev };
      if (url) {
        next[categoryId] = url;
      } else {
        delete next[categoryId];
      }
      try {
        localStorage.setItem(STORAGE_KEY_CATEGORIES, JSON.stringify(next));
      } catch (e) {
        console.warn('Could not save category image to localStorage', e);
      }
      return next;
    });
  };

  const setCategoryTransform = (categoryId: string, transform: ImageTransform) => {
    setCategoryTransformsState(prev => {
      const next = { ...prev, [categoryId]: transform };
      try {
        localStorage.setItem(STORAGE_KEY_CATEGORIES_TRANSFORM, JSON.stringify(next));
      } catch (e) {
        console.warn('Could not save category transform to localStorage', e);
      }
      return next;
    });
  };

  const setCustomCardImage = (cardId: string, url: string | null) => {
    setCustomCardImagesState(prev => {
      const next = { ...prev };
      if (url) {
        next[cardId] = url;
      } else {
        delete next[cardId];
      }
      try {
        localStorage.setItem(STORAGE_KEY_CARDS, JSON.stringify(next));
      } catch (e) {
        console.warn('Could not save card image to localStorage', e);
      }
      return next;
    });
  };

  const setCardTransform = (cardId: string, transform: ImageTransform) => {
    setCardTransformsState(prev => {
      const next = { ...prev, [cardId]: transform };
      try {
        localStorage.setItem(STORAGE_KEY_CARDS_TRANSFORM, JSON.stringify(next));
      } catch (e) {
        console.warn('Could not save card transform to localStorage', e);
      }
      return next;
    });
  };

  // Card Management Operations
  const addCard = (newCard: PortfolioCard) => {
    setCustomCardsState(prev => {
      const next = [newCard, ...prev];
      try {
        localStorage.setItem(STORAGE_KEY_CARDS_LIST, JSON.stringify(next));
      } catch (e) {
        console.warn('Could not save cards list to localStorage', e);
      }
      return next;
    });
  };

  const updateCard = (cardId: string, updated: Partial<PortfolioCard>) => {
    setCustomCardsState(prev => {
      const next = prev.map(c => (c.id === cardId ? { ...c, ...updated } : c));
      try {
        localStorage.setItem(STORAGE_KEY_CARDS_LIST, JSON.stringify(next));
      } catch (e) {
        console.warn('Could not save cards list to localStorage', e);
      }
      return next;
    });
  };

  const deleteCard = (cardId: string) => {
    setCustomCardsState(prev => {
      const next = prev.filter(c => c.id !== cardId);
      try {
        localStorage.setItem(STORAGE_KEY_CARDS_LIST, JSON.stringify(next));
      } catch (e) {
        console.warn('Could not save cards list to localStorage', e);
      }
      return next;
    });
  };

  const duplicateCard = (cardId: string) => {
    const existing = customCards.find(c => c.id === cardId);
    if (!existing) return;
    const cloned: PortfolioCard = {
      ...existing,
      id: `${existing.id}-copy-${Date.now().toString().slice(-4)}`,
      title: `${existing.title} (Copy)`,
    };
    addCard(cloned);
  };

  const resetCards = () => {
    setCustomCardsState(PORTFOLIO_CARDS);
    try {
      localStorage.removeItem(STORAGE_KEY_CARDS_LIST);
    } catch (e) {
      console.warn('Could not clear cards list in localStorage', e);
    }
  };

  // UI/UX Config Operations
  const updateUIConfig = (updates: Partial<UIUXLayoutConfig>) => {
    setUiConfigState(prev => {
      const next = { ...prev, ...updates };
      try {
        localStorage.setItem(STORAGE_KEY_UI_CONFIG, JSON.stringify(next));
      } catch (e) {
        console.warn('Could not save UI config to localStorage', e);
      }
      return next;
    });
  };

  const resetUIConfig = () => {
    setUiConfigState(DEFAULT_UI_CONFIG);
    try {
      localStorage.removeItem(STORAGE_KEY_UI_CONFIG);
    } catch (e) {
      console.warn('Could not reset UI config in localStorage', e);
    }
  };

  const setCustomMusic = (config: MusicTrackConfig) => {
    setCustomMusicState(config);
    try {
      localStorage.setItem(STORAGE_KEY_MUSIC, JSON.stringify(config));
    } catch (e) {
      console.warn('Could not save music config to localStorage', e);
    }

    // Immediately trigger audioEngine update
    if (config.type === 'synth' && config.synthStyle) {
      audioEngine.setSynthBgm(config.synthStyle, config.title);
    } else if (config.url) {
      audioEngine.setCustomAudioTrack(config.url, config.title);
    }
  };

  const resetAllCustomizations = () => {
    setCustomAvatarState(null);
    setAvatarTransformState(DEFAULT_IMAGE_TRANSFORM);
    setCustomCategoryImagesState({});
    setCategoryTransformsState({});
    setCustomCardImagesState({});
    setCardTransformsState({});
    setCustomCardsState(PORTFOLIO_CARDS);
    setUiConfigState(DEFAULT_UI_CONFIG);
    setCustomMusicState(DEFAULT_MUSIC);

    try {
      localStorage.removeItem(STORAGE_KEY_AVATAR);
      localStorage.removeItem(STORAGE_KEY_AVATAR_TRANSFORM);
      localStorage.removeItem(STORAGE_KEY_CATEGORIES);
      localStorage.removeItem(STORAGE_KEY_CATEGORIES_TRANSFORM);
      localStorage.removeItem(STORAGE_KEY_CARDS);
      localStorage.removeItem(STORAGE_KEY_CARDS_TRANSFORM);
      localStorage.removeItem(STORAGE_KEY_CARDS_LIST);
      localStorage.removeItem(STORAGE_KEY_UI_CONFIG);
      localStorage.removeItem(STORAGE_KEY_MUSIC);
    } catch (e) {
      console.warn('Could not clear localStorage', e);
    }

    audioEngine.resetDefaultMusic();
  };

  // Synchronize initial music state with audioEngine if different from default
  useEffect(() => {
    if (customMusic.type === 'synth' && customMusic.synthStyle) {
      audioEngine.setSynthBgm(customMusic.synthStyle, customMusic.title);
    } else if (customMusic.url && customMusic.url !== '/music/BGM.mp3') {
      audioEngine.setCustomAudioTrack(customMusic.url, customMusic.title);
    }
  }, []);

  const effectiveProfile: PlayerProfile = {
    ...PROFILE_DATA,
    avatarUrl: customAvatar || PROFILE_DATA.avatarUrl
  };

  const effectiveCategories: PortfolioCategory[] = CATEGORIES.map(cat => ({
    ...cat,
    imageUrl: customCategoryImages[cat.id] !== undefined ? customCategoryImages[cat.id] : cat.imageUrl
  }));

  const effectiveCards: PortfolioCard[] = customCards.map(card => ({
    ...card,
    imageUrl: customCardImages[card.id] !== undefined ? customCardImages[card.id] : card.imageUrl,
    imageTransform: cardTransforms[card.id] || card.imageTransform || DEFAULT_IMAGE_TRANSFORM
  }));

  return (
    <CustomizationContext.Provider
      value={{
        customAvatar,
        setCustomAvatar,
        avatarTransform,
        setAvatarTransform,
        customCategoryImages,
        setCustomCategoryImage,
        categoryTransforms,
        setCategoryTransform,
        customCardImages,
        setCustomCardImage,
        cardTransforms,
        setCardTransform,
        customCards,
        addCard,
        updateCard,
        deleteCard,
        duplicateCard,
        resetCards,
        uiConfig,
        updateUIConfig,
        resetUIConfig,
        isLiveTunerOpen,
        setIsLiveTunerOpen,
        isAdminAuthenticated,
        setAdminAuthenticated,
        verifyPassword,
        lockAdmin,
        customMusic,
        setCustomMusic,
        resetAllCustomizations,
        effectiveProfile,
        effectiveCategories,
        effectiveCards
      }}
    >
      {children}
    </CustomizationContext.Provider>
  );
}

export function useCustomization() {
  const context = useContext(CustomizationContext);
  if (!context) {
    throw new Error('useCustomization must be used within a CustomizationProvider');
  }
  return context;
}
