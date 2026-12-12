import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BRAND_ASSETS, BUSINESS_INFO, NAV_LINKS } from '../data/fleetData';

interface NavbarProps {
  onRequestQuote: () => void;
}

export default function Navbar({ onRequestQuote }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      const sectionIds = ['contact', 'booking', 'gallery', 'services', 'fleet', 'about', 'home'];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveHash(`#${id}`);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleMobileNavClick = (href: string) => {
    setMobileMenuOpen(false);
    setActiveHash(href);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-200 ${
        scrolled
          ? 'border-b border-[#051634]/10 shadow-sm'
          : 'border-b border-[#051634]/8'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:h-20 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Official Brand Mark & Wordmark */}
        <a
          href="#home"
          onClick={() => setActiveHash('#home')}
          className="flex shrink-0 items-center gap-3 whitespace-nowrap rounded-md focus-visible:outline-[#EFAA0A]"
          aria-label="EXCLUSIVE RIDES — Home"
        >
          <img
            src={BRAND_ASSETS.markLogo}
            alt="EXCLUSIVE RIDES official brand emblem"
            referrerPolicy="no-referrer"
            className="h-9 w-auto object-contain sm:h-11"
          />
          <span className="font-heading text-base font-extrabold tracking-tight text-[#051634] sm:text-lg">
            EXCLUSIVE <span className="text-[#EFAA0A]">RIDES</span>
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveHash(link.href)}
                className={`relative shrink-0 whitespace-nowrap py-1 font-heading text-sm font-semibold transition-colors duration-150 ${
                  isActive
                    ? 'text-[#051634]'
                    : 'text-[#051634]/75 hover:text-[#051634]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#EFAA0A] transition-transform duration-150 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onRequestQuote();
            }}
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-md bg-[#EFAA0A] px-5 py-2.5 font-heading text-sm font-bold text-[#051634] shadow-xs transition-colors duration-150 hover:bg-[#D99700] sm:inline-flex sm:items-center sm:justify-center"
          >
            Request a Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-[#051634]/15 text-[#051634] transition-colors duration-150 hover:bg-[#F5F0E8] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-menu"
          className="border-t border-[#051634]/10 bg-white lg:hidden"
        >
          <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeHash === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => handleMobileNavClick(link.href)}
                    className={`flex min-h-11 items-center rounded-md px-3 font-heading text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#F5F0E8] text-[#051634]'
                        : 'text-[#051634]/80 hover:bg-[#F5F0E8]/60 hover:text-[#051634]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            <div className="border-t border-[#051634]/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onRequestQuote();
                }}
                className="flex min-h-12 w-full cursor-pointer items-center justify-center rounded-md bg-[#EFAA0A] px-5 py-3 font-heading text-sm font-bold text-[#051634] transition-colors hover:bg-[#D99700]"
              >
                Request a Quote
              </button>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#051634]/75">
                <span className="font-heading font-semibold text-[#051634]">
                  Call Mutare Office:
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {BUSINESS_INFO.phones.map((phone, idx) => (
                    <span key={phone.raw} className="inline-flex items-center gap-2">
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-[#051634]/35">
                          /
                        </span>
                      )}
                      <a
                        href={phone.href}
                        className="inline-flex items-center gap-1.5 font-heading font-bold text-[#051634] underline decoration-[#EFAA0A] underline-offset-4"
                      >
                        {idx === 0 && (
                          <Phone className="h-3.5 w-3.5 text-[#EFAA0A]" />
                        )}
                        <span className="tabular-nums">{phone.raw}</span>
                      </a>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
