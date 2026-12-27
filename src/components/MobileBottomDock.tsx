import { NavLink } from 'react-router-dom';
import { BookOpen, Home, Images, Info, Mail } from 'lucide-react';

const DOCK_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/about', label: 'About', icon: Info, end: true },
  { to: '/departments', label: 'Depts', icon: BookOpen, end: false },
  { to: '/gallery', label: 'Gallery', icon: Images, end: true },
  { to: '/contact', label: 'Contact', icon: Mail, end: true },
];

export function MobileBottomDock() {
  return (
    <nav
      aria-label="Mobile quick navigation"
      className="glass-dock pb-safe fixed inset-x-0 bottom-0 z-40 md:hidden"
    >
      <div className="mx-auto grid h-16 max-w-lg grid-cols-5 items-center px-1">
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `tactile flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[11px] font-semibold ${
                  isActive
                    ? 'text-[#EC6A1E]'
                    : 'text-[#42546A] hover:text-[#0065A8]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`flex h-7 w-10 items-center justify-center rounded-full transition-colors ${
                      isActive ? 'bg-[#EC6A1E]/12' : 'bg-transparent'
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" strokeWidth={isActive ? 2.4 : 2} />
                  </span>
                  <span className="leading-none">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
