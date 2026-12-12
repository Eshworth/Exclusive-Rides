import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, FLEET_PHOTOS, FleetPhoto } from '../data/fleetData';

interface HeroProps {
  onRequestQuote: () => void;
  onOpenLightbox: (photo: FleetPhoto) => void;
}

export default function Hero({ onRequestQuote, onOpenLightbox }: HeroProps) {
  const heroPhoto = FLEET_PHOTOS[0];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#051634] text-white"
    >
      {/* Subtle architectural top accent line */}
      <div className="h-1 w-full bg-[#EFAA0A]" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-5"
          >
            <p className="font-heading text-sm font-semibold tracking-wide text-[#EFAA0A]">
              {BUSINESS_INFO.tagline}
            </p>

            <h1 className="mt-4 font-heading text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
              Your Journey. Our Priority.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Reliable and comfortable 32-seater bus hire from Mutare to anywhere
              in Zimbabwe. Whether you&apos;re organising a group trip or require
              dependable passenger transportation, EXCLUSIVE RIDES is ready to
              take you there.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#EFAA0A] px-7 py-3.5 font-heading text-sm font-bold text-[#051634] shadow-sm transition-colors duration-150 hover:bg-[#D99700]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href="#fleet"
                className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md border border-white/30 bg-white/5 px-6 py-3.5 font-heading text-sm font-semibold text-white transition-colors duration-150 hover:border-[#EFAA0A] hover:bg-white/10"
              >
                Explore Our Fleet
              </a>
            </div>

            {/* Direct Phone Quick Reference (unboxed clean metadata) */}
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-6 text-sm text-white/80">
              <span className="inline-flex items-center gap-2 font-heading font-medium text-white">
                <MapPin className="h-4 w-4 text-[#EFAA0A]" aria-hidden="true" />
                Based in Mutare, Zimbabwe
              </span>
              <span aria-hidden="true" className="hidden text-white/30 sm:inline">
                ·
              </span>
              <div className="inline-flex flex-wrap items-center gap-2 font-heading font-semibold text-white">
                <Phone className="h-4 w-4 text-[#EFAA0A]" aria-hidden="true" />
                {BUSINESS_INFO.phones.map((phone, idx) => (
                  <span key={phone.raw} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-white/40">
                        /
                      </span>
                    )}
                    <a
                      href={phone.href}
                      className="transition-colors hover:text-[#EFAA0A] tabular-nums"
                    >
                      {phone.raw}
                    </a>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Authentic Vehicle Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-7"
          >
            <button
              type="button"
              onClick={() => onOpenLightbox(heroPhoto)}
              aria-label="View full photograph of EXCLUSIVE RIDES 32-seater buses"
              className="group relative block h-full min-h-[260px] w-full cursor-pointer overflow-hidden rounded-xl border border-white/15 bg-[#0C234B] text-left shadow-xl sm:min-h-[380px] lg:min-h-[460px]"
            >
              <img
                src={heroPhoto.src}
                alt={heroPhoto.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
              {/* Subtle bottom gradient scrim strictly for crisp caption legibility */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#051634]/85 via-[#051634]/35 to-transparent px-5 pb-4 pt-12 sm:px-6 sm:pb-5"
                aria-hidden="true"
              >
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="font-heading text-sm font-bold text-white sm:text-base">
                      EXCLUSIVE RIDES 32-Seater Passenger Buses
                    </p>
                    <p className="mt-0.5 text-xs text-white/80 sm:text-sm">
                      Actual EXCLUSIVE RIDES fleet · Click to view full photo
                    </p>
                  </div>
                </div>
              </div>
            </button>
          </motion.div>
        </div>

        {/* Full-Width Factual Orientation Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/15 pt-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-8">
          <div>
            <p className="font-heading text-xs font-semibold tracking-wider text-[#EFAA0A]">
              Primary Fleet
            </p>
            <p className="mt-1 font-heading text-base font-bold text-white">
              32-Seater Bus Hire
            </p>
          </div>
          <div>
            <p className="font-heading text-xs font-semibold tracking-wider text-[#EFAA0A]">
              Additional Option
            </p>
            <p className="mt-1 font-heading text-base font-bold text-white">
              Trailer Hire Available
            </p>
          </div>
          <div>
            <p className="font-heading text-xs font-semibold tracking-wider text-[#EFAA0A]">
              Home Base
            </p>
            <p className="mt-1 font-heading text-base font-bold text-white">
              Mutare, Zimbabwe
            </p>
          </div>
          <div>
            <p className="font-heading text-xs font-semibold tracking-wider text-[#EFAA0A]">
              Service Coverage
            </p>
            <p className="mt-1 font-heading text-base font-bold text-white">
              Destinations Across Zimbabwe
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
