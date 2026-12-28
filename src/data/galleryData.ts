export type GalleryCategory =
  | 'All'
  | 'Featured'
  | 'Summit & Events'
  | 'Fellowship'
  | 'Outreach'
  | 'Archive';

export interface GalleryPhoto {
  id: string;
  index: number;
  url: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  alt: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Featured',
  'Summit & Events',
  'Fellowship',
  'Outreach',
  'Archive',
];

const RAW_PHOTOS: { url: string; category: Exclude<GalleryCategory, 'All'> }[] = [
  // Gallery Highlights (Home Page Featured 6)
  { url: 'https://i.ibb.co/GQCznqST/Whats-App-Image-2026-12-27-at-12-06-14-PM-1.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/qYn3X2fx/Whats-App-Image-2026-12-27-at-12-06-14-PM-2.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/ch4TL3FZ/Whats-App-Image-2026-12-27-at-12-06-15-PM-1.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/bMKLhft1/Whats-App-Image-2026-12-27-at-12-06-12-PM.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/fzJdrZCM/Whats-App-Image-2026-12-27-at-12-06-12-PM.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/svJnZjKZ/Whats-App-Image-2026-12-27-at-12-06-10-PM.jpg', category: 'Featured' },

  // Previous Featured Batch (12:05:36 – 12:05:50)
  { url: 'https://i.ibb.co/bgFZ2p2V/Whats-App-Image-2026-12-27-at-12-05-36-PM-1.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/HfjJb1m1/Whats-App-Image-2026-12-27-at-12-05-36-PM.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/DH3c0VMZ/Whats-App-Image-2026-12-27-at-12-05-37-PM-1.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/xq4f16Bk/Whats-App-Image-2026-12-27-at-12-05-37-PM.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/twkQmDCg/Whats-App-Image-2026-12-27-at-12-05-38-PM.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/8ggL5G4j/Whats-App-Image-2026-12-27-at-12-05-40-PM.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/BKcNRWwP/Whats-App-Image-2026-12-27-at-12-05-42-PM-1.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/RTZPqDbm/Whats-App-Image-2026-12-27-at-12-05-42-PM.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/V0GcdkWC/Whats-App-Image-2026-12-27-at-12-05-43-PM.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/Cpn877L3/Whats-App-Image-2026-12-27-at-12-05-48-PM-1.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/LDK2LqHr/Whats-App-Image-2026-12-27-at-12-05-48-PM.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/XxjpDqkh/Whats-App-Image-2026-12-27-at-12-05-50-PM.jpg', category: 'Featured' },

  // Group 1 (12:06:14 – 12:06:16) — Featured
  { url: 'https://i.ibb.co/Gv3y00MN/Whats-App-Image-2026-12-27-at-12-06-14-PM-1.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/6cgBqVVn/Whats-App-Image-2026-12-27-at-12-06-14-PM-2.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/7dF4PG96/Whats-App-Image-2026-12-27-at-12-06-14-PM-3.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/TBdKsXWX/Whats-App-Image-2026-12-27-at-12-06-14-PM.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/1YGFwgWd/Whats-App-Image-2026-12-27-at-12-06-15-PM-1.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/cSVdwGkb/Whats-App-Image-2026-12-27-at-12-06-15-PM-2.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/FLxNnqQc/Whats-App-Image-2026-12-27-at-12-06-15-PM-3.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/HTHXNP9T/Whats-App-Image-2026-12-27-at-12-06-15-PM-4.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/VWSs2pQ4/Whats-App-Image-2026-12-27-at-12-06-15-PM.jpg', category: 'Featured' },
  { url: 'https://i.ibb.co/9kkvGmrL/Whats-App-Image-2026-12-27-at-12-06-16-PM.jpg', category: 'Featured' },

  // Group 2 (12:06:12 – 12:06:14) — Summit & Events
  { url: 'https://i.ibb.co/20rcXXhg/Whats-App-Image-2026-12-27-at-12-06-13-PM-1.jpg', category: 'Summit & Events' },
  { url: 'https://i.ibb.co/0RKtCj8Q/Whats-App-Image-2026-12-27-at-12-06-13-PM-2.jpg', category: 'Summit & Events' },
  { url: 'https://i.ibb.co/zTJsjk8D/Whats-App-Image-2026-12-27-at-12-06-13-PM-3.jpg', category: 'Summit & Events' },
  { url: 'https://i.ibb.co/DPgFpnQ9/Whats-App-Image-2026-12-27-at-12-06-13-PM-4.jpg', category: 'Summit & Events' },
  { url: 'https://i.ibb.co/4Rd6G4pB/Whats-App-Image-2026-12-27-at-12-06-13-PM.jpg', category: 'Summit & Events' },
  { url: 'https://i.ibb.co/wZXYxHR2/Whats-App-Image-2026-12-27-at-12-06-14-PM.jpg', category: 'Summit & Events' },
  { url: 'https://i.ibb.co/qMFLXxDd/Whats-App-Image-2026-12-27-at-12-06-12-PM.jpg', category: 'Summit & Events' },

  // Group 3 (12:06:11 – 12:06:12) — Fellowship (deduplicated jZ4hxmfJ)
  { url: 'https://i.ibb.co/fGTTrysQ/Whats-App-Image-2026-12-27-at-12-06-11-PM-1.jpg', category: 'Fellowship' },
  { url: 'https://i.ibb.co/FL2rvQsy/Whats-App-Image-2026-12-27-at-12-06-11-PM-2.jpg', category: 'Fellowship' },
  { url: 'https://i.ibb.co/0p22Fpr7/Whats-App-Image-2026-12-27-at-12-06-11-PM-3.jpg', category: 'Fellowship' },
  { url: 'https://i.ibb.co/xqMShWyR/Whats-App-Image-2026-12-27-at-12-06-11-PM.jpg', category: 'Fellowship' },
  { url: 'https://i.ibb.co/jZ4hxmfJ/Whats-App-Image-2026-12-27-at-12-06-12-PM-1.jpg', category: 'Fellowship' },
  { url: 'https://i.ibb.co/wZXchLJN/Whats-App-Image-2026-12-27-at-12-06-12-PM-2.jpg', category: 'Fellowship' },
  { url: 'https://i.ibb.co/P3tFSTK/Whats-App-Image-2026-12-27-at-12-06-12-PM.jpg', category: 'Fellowship' },

  // Group 4 (12:06:10 – 12:06:11) — Outreach (deduplicated repeated batch)
  { url: 'https://i.ibb.co/J9QcSSL/Whats-App-Image-2026-12-27-at-12-06-10-PM-1.jpg', category: 'Outreach' },
  { url: 'https://i.ibb.co/21FhpXSv/Whats-App-Image-2026-12-27-at-12-06-10-PM-2.jpg', category: 'Outreach' },
  { url: 'https://i.ibb.co/Hmq7tX7/Whats-App-Image-2026-12-27-at-12-06-10-PM-3.jpg', category: 'Outreach' },
  { url: 'https://i.ibb.co/3Y0YkmVr/Whats-App-Image-2026-12-27-at-12-06-10-PM.jpg', category: 'Outreach' },
  { url: 'https://i.ibb.co/ZR2D41hY/Whats-App-Image-2026-12-27-at-12-06-11-PM-1.jpg', category: 'Outreach' },
  { url: 'https://i.ibb.co/pvzpmQf1/Whats-App-Image-2026-12-27-at-12-06-11-PM.jpg', category: 'Outreach' },

  // Group 5 (12:06:09 – 12:06:10) — Archive
  { url: 'https://i.ibb.co/jkgkp06F/Whats-App-Image-2026-12-27-at-12-06-09-PM-3.jpg', category: 'Archive' },
  { url: 'https://i.ibb.co/wr7pC6HX/Whats-App-Image-2026-12-27-at-12-06-09-PM-4.jpg', category: 'Archive' },
  { url: 'https://i.ibb.co/HTQZjL8C/Whats-App-Image-2026-12-27-at-12-06-10-PM.jpg', category: 'Archive' },
  { url: 'https://i.ibb.co/60sZw3jz/Whats-App-Image-2026-12-27-at-12-06-09-PM-1.jpg', category: 'Archive' },
  { url: 'https://i.ibb.co/TnjDJ4R/Whats-App-Image-2026-12-27-at-12-06-09-PM-2.jpg', category: 'Archive' },
  { url: 'https://i.ibb.co/TDLLmKnQ/Whats-App-Image-2026-12-27-at-12-06-09-PM.jpg', category: 'Archive' },

  // Group 6 (12:05:54 – 12:05:57) — Archive
  { url: 'https://i.ibb.co/99BsLkCt/Whats-App-Image-2026-12-27-at-12-05-55-PM-1.jpg', category: 'Archive' },
  { url: 'https://i.ibb.co/9HpkQTbx/Whats-App-Image-2026-12-27-at-12-05-55-PM-2.jpg', category: 'Archive' },
  { url: 'https://i.ibb.co/9kB6rJzd/Whats-App-Image-2026-12-27-at-12-05-55-PM.jpg', category: 'Archive' },
  { url: 'https://i.ibb.co/zVtpryhV/Whats-App-Image-2026-12-27-at-12-05-56-PM-1.jpg', category: 'Archive' },
  { url: 'https://i.ibb.co/QjdpVybT/Whats-App-Image-2026-12-27-at-12-05-56-PM-2.jpg', category: 'Archive' },
  { url: 'https://i.ibb.co/spy5XCRp/Whats-App-Image-2026-12-27-at-12-05-56-PM.jpg', category: 'Archive' },
  { url: 'https://i.ibb.co/dJm9gpTS/Whats-App-Image-2026-12-27-at-12-05-57-PM.jpg', category: 'Archive' },
  { url: 'https://i.ibb.co/j9rH77Sd/Whats-App-Image-2026-12-27-at-12-05-54-PM-1.jpg', category: 'Archive' },
  { url: 'https://i.ibb.co/pFc4PDd/Whats-App-Image-2026-12-27-at-12-05-54-PM.jpg', category: 'Archive' },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = RAW_PHOTOS.map((item, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  return {
    id: `photo-${num}`,
    index: idx + 1,
    url: item.url,
    category: item.category,
    title: `IWCPC Gallery ${num}`,
    alt: `IWCPC ${item.category} photograph ${num}`,
  };
});

/** Curated 6 Gallery Highlights displayed on the Home page */
export const HOME_GALLERY_PREVIEW: GalleryPhoto[] = GALLERY_PHOTOS.slice(0, 6);

/** Curated selection for the About page World Peace Summit & Fellowship strip */
export const ABOUT_SUMMIT_PHOTOS: GalleryPhoto[] = [
  GALLERY_PHOTOS[19],
  GALLERY_PHOTOS[22],
  GALLERY_PHOTOS[29],
  GALLERY_PHOTOS[32],
  GALLERY_PHOTOS[37],
  GALLERY_PHOTOS[43],
];
