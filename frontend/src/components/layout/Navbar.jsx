import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Box, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/classes/class-10/mathematics', label: 'Maths' },
  { to: '/classes/class-10/science', label: 'Science' },
  { to: '/ai-tutor', label: 'AI Tutor' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  function handleAboutClick(e) {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname === '/') {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#about');
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#D1FAE5] bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F766E] text-white shadow-sm transition-transform group-hover:scale-105">
            <Box className="h-5 w-5 stroke-[2.3]" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-extrabold tracking-tight text-[#134E4A]">
              Bright<span className="text-[#10B981]">Path</span>
            </span>
            <span className="text-[10px] font-semibold tracking-wider text-[#64748B] uppercase">
              Class 10 · 3D Lab
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#ECFDF5] text-[#0F766E]'
                    : 'text-[#64748B] hover:bg-[#ECFDF5]/60 hover:text-[#134E4A]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <a
            href="/#about"
            onClick={handleAboutClick}
            className="rounded-lg px-3.5 py-2 text-sm font-semibold text-[#64748B] transition-colors hover:bg-[#ECFDF5]/60 hover:text-[#134E4A]"
          >
            About Us
          </a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/classes"
            className="bp-btn-primary inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-bold shadow-sm"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D1FAE5] bg-white text-[#134E4A] md:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#D1FAE5] bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2.5 text-sm font-semibold ${
                    isActive ? 'bg-[#ECFDF5] text-[#0F766E]' : 'text-[#64748B] hover:bg-[#ECFDF5]/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href="/#about"
              onClick={handleAboutClick}
              className="rounded-lg px-3.5 py-2.5 text-sm font-semibold text-[#64748B] hover:bg-[#ECFDF5]/60"
            >
              About Us
            </a>
            <Link
              to="/classes"
              onClick={() => setMobileOpen(false)}
              className="bp-btn-primary mt-2 inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-bold"
            >
              Get Started
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
