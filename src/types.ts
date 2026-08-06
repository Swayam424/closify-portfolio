export interface BannerData {
  mainTitlePart1: string;
  mainTitlePart2Prefix: string;
  mainTitlePart2Suffix: string;
  subtitle: string;
  cards: {
    card1: {
      gaugePercentage: number;
      searchPlaceholder: string;
      title: string;
      description: string;
    };
    card2: {
      title: string;
      description: string;
    };
    card3: {
      priorityCount: string;
      title: string;
      description: string;
    };
  };
}

export type ColorTheme = 'emerald' | 'monochrome' | 'pure-white';

export interface BannerSettings {
  theme: ColorTheme;
  showBorderGlow: boolean;
  aspectRatio: 'banner' | 'card' | 'auto';
  zoomLevel: number;
}
