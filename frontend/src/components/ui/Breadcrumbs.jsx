import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#64748B]/70" />}
            {item.to && !isLast ? (
              <Link
                to={item.to}
                className="font-medium text-[#64748B] transition hover:text-[#0F766E]"
              >
                {item.label}
              </Link>
            ) : (
              <span className="font-bold text-[#134E4A]">{item.label}</span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
