// config/assets.ts
export interface BackdropAsset {
    id: string;
    videoUrl: string;
    fallbackImage: string;
  }
  
  export const HERO_BACKDROP_ASSET: BackdropAsset = {
    id: 'hero-cinematic-01',
    videoUrl: '/assets/hero-vid.mp4',
    fallbackImage: '/assets/hero-bg.jpg',
  };
  
  export const NAVIGATION_LINKS = [
    { label: 'The Concept', href: '#concept' },
    { label: 'Residences', href: '#residences' },
    { label: 'Architects', href: '#architects' },
    { label: 'Immersive Portal', href: '#portal' },
    { label: 'Inquire', href: '#inquire' },
  ];