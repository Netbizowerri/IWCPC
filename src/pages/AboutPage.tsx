import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import {
  BOARD_MEMBERS,
  CHARTER_PILLARS,
  INSTITUTE,
  MEMBER_BENEFITS_GROUPS,
  MEMBERSHIP_REQUIREMENTS,
  SUMMIT_DETAILS,
} from '../data/instituteData';
import { ABOUT_SUMMIT_PHOTOS } from '../data/galleryData';
import { GalleryImageCard } from '../components/GalleryImageCard';

type CharterTab = 'benefits' | 'requirements';

export function AboutPage() {
  const [activeTab, setActiveTab] = useState<CharterTab>('benefits');

  return (
    <main className="animate-page-enter">
      {/* Azure ABOUT US Banner matching screenshot */}
      <section className="bg-gradient-to-br from-[#005591] via-[#0065A8] to-[#0E7AC4] pb-24 pt-16 text-white lg:pb-28 lg:pt-20">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            ABOUT US
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#E3F0FF] sm:text-base">
            {INSTITUTE.aboutHeroCopy}
          </p>
        </div>
      </section>

      {/* Overlapping OUR STORY Glass Card */}
      <section className="relative z-10 mx-auto -mt-14 max-w-4xl px-6 lg:px-8">
        <div className="glass-dark-card rounded-3xl p-7 sm:p-10">
          <h2 className="font-display text-sm font-extrabold tracking-[0.12em] text-[#0065A8]">
            OUR STORY
          </h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#14263C] sm:text-base">
            {INSTITUTE.ourStory.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision, Aims, Mantra, Acronym */}
      <section className="mx-auto max-w-6xl px-6 pt-16 lg:px-8 lg:pt-20">
        <div className="text-center">
          <p className="text-xs font-bold tracking-[0.14em] text-[#EC6A1E]">
            Foundational Charter
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0065A8] sm:text-3xl">
            Mission, Vision, Aims &amp; Mantra
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CHARTER_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.label}
              className={`glass-panel rounded-2xl p-6 sm:p-7 ${
                idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <p className="font-display text-xs font-extrabold tracking-[0.14em] text-[#EC6A1E]">
                {pillar.label.toUpperCase()}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#14263C] sm:text-[15px]">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Member Benefits & Membership Requirements Interactive Glass Section */}
      <section className="mx-auto max-w-6xl px-6 pt-16 lg:px-8 lg:pt-20">
        <div className="glass-panel rounded-3xl p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 border-b border-[#0065A8]/12 pb-6 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-[#EC6A1E]">
                Global Fellowship
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0065A8] sm:text-3xl">
                What We Do &amp; Membership
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Membership details"
              className="inline-flex rounded-xl bg-[#DCEBFF]/80 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'benefits'}
                onClick={() => setActiveTab('benefits')}
                className={`tactile rounded-lg px-4 py-2 text-xs font-bold whitespace-nowrap ${
                  activeTab === 'benefits'
                    ? 'bg-[#0065A8] text-white shadow-sm'
                    : 'text-[#14263C] hover:bg-white/70'
                }`}
              >
                Member Benefits (25)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'requirements'}
                onClick={() => setActiveTab('requirements')}
                className={`tactile rounded-lg px-4 py-2 text-xs font-bold whitespace-nowrap ${
                  activeTab === 'requirements'
                    ? 'bg-[#0065A8] text-white shadow-sm'
                    : 'text-[#14263C] hover:bg-white/70'
                }`}
              >
                Requirements (7)
              </button>
            </div>
          </div>

          {activeTab === 'benefits' ? (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {MEMBER_BENEFITS_GROUPS.map((group) => (
                <div
                  key={group.category}
                  className="rounded-2xl border border-white/80 bg-white/65 p-6"
                >
                  <h3 className="font-display text-base font-bold text-[#0065A8]">
                    {group.category}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#253A52]">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              {MEMBERSHIP_REQUIREMENTS.map((req, idx) => (
                <div
                  key={req}
                  className="flex items-start gap-3.5 rounded-2xl border border-white/80 bg-white/70 p-5"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0065A8] text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-[#14263C]">{req}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* World Peace Summit & Awards Feature Banner */}
      <section className="mx-auto max-w-6xl px-6 pt-16 lg:px-8 lg:pt-20">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#005591] via-[#0065A8] to-[#0E7AC4] p-7 text-white shadow-[0_24px_50px_-20px_rgba(0,78,133,0.45)] sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold tracking-[0.14em] text-[#C4E0FF]">
                Flagship Conference
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                {SUMMIT_DETAILS.title}
              </h2>
              <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#E3F0FF] sm:text-[15px]">
                <p>
                  <strong className="text-white">Theme:</strong>{' '}
                  {SUMMIT_DETAILS.theme}
                </p>
                <p>
                  <strong className="text-white">Paper 2:</strong>{' '}
                  {SUMMIT_DETAILS.paperTwo}
                </p>
                <p className="text-[#C4E0FF]">{SUMMIT_DETAILS.collaboration}</p>
              </div>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                to="/contact"
                className="tactile inline-flex items-center gap-2 rounded-lg bg-[#EC6A1E] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_26px_-8px_rgba(236,106,30,0.65)] hover:bg-[#D45912]"
              >
                Summit &amp; Partner Inquiries
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <div className="mt-4 inline-flex items-center gap-2 text-xs text-[#C4E0FF] lg:justify-end">
                <Check className="h-3.5 w-3.5" />
                <span>WhatsApp: {INSTITUTE.contact.phoneFormatted}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Summit & Fellowship Photos */}
        <div className="mt-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-lg font-bold text-[#0065A8]">
              Summit &amp; Fellowship Moments
            </h3>
            <Link
              to="/gallery"
              className="text-xs font-bold text-[#EC6A1E] hover:text-[#D45912]"
            >
              Open Full Gallery →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {ABOUT_SUMMIT_PHOTOS.map((photo) => (
              <GalleryImageCard key={photo.id} photo={photo} to="/gallery" />
            ))}
          </div>
        </div>
      </section>

      {/* BOARD MEMBERS — all 12 exact names from screenshots! */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="text-center">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0065A8] sm:text-3xl">
            BOARD MEMBERS
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#42546A]">
            Leadership and institutional partners guiding the IWCPC International
            Peace &amp; Development Research Institute in Lagos, Nigeria.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {BOARD_MEMBERS.map((member) => (
            <div
              key={member.name}
              className="glass-panel tactile flex items-center gap-4 rounded-2xl p-6 hover:-translate-y-0.5"
            >
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0065A8] to-[#0E7AC4] font-display text-sm font-bold text-white shadow-sm"
                aria-hidden="true"
              >
                {member.initials}
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-base font-bold text-[#0065A8] truncate">
                  {member.name}
                </h3>
                <p className="mt-0.5 text-sm leading-snug text-[#253A52]">
                  {member.affiliation}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-right">
          <Link
            to="/departments"
            className="text-sm font-bold text-[#EC6A1E] transition-colors hover:text-[#D45912]"
          >
            View All Departments →
          </Link>
        </div>
      </section>
    </main>
  );
}
