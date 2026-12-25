import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Box } from 'lucide-react';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  function handleAboutClick(e) {
    e.preventDefault();
    if (location.pathname === '/') {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#about');
    }
  }

  return (
    <footer className="border-t border-[#D1FAE5] bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F766E] text-white shadow-xs">
            <Box className="h-4 w-4 stroke-[2.4]" />
          </div>
          <div>
            <p className="font-display text-sm font-extrabold text-[#134E4A]">
              Bright<span className="text-[#10B981]">Path</span>
            </p>
            <p className="text-xs text-[#64748B]">
              Interactive 3D supplementary learning for CBSE Class 10 Maths and Science.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-semibold text-[#64748B]">
          <Link to="/classes/class-10/mathematics" className="transition hover:text-[#0F766E]">
            Maths
          </Link>
          <Link to="/classes/class-10/science" className="transition hover:text-[#0F766E]">
            Science
          </Link>
          <Link to="/ai-tutor" className="transition hover:text-[#0F766E]">
            AI Tutor
          </Link>
          <a href="/#about" onClick={handleAboutClick} className="transition hover:text-[#0F766E]">
            About Us
          </a>
        </div>
      </div>
    </footer>
  );
}
