import { useState } from 'react';

const LOGO_URL = 'https://i.ibb.co/PvZgNCMz/IWCPC.png';

export function IwcpcLogo({ className = '' }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`inline-flex items-center font-display text-lg font-extrabold tracking-tight text-[#0065A8] whitespace-nowrap ${className}`}
      >
        IWCPC
      </span>
    );
  }

  return (
    <img
      src={LOGO_URL}
      alt="IWCPC"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`h-10 w-auto object-contain shrink-0 ${className}`}
    />
  );
}
