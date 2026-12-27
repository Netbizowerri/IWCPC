import { Link, NavLink } from 'react-router-dom';
import { IwcpcLogo } from './IwcpcLogo';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About us', end: true },
  { to: '/departments', label: 'All Departments', end: false },
  { to: '/gallery', label: 'Gallery', end: true },
  { to: '/contact', label: 'Contact us', end: true },
];

export function SiteHeader() {
  return (
    <header className="glass-nav sticky top-0 z-50">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark */}
        <Link to="/" className="tactile shrink-0 whitespace-nowrap hover:opacity-90">
          <IwcpcLogo />
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#EC6A1E] after:absolute after:inset-x-0 after:bottom-0 after:h-[2.5px] after:rounded-full after:bg-[#EC6A1E]'
                    : 'text-[#0065A8] hover:text-[#004E85]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <Link
            to="/account"
            className="tactile inline-flex items-center justify-center rounded-lg bg-[#0065A8] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_6px_16px_-6px_rgba(0,101,168,0.55)] hover:bg-[#004E85]"
          >
            My Account
          </Link>
        </div>
      </div>
    </header>
  );
}
