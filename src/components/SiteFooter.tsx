import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { INSTITUTE } from '../data/instituteData';
import { IwcpcLogo } from './IwcpcLogo';

export function SiteFooter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');
  const year = new Date().getFullYear();

  function handleSubscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  }

  return (
    <footer className="border-t border-white/75 bg-gradient-to-b from-[#C4E0FF] to-[#B1D4FE] pb-20 text-[#14263C] md:pb-0">
      <div className="mx-auto max-w-6xl px-6 pb-10 pt-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand summary */}
          <div className="md:col-span-4">
            <Link to="/" className="inline-block">
              <IwcpcLogo />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#14263C]/85">
              {INSTITUTE.heroDescription}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h2 className="font-display text-sm font-bold text-[#0065A8]">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#14263C]/85">
              <li>
                <Link to="/" className="transition-colors hover:text-[#0065A8]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#0065A8]">
                  About us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#0065A8]">
                  Contact us
                </Link>
              </li>
              <li>
                <Link to="/departments" className="transition-colors hover:text-[#0065A8]">
                  All Departments
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition-colors hover:text-[#0065A8]">
                  Photo Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Pages */}
          <div className="md:col-span-2">
            <h2 className="font-display text-sm font-bold text-[#0065A8]">
              Pages
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#14263C]/85">
              <li>
                <Link to="/apply" className="transition-colors hover:text-[#0065A8]">
                  Apply Online
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="transition-colors hover:text-[#0065A8]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="transition-colors hover:text-[#0065A8]">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/account" className="transition-colors hover:text-[#0065A8]">
                  My Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Sign Up */}
          <div className="md:col-span-4">
            <p className="text-sm font-medium leading-relaxed text-[#14263C]/90">
              Keep informed on the latest advancements in research and join our
              network.
            </p>
            {subscribed ? (
              <div
                className="glass-panel mt-4 flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-medium text-[#14532D]"
                role="status"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>You are subscribed to IWCPC updates.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="mt-4">
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter your email"
                    aria-label="Email address for newsletter"
                    className="flex-1 rounded-lg border border-white/80 bg-white/90 px-3.5 py-2.5 text-sm text-[#14263C] placeholder:text-[#42546A]/75 backdrop-blur-sm focus:border-[#0065A8] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="tactile rounded-lg bg-[#EC6A1E] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_6px_16px_-6px_rgba(236,106,30,0.65)] hover:bg-[#D45912]"
                  >
                    Sign Up
                  </button>
                </div>
                {error && (
                  <p className="mt-1.5 text-xs font-semibold text-[#991B1B]">
                    {error}
                  </p>
                )}
              </form>
            )}
            <p className="mt-3 text-xs leading-relaxed text-[#14263C]/75">
              Sign up to receive our newsletter and stay up to date on our
              groundbreaking discoveries.
            </p>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="glass-panel mt-10 flex flex-col items-center justify-between gap-3 rounded-xl px-5 py-4 text-xs text-[#42546A] sm:flex-row">
          <p className="text-center sm:text-left">
            © {year} INTERNATIONAL PEACE &amp; DEVELOPMENT RESEARCH INSTITUTE
            (IWCPC). All rights reserved.
          </p>
          <p className="whitespace-nowrap font-medium text-[#0065A8]">
            {INSTITUTE.contact.office} · {INSTITUTE.contact.phoneDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
