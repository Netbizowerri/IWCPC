import { TESTIMONIALS } from '../data/instituteData';

interface TestimonialSectionProps {
  heading?: string;
  limit?: number;
}

export function TestimonialSection({
  heading = 'What Our Students Have to Say',
  limit,
}: TestimonialSectionProps) {
  const visible = limit ? TESTIMONIALS.slice(0, limit) : TESTIMONIALS;

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold tracking-[0.14em] text-[#EC6A1E]">
            Student Voices
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0065A8] sm:text-4xl">
            {heading}
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#42546A]">
          Stories from international graduates and peace advocates shaped at IWCPC.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {visible.map((item) => (
          <figure
            key={item.id}
            className="glass-panel flex flex-col justify-between rounded-2xl p-6 sm:p-7"
          >
            <blockquote className="text-[15px] leading-relaxed text-[#14263C]">
              “{item.quote}”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3.5 border-t border-[#0065A8]/12 pt-4">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0065A8] to-[#0E7AC4] text-xs font-bold text-white"
                aria-hidden="true"
              >
                {item.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)}
              </div>
              <div>
                <p className="font-display text-sm font-bold text-[#0065A8]">
                  {item.name}
                </p>
                <p className="text-xs font-medium text-[#42546A]">{item.origin}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
