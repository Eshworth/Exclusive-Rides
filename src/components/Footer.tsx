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
                    href={phone.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Message EXCLUSIVE RIDES on WhatsApp at ${phone.raw}`}
                    className="inline-flex items-center gap-2.5 font-heading text-sm font-semibold text-white transition-colors hover:text-[#EFAA0A] tabular-nums"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-[#EFAA0A]"
                      aria-hidden="true"
                    />
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#EFAA0A]"
                    >
                      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.48 0 .12 5.36.12 11.94c0 2.1.55 4.16 1.6 5.97L0 24l6.26-1.64a11.9 11.9 0 0 0 5.8 1.48h.01c6.58 0 11.94-5.36 11.94-11.94 0-3.19-1.24-6.18-3.49-8.42ZM12.07 21.82h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.71.97.99-3.62-.24-.37a9.87 9.87 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                    </svg>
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
