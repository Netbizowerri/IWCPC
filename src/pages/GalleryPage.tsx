import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  type GalleryCategory,
} from '../data/galleryData';
import { GalleryImageCard } from '../components/GalleryImageCard';

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === selectedCategory);
  }, [selectedCategory]);

  const activePhoto =
    lightboxIndex !== null ? visiblePhotos[lightboxIndex] ?? null : null;

  const goPrev = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null) return null;
      return (current - 1 + visiblePhotos.length) % visiblePhotos.length;
    });
  }, [visiblePhotos.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null) return null;
      return (current + 1) % visiblePhotos.length;
    });
  }, [visiblePhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, goPrev, goNext]);

  function handleCategoryChange(category: GalleryCategory) {
    setSelectedCategory(category);
    setLightboxIndex(null);
  }

  return (
    <main className="animate-page-enter">
      {/* Azure Header */}
      <section className="bg-gradient-to-br from-[#005591] via-[#0065A8] to-[#0E7AC4] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-6xl px-6 text-center lg:px-8">
          <p className="font-display text-xs font-bold tracking-[0.16em] text-[#C4E0FF]">
            IWCPC Visual Archive
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Photo Gallery
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#E3F0FF] sm:text-base">
            Moments from summits, fellowship gatherings, community outreach, and
            activities across the Independent World Council of Pentecostal
            Communion.
          </p>
        </div>
      </section>

      {/* Filter Bar + Grid */}
      <section className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:px-6">
          <div
            role="group"
            aria-label="Filter gallery photos"
            className="flex flex-wrap items-center gap-1.5"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`tactile rounded-lg px-3.5 py-2 text-xs font-bold whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0065A8] text-white shadow-sm'
                      : 'text-[#14263C] hover:bg-white/75'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <p className="text-xs font-bold tabular-nums text-[#0065A8] whitespace-nowrap">
            {visiblePhotos.length} Photos
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {visiblePhotos.map((photo, idx) => (
            <GalleryImageCard
              key={photo.id}
              photo={photo}
              onClick={() => setLightboxIndex(idx)}
            />
          ))}
        </div>
      </section>

      {/* Fullscreen Glass Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#001D36]/90 p-4 backdrop-blur-xl sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/25 bg-[#042442]/80 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lightbox Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/15 px-5 py-3.5 text-white">
              <div className="min-w-0">
                <p className="font-display text-sm font-bold truncate">
                  {activePhoto.title}
                </p>
                <p className="text-xs text-[#C4E0FF]">
                  {activePhoto.category} ·{' '}
                  <span className="tabular-nums">
                    {lightboxIndex + 1} / {visiblePhotos.length}
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activePhoto.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open full-size image in new tab"
                  className="tactile inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/12 text-white hover:bg-white/22"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="tactile inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#EC6A1E] text-white hover:bg-[#D45912]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Image Stage */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-black/30 p-3 sm:p-5">
              <img
                src={activePhoto.url}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[74vh] w-auto max-w-full rounded-xl object-contain"
              />

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous photo"
                    className="tactile absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/18 text-white backdrop-blur-md hover:bg-white/30"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next photo"
                    className="tactile absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/18 text-white backdrop-blur-md hover:bg-white/30"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
