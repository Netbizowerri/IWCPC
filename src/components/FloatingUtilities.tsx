import { useEffect, useState } from 'react';
import { ChevronUp, MessageCircle } from 'lucide-react';
import { INSTITUTE } from '../data/instituteData';

export function FloatingUtilities() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* WhatsApp quick contact (matching original IWCPC site) */}
      <a
        href={INSTITUTE.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with IWCPC on WhatsApp"
        className="tactile fixed bottom-20 left-4 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_24px_-6px_rgba(37,211,102,0.65)] hover:scale-105 md:bottom-6 md:left-6"
      >
        <MessageCircle className="h-6 w-6" fill="currentColor" strokeWidth={1.6} />
      </a>

      {/* Scroll-to-top button (matching original IWCPC site) */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="tactile fixed bottom-20 right-4 z-30 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0065A8]/90 text-white shadow-[0_8px_20px_-6px_rgba(0,78,133,0.45)] backdrop-blur-md hover:bg-[#004E85] md:bottom-6 md:right-6"
        >
          <ChevronUp className="h-5 w-5" />
        </button>
      )}
    </>
  );
}
