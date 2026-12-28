import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Box,
  Globe,
  Puzzle,
} from 'lucide-react';
import {
  DEPARTMENTS,
  HERO_HIGHLIGHTS,
  INSTITUTE,
} from '../data/instituteData';
import { GALLERY_PHOTOS, HOME_GALLERY_PREVIEW } from '../data/galleryData';
import { DepartmentVisual } from '../components/DepartmentVisual';
import { GalleryImageCard } from '../components/GalleryImageCard';
import { HeroPattern } from '../components/HeroPattern';
import { PartnersCarousel } from '../components/PartnersCarousel';
import { TestimonialSection } from '../components/TestimonialSection';
import { useSavedDepartments } from '../hooks/useSavedDepartments';

const HIGHLIGHT_ICONS = {
  peace: Globe,
  education: Puzzle,
  research: Box,
} as const;

export function HomePage() {
  const [heroFailed, setHeroFailed] = useState(false);
  const { isSaved, toggleSaved } = useSavedDepartments();

  return (
    <main className="animate-page-enter">
      {/* Royal Azure Hero Banner matching original site */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#005591] via-[#0065A8] to-[#0077BF] pb-24 pt-16 sm:pb-28 sm:pt-20 lg:pb-32 lg:pt-24">
        {!heroFailed && (
          <img
            src={INSTITUTE.heroImage}
            alt={INSTITUTE.heroImageAlt}
            referrerPolicy="no-referrer"
            onError={() => setHeroFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-24 mix-blend-luminosity"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#004A80]/92 via-[#0065A8]/80 to-[#0065A8]/55"
          aria-hidden="true"
        />
        <HeroPattern />

        <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-bold tracking-[0.16em] text-[#C4E0FF]">
              IWCPC
            </p>
            <h1 className="mt-3 font-display text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1.08] tracking-tight text-white">
              INDEPENDENT WORLD COUNCIL OF PENTECOSTAL COMMUNION
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E3F0FF] sm:text-lg">
              {INSTITUTE.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="tactile inline-flex items-center gap-2 rounded-lg bg-[#EC6A1E] px-7 py-3 text-sm font-bold text-white shadow-[0_12px_26px_-8px_rgba(236,106,30,0.65)] hover:bg-[#D45912]"
              >
                About Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/departments"
                className="tactile inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/12 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20"
              >
                All Departments
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Three Overlapping Sky-Blue Glass Highlight Cards */}
      <section className="relative z-10 mx-auto -mt-14 max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {HERO_HIGHLIGHTS.map((item) => {
            const Icon = HIGHLIGHT_ICONS[item.id];
            return (
              <div
                key={item.id}
                className="glass-sky-card tactile rounded-2xl p-6 text-center sm:p-7 hover:-translate-y-1"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/75 text-[#EC6A1E] shadow-sm">
                  <Icon className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-lg font-extrabold text-[#14263C]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#253A52]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Institute Overview Glass Panel */}
      <section className="mx-auto max-w-6xl px-6 pt-16 lg:px-8 lg:pt-20">
        <div className="glass-panel rounded-3xl p-7 sm:p-10">
          <p className="font-display text-xs font-bold tracking-[0.14em] text-[#0065A8]">
            {INSTITUTE.departmentsHeading}
          </p>
          <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <p className="text-[15px] leading-relaxed text-[#253A52] lg:col-span-9 sm:text-base">
              {INSTITUTE.departmentsIntro}
            </p>
            <div className="lg:col-span-3 lg:text-right">
              <Link
                to="/departments"
                className="tactile inline-flex items-center gap-1.5 text-sm font-bold text-[#EC6A1E] hover:text-[#D45912]"
              >
                View All Departments
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Departments Royal Blue Showcase (matching screenshot!) */}
      <section className="mx-auto max-w-6xl px-6 pt-16 lg:px-8 lg:pt-20">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0065A8] sm:text-3xl">
            CORE DEPARTMENTS
          </h2>
          <Link
            to="/departments"
            className="text-sm font-bold text-[#EC6A1E] transition-colors hover:text-[#D45912]"
          >
            Filter &amp; Search All →
          </Link>
        </div>

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#005996] via-[#0065A8] to-[#0077BF] p-5 shadow-[0_24px_56px_-20px_rgba(0,78,133,0.45)] sm:p-8 lg:p-10">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#7EC4FF]/25 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#EC6A1E]/18 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DEPARTMENTS.map((dept) => {
              const saved = isSaved(dept.id);
              return (
                <article
                  key={dept.id}
                  className="glass-dark-card group flex flex-col overflow-hidden rounded-2xl transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="relative">
                    <Link to={`/departments/${dept.slug}`} className="block">
                      <DepartmentVisual department={dept} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleSaved(dept.id)}
                      aria-label={saved ? `Remove ${dept.shortTitle} from saved` : `Save ${dept.shortTitle}`}
                      aria-pressed={saved}
                      className={`tactile absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md ${
                        saved
                          ? 'bg-[#EC6A1E] text-white shadow-md'
                          : 'bg-white/80 text-[#0065A8] hover:bg-white'
                      }`}
                    >
                      <Bookmark
                        className="h-4 w-4"
                        fill={saved ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col p-6 text-center">
                    <h3 className="font-display text-base font-bold leading-snug text-[#14263C] sm:text-[17px]">
                      <Link
                        to={`/departments/${dept.slug}`}
                        className="transition-colors hover:text-[#0065A8]"
                      >
                        {dept.title}
                      </Link>
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#42546A]">
                      {dept.excerpt}
                    </p>
                    <div className="mt-5 flex items-center justify-center gap-2.5">
                      <Link
                        to={`/departments/${dept.slug}`}
                        className="tactile inline-flex items-center justify-center rounded-lg bg-[#EC6A1E] px-5 py-2.5 text-xs font-bold text-white shadow-[0_8px_18px_-6px_rgba(236,106,30,0.65)] hover:bg-[#D45912]"
                      >
                        Learn More
                      </Link>
                      <Link
                        to={`/apply/${dept.slug}`}
                        className="tactile inline-flex items-center justify-center rounded-lg border border-[#0065A8]/25 bg-white px-5 py-2.5 text-xs font-bold text-[#0065A8] hover:bg-[#DCEBFF]/70"
                      >
                        Apply
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Infinite Auto-Scrolling Partners Carousel */}
      <PartnersCarousel />

      {/* IWCPC Photo Highlights Strip */}
      <section className="mx-auto max-w-6xl px-6 pt-16 lg:px-8 lg:pt-20">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#EC6A1E]">
              Visual Archive
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#0065A8] sm:text-3xl">
              Gallery Highlights
            </h2>
          </div>
          <Link
            to="/gallery"
            className="tactile inline-flex items-center gap-1.5 text-sm font-bold text-[#EC6A1E] hover:text-[#D45912]"
          >
            View All {GALLERY_PHOTOS.length} Photos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3">
          {HOME_GALLERY_PREVIEW.map((photo) => (
            <GalleryImageCard key={photo.id} photo={photo} to="/gallery" />
          ))}
        </div>
      </section>

      {/* Student Testimonials */}
      <TestimonialSection />
    </main>
  );
}
