import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

interface NavbarProps {
  activeSection: string;
  onReserveClick: () => void;
}

const NAV_LINKS = [
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'specials', label: 'Specials', href: '#specials' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({ activeSection, onReserveClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-4 sm:px-6 pt-3 pb-2 bg-[#0B0C10]/80 backdrop-blur-md border-b border-[#E6C58D]/15">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-8 h-12">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-semibold tracking-[0.16em] text-[#E6C58D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C58D] rounded px-1"
        >
          {STUDIO_INFO.shortMark}
        </a>

        {/* Zone 2: 5 clean single-line text links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#D6D0C4]" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C58D] rounded ${
                  isActive ? 'text-[#F2D8A7]' : 'hover:text-[#F4EFE6]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#E6C58D] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onReserveClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-full text-xs font-semibold tracking-wide gold-gradient-btn transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2D8A7]"
          >
            Reserve a Table
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E6C58D]/30 text-[#E6C58D] hover:bg-[#E6C58D]/10 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-2 pb-4 pt-3 border-t border-[#E6C58D]/15 flex flex-col gap-2 max-w-6xl mx-auto">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-sm font-medium text-[#F4EFE6] hover:text-[#E6C58D] rounded-lg hover:bg-white/5 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onReserveClick();
            }}
            className="mt-1 w-full py-2.5 rounded-full text-sm font-semibold gold-gradient-btn cursor-pointer"
          >
            Reserve a Table
          </button>
        </div>
      )}
    </header>
  );
}
