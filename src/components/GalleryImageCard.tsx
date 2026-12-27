import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Image as ImageIcon } from 'lucide-react';
import type { GalleryPhoto } from '../data/galleryData';

interface GalleryImageCardProps {
  photo: GalleryPhoto;
  onClick?: () => void;
  to?: string;
  aspectClassName?: string;
}

export function GalleryImageCard({
  photo,
  onClick,
  to,
  aspectClassName = 'aspect-[4/3]',
}: GalleryImageCardProps) {
  const [failed, setFailed] = useState(false);

  const inner = (
    <div
      className={`relative w-full overflow-hidden rounded-xl bg-[#DCEBFF] ${aspectClassName}`}
    >
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#DCEBFF] to-[#B9D8FF] p-4 text-center text-[#0065A8]">
          <ImageIcon className="h-6 w-6 opacity-75" aria-hidden="true" />
          <span className="text-xs font-semibold">{photo.title}</span>
        </div>
      ) : (
        <img
          src={photo.url}
          alt={photo.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#00325A]/80 via-[#00325A]/20 to-transparent px-3 pb-2.5 pt-8 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        <p className="text-xs font-semibold text-white">{photo.title}</p>
        <p className="text-[11px] text-[#DCEBFF]">{photo.category}</p>
      </div>
    </div>
  );

  const sharedClassName =
    'glass-panel tactile group relative block w-full overflow-hidden rounded-2xl p-1.5 text-left focus-visible:outline-2 focus-visible:outline-[#0065A8]';

  if (to) {
    return (
      <Link to={to} className={sharedClassName}>
        {inner}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={sharedClassName}>
      {inner}
    </button>
  );
}
