import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  onOpenConsultation: () => void;
  onOpenPortal: () => void;
}

export function Navbar({ onOpenConsultation, onOpenPortal }: NavbarProps) {
  const { user, savedProperties } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Properties', href: '#properties' },
    { label: 'Services', href: '#services' },
    { label: 'About Us', href: '#about' },
    { label: 'Insights', href: '#insights' },
  ];

  const portalLabel = user
    ? `${user.displayName?.split(' ')[0] || 'Account'}${savedProperties.length > 0 ? ` (${savedProperties.length})` : ''}`
    : 'Sign In';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#"
          className="inline-flex items-center gap-2.5 text-[#090E1A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#9A7B4F] rounded-sm"
        >
          <span className="w-7 h-7 bg-[#090E1A] text-white font-serif font-semibold text-lg flex items-center justify-center rounded-sm">
            V
          </span>
          <span className="font-serif text-lg tracking-[0.24em] font-semibold">
            VALMONT
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-600"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#090E1A] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#9A7B4F]"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenPortal}
            className="hover:text-[#090E1A] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#9A7B4F] cursor-pointer text-left"
          >
            {portalLabel}
          </button>
        </nav>

        {/* Zone 3: Single primary CTA action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenConsultation}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#090E1A] text-white text-xs font-medium tracking-wide hover:bg-[#161F33] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A7B4F]"
          >
            Consultation
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden w-11 h-11 inline-flex items-center justify-center rounded-lg text-[#090E1A] hover:bg-neutral-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-neutral-200 px-6 py-5 space-y-3">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-base font-medium text-[#0F141E] hover:text-[#9A7B4F] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenPortal();
            }}
            className="block w-full text-left py-2 text-base font-medium text-[#0F141E] hover:text-[#9A7B4F] transition-colors cursor-pointer"
          >
            Client Portal — {portalLabel}
          </button>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-3 px-4 rounded-lg bg-[#090E1A] text-white text-sm font-medium cursor-pointer"
            >
              Book Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
