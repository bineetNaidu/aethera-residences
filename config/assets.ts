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


export interface PanoramicVolume {
  id: string;
  imageSrc: string;
  headline: string;
  specCode: string;
  coordinates: string;
  narrative: string;
}

export const MOUNT_VOLUME_DATA: PanoramicVolume[] = [
  {
    id: '01',
    imageSrc: '/assets/VOL_PRM_01.jpg',
    headline: 'THE ATRIUM',
    specCode: 'VOL_PRM_01',
    coordinates: 'LOC // 24.851.N',
    narrative: 'Raw poured concrete slabs intersected by sharp linear light matrices.'
  },
  {
    id: '02',
    imageSrc: '/assets/VOL_PRM_02.jpg',
    headline: 'CLIFFSHELL',
    specCode: 'VOL_PRM_02',
    coordinates: 'LOC // 24.853.N',
    narrative: 'A defensive brutalist structure carved out of dark volcanic obsidian layers.'
  },
  {
    id: '03',
    imageSrc: '/assets/VOL_PRM_03.jpg',
    headline: 'HORIZON',
    specCode: 'VOL_PRM_03',
    coordinates: 'LOC // 24.859.N',
    narrative: 'Continuous horizontal infinity profiles merging directly into twilight waves.'
  }
];