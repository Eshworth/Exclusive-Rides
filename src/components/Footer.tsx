import { MapPin, Phone } from 'lucide-react';
import { BRAND_ASSETS, BUSINESS_INFO, NAV_LINKS } from '../data/fleetData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#051634] text-white">
      <div className="h-1 w-full bg-[#EFAA0A]" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Official Brand Identity */}
          <div className="lg:col-span-5">
            <div className="flex items-start gap-4">
              <div className="shrink-0 overflow-hidden rounded-lg bg-white p-2 shadow-xs">
                <img
                  src={BRAND_ASSETS.fullLogo}
                  alt="EXCLUSIVE RIDES official logo"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-20 w-20 object-contain"
                />
              </div>
              <div>
                <p className="font-heading text-xl font-extrabold tracking-tight text-white">
                  EXCLUSIVE <span className="text-[#EFAA0A]">RIDES</span>
                </p>
                <p className="mt-1 font-heading text-sm font-medium italic text-[#EFAA0A]">
                  {BUSINESS_INFO.tagline}
                </p>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">
                  32-seater bus hire and trailer rental based in Mutare,
                  serving destinations across Zimbabwe.
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-sm font-bold tracking-wide text-[#EFAA0A]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block text-sm text-white/80 transition-colors hover:text-[#EFAA0A]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#booking"
                  className="inline-block text-sm font-semibold text-[#EFAA0A] transition-colors hover:text-white"
                >
                  Request a Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="lg:col-span-4">
            <h2 className="font-heading text-sm font-bold tracking-wide text-[#EFAA0A]">
              Contact &amp; Location
            </h2>

            <div className="mt-4 flex items-start gap-2.5 text-sm text-white/85">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#EFAA0A]"
                aria-hidden="true"
              />
              <span>
                {BUSINESS_INFO.location} — Serving destinations anywhere in
                Zimbabwe
              </span>
            </div>

            <ul className="mt-4 space-y-2.5">
              {BUSINESS_INFO.phones.map((phone) => (
                <li key={phone.raw}>
                  <a
                    href={phone.href}
                    className="inline-flex items-center gap-2.5 font-heading text-sm font-semibold text-white transition-colors hover:text-[#EFAA0A] tabular-nums"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-[#EFAA0A]"
                      aria-hidden="true"
                    />
                    <span>{phone.raw}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p className="font-heading text-white/75">
            32-Seater Bus Hire · Trailer Hire · {BUSINESS_INFO.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
