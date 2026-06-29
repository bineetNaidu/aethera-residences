// config/assets.ts
export interface BackdropAsset {
    id: string;
    videoUrl: string;
    fallbackImage: string;
  }
  
  export const HERO_BACKDROP_ASSET: BackdropAsset = {
    id: 'hero-cinematic-01',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    fallbackImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1920',
  };
  
  export const NAVIGATION_LINKS = [
    { label: 'The Concept', href: '#concept' },
    { label: 'Residences', href: '#residences' },
    { label: 'Architects', href: '#architects' },
    { label: 'Immersive Portal', href: '#portal' },
    { label: 'Inquire', href: '#inquire' },
  ];