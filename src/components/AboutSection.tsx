import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_ASSETS, BUSINESS_INFO, FLEET_PHOTOS, FleetPhoto } from '../data/fleetData';

interface AboutSectionProps {
  onRequestQuote: () => void;
  onOpenLightbox: (photo: FleetPhoto) => void;
}

const ABOUT_POINTS = [
  'Based in Mutare, Zimbabwe, serving local departures with ease.',
  '32-seater bus hire available for destinations anywhere in Zimbabwe.',
  'Optional trailer hire available when your group needs extra carrying capacity.',
  'Committed to comfortable, convenient, and well-coordinated group transportation.',
] as const;

export default function AboutSection({
  onRequestQuote,
  onOpenLightbox,
}: AboutSectionProps) {
  const mutareSunsetPhoto = FLEET_PHOTOS[1];

  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Real Fleet Photograph */}
          <motion.div
            initial={{ opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <button
              type="button"
              onClick={() => onOpenLightbox(mutareSunsetPhoto)}
              aria-label="Enlarge photograph of EXCLUSIVE RIDES 32-seater bus in Mutare"
              className="group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-[#051634]/12 bg-[#051634] text-left shadow-md"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={mutareSunsetPhoto.src}
                  alt={mutareSunsetPhoto.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_45%] transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="border-t border-[#EFAA0A]/40 bg-[#051634] px-5 py-4 text-white">
                <p className="font-heading text-xs font-semibold text-[#EFAA0A]">
                  Mutare, Zimbabwe
                </p>
                <p className="mt-0.5 text-sm text-white/90">
                  Our 32-seater bus ready for departures across Zimbabwe
                </p>
              </div>
            </button>
          </motion.div>

          {/* Right Editorial Copy & Official Brand Identity */}
          <motion.div
            initial={{ opacity: 0, x: 14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <p className="font-heading text-sm font-semibold text-[#EFAA0A]">
              About Us
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#051634] sm:text-4xl">
              Committed to Comfortable Group Travel Across Zimbabwe
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#051634]/85 sm:text-lg">
              EXCLUSIVE RIDES is a passenger transport and bus-hire business
              based in Mutare, Zimbabwe, specialising in 32-seater bus hire for
              customers travelling to destinations across Zimbabwe. With
              additional trailer hire options, we aim to make group
              transportation convenient and comfortable.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#051634]/78">
              Whether your group is travelling from Mutare for an organised
              trip, a group gathering, or nationwide passenger transport, we
              focus exclusively on 32-seater buses and optional trailers so our
              service stays clear, reliable, and tailored to group journeys.
            </p>

            <ul className="mt-7 space-y-3.5">
              {ABOUT_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFAA0A]/20 text-[#051634]">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-relaxed text-[#051634]/85 sm:text-base">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            {/* Official Brand Lockup & Action */}
            <div className="mt-9 flex flex-col items-start justify-between gap-6 border-t border-[#051634]/12 pt-8 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <img
                  src={BRAND_ASSETS.fullLogo}
                  alt="EXCLUSIVE RIDES official logo — Travel in Comfort, Arrive in Style."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-20 w-20 shrink-0 rounded-lg border border-[#051634]/10 bg-white object-contain p-1.5"
                />
                <div>
                  <p className="font-heading text-sm font-bold text-[#051634]">
                    {BUSINESS_INFO.name}
                  </p>
                  <p className="mt-0.5 text-sm italic text-[#051634]/75">
                    &ldquo;{BUSINESS_INFO.tagline}&rdquo;
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#051634]/65">
                    {BUSINESS_INFO.location}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-[#EFAA0A] px-6 py-3 font-heading text-sm font-bold text-[#051634] transition-colors duration-150 hover:bg-[#D99700]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
