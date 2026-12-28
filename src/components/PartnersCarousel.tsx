import { useState } from 'react';
import { Award } from 'lucide-react';

const PARTNER_LOGOS = [
  'https://i.ibb.co/BKcNRWwP/Whats-App-Image-2026-12-27-at-12-05-42-PM-1.jpg',
  'https://i.ibb.co/RTZPqDbm/Whats-App-Image-2026-12-27-at-12-05-42-PM.jpg',
  'https://i.ibb.co/HLn6RPvs/Whats-App-Image-2026-12-27-at-12-06-10-PM-3.jpg',
  'https://i.ibb.co/vxf9f50R/Whats-App-Image-2026-12-27-at-12-06-10-PM.jpg',
  'https://i.ibb.co/xq4f16Bk/Whats-App-Image-2026-12-27-at-12-05-37-PM.jpg',
  'https://i.ibb.co/twkQmDCg/Whats-App-Image-2026-12-27-at-12-05-38-PM.jpg',
  'https://i.ibb.co/RGJjLwX3/Whats-App-Image-2026-12-27-at-12-06-13-PM-1.jpg',
  'https://i.ibb.co/hFCKj9k6/Whats-App-Image-2026-12-27-at-12-06-13-PM-2.jpg',
  'https://i.ibb.co/PskHCcRW/Whats-App-Image-2026-12-27-at-12-06-13-PM-3.jpg',
  'https://i.ibb.co/xq6M8hSP/Whats-App-Image-2026-12-27-at-12-06-13-PM-4.jpg',
  'https://i.ibb.co/gbP46rTr/Whats-App-Image-2026-12-27-at-12-06-13-PM.jpg',
  'https://i.ibb.co/W4TF15Lf/Whats-App-Image-2026-12-27-at-12-06-15-PM-2.jpg',
  'https://i.ibb.co/4ZK0JzS5/Whats-App-Image-2026-12-27-at-12-06-15-PM-3.jpg',
];

function PartnerTile({
  url,
  index,
  duplicate = false,
}: {
  url: string;
  index: number;
  duplicate?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      aria-hidden={duplicate || undefined}
      className="tactile mr-5 flex h-28 w-44 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/90 bg-white/95 p-3 shadow-[0_10px_26px_-14px_rgba(0,78,133,0.28)] sm:h-32 sm:w-52 sm:p-4 hover:-translate-y-1 hover:shadow-[0_16px_32px_-14px_rgba(0,78,133,0.36)]"
    >
      {failed ? (
        <div className="flex flex-col items-center gap-1.5 text-[#0065A8]/70">
          <Award className="h-6 w-6" aria-hidden="true" />
          <span className="text-[11px] font-semibold">Partner {index + 1}</span>
        </div>
      ) : (
        <img
          src={url}
          alt={duplicate ? '' : `IWCPC Partner Organization ${index + 1}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        />
      )}
    </div>
  );
}

export function PartnersCarousel() {
  return (
    <section
      aria-label="Our Partners and Collaborating Organizations"
      className="mx-auto max-w-6xl px-6 pt-16 lg:px-8 lg:pt-20"
    >
      <div className="glass-panel overflow-hidden rounded-3xl py-10 sm:py-12">
        <div className="px-6 text-center sm:px-10">
          <p className="text-xs font-bold tracking-[0.14em] text-[#EC6A1E]">
            Global Network
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#0065A8] sm:text-3xl">
            Our Partners &amp; Affiliates
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#42546A]">
            Collaborating with universities, fellowships, seminaries, and
            international peacebuilding bodies worldwide.
          </p>
        </div>

        {/* Seamless infinite auto-scrolling viewport with soft side fade masks */}
        <div
          className="partners-marquee-viewport relative mt-9 overflow-hidden py-2"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
          }}
        >
          <div className="partners-marquee-track">
            {PARTNER_LOGOS.map((url, idx) => (
              <PartnerTile key={`a-${url}`} url={url} index={idx} />
            ))}
            {PARTNER_LOGOS.map((url, idx) => (
              <PartnerTile key={`b-${url}`} url={url} index={idx} duplicate />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
