import { ArrowRight, MapPin, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  FLEET_PHOTOS,
  ServiceOption,
} from '../data/fleetData';

interface ServicesSectionProps {
  onSelectService: (service: ServiceOption) => void;
  onRequestQuote: () => void;
}

export default function ServicesSection({
  onSelectService,
  onRequestQuote,
}: ServicesSectionProps) {
  return (
    <>
      <section id="services" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-heading text-sm font-semibold text-[#EFAA0A]">
              Our Services
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#051634] sm:text-4xl">
              32-Seater Bus Hire &amp; Trailer Rental from Mutare
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#051634]/80 sm:text-lg">
              Our core service is hiring 32-seater passenger buses from Mutare
              to destinations anywhere in Zimbabwe, complemented by trailer hire
              when your journey calls for extra luggage space.
            </p>
          </div>

          <div className="mt-12 space-y-8">
            {/* Service 1: 32-Seater Bus Hire */}
            <article className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#051634]/12 bg-[#F5F0E8] lg:grid-cols-12">
              <div className="aspect-[16/10] bg-[#051634] lg:col-span-5 lg:aspect-auto">
                <img
                  src={FLEET_PHOTOS[4].src}
                  alt={FLEET_PHOTOS[4].alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <div>
                  <p className="font-heading text-xs font-semibold tracking-wide text-[#051634]/65">
                    Service 01 · Nationwide Passenger Transport
                  </p>
                  <h3 className="mt-2 font-heading text-2xl font-bold text-[#051634] sm:text-3xl">
                    32-Seater Bus Hire
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#051634]/82">
                    Ideal for groups requiring dedicated 32-seater passenger
                    transportation. Whether you are planning an organised group
                    trip or require dependable transport from Mutare to another
                    town, city, or destination anywhere in Zimbabwe, we provide
                    tailored quotations based on your route and travel dates.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#051634]/12 pt-6 sm:grid-cols-2">
                    <div>
                      <p className="font-heading text-xs font-semibold text-[#051634]/60">
                        Departure Base
                      </p>
                      <p className="mt-1 font-heading text-sm font-bold text-[#051634]">
                        Mutare, Zimbabwe
                      </p>
                    </div>
                    <div>
                      <p className="font-heading text-xs font-semibold text-[#051634]/60">
                        Destination Coverage
                      </p>
                      <p className="mt-1 font-heading text-sm font-bold text-[#051634]">
                        Destinations Anywhere in Zimbabwe
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectService('32-Seater Bus Hire')}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-[#051634] px-6 py-3 font-heading text-sm font-bold text-white transition-colors hover:bg-[#0C234B]"
                  >
                    <span>Request Bus Hire Quote</span>
                    <ArrowRight className="h-4 w-4 text-[#EFAA0A]" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectService('32-Seater Bus with Trailer')}
                    className="inline-flex min-h-11 cursor-pointer items-center whitespace-nowrap rounded-md border border-[#051634]/20 bg-white px-5 py-3 font-heading text-sm font-semibold text-[#051634] transition-colors hover:border-[#051634]"
                  >
                    Add a Trailer to Your Bus Hire
                  </button>
                </div>
              </div>
            </article>

            {/* Service 2: Trailer Hire */}
            <article className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#051634]/12 bg-white lg:grid-cols-12">
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:order-1 lg:col-span-7 lg:p-10">
                <div>
                  <p className="font-heading text-xs font-semibold tracking-wide text-[#051634]/65">
                    Service 02 · Additional Luggage &amp; Transport Option
                  </p>
                  <h3 className="mt-2 font-heading text-2xl font-bold text-[#051634] sm:text-3xl">
                    Trailer Hire
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#051634]/82">
                    Trailers are available as an additional option for customers
                    who need extra carrying room for group luggage or items. You
                    can request a trailer alongside your 32-seater bus hire or
                    submit a dedicated trailer hire enquiry directly through our
                    quotation form.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#051634]/12 pt-6 sm:grid-cols-2">
                    <div>
                      <p className="font-heading text-xs font-semibold text-[#051634]/60">
                        Flexible Pairing
                      </p>
                      <p className="mt-1 font-heading text-sm font-bold text-[#051634]">
                        Available with 32-Seater Bus Hire
                      </p>
                    </div>
                    <div>
                      <p className="font-heading text-xs font-semibold text-[#051634]/60">
                        How to Request
                      </p>
                      <p className="mt-1 font-heading text-sm font-bold text-[#051634]">
                        Select &ldquo;Yes&rdquo; in Booking Form
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onSelectService('Trailer Hire')}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-[#EFAA0A] px-6 py-3 font-heading text-sm font-bold text-[#051634] transition-colors hover:bg-[#D99700]"
                  >
                    <span>Enquire About Trailer Hire</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <div className="aspect-[16/10] bg-[#051634] lg:order-2 lg:col-span-5 lg:aspect-auto">
                <img
                  src={FLEET_PHOTOS[2].src}
                  alt={FLEET_PHOTOS[2].alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_58%]"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Conversion-Focused Quotation Call-to-Action Banner */}
      <section className="bg-[#051634] py-14 text-white sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-heading text-xs font-semibold tracking-wider text-[#EFAA0A]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Based in Mutare · Travelling Across Zimbabwe</span>
            </p>
            <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Ready to Request a Quotation for Your Group Journey?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
              Share your departure location, destination, travel dates, and
              whether you need a trailer—our team will get back to you with a
              tailored quote.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onRequestQuote}
              className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#EFAA0A] px-7 py-3 font-heading text-sm font-bold text-[#051634] transition-colors hover:bg-[#D99700]"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="inline-flex min-h-12 flex-wrap items-center justify-center gap-2 rounded-md border border-white/25 px-5 py-3 font-heading text-sm font-semibold text-white">
              <a
                href={BUSINESS_INFO.phones[0].whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Message EXCLUSIVE RIDES on WhatsApp at ${BUSINESS_INFO.phones[0].raw}`}
                className="inline-flex items-center gap-2 whitespace-nowrap text-white transition-colors hover:text-[#EFAA0A]"
              >
                <Phone className="h-4 w-4 text-[#EFAA0A]" aria-hidden="true" />
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="h-4 w-4 text-[#EFAA0A]"
                >
                  <path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.48 0 .12 5.36.12 11.94c0 2.1.55 4.16 1.6 5.97L0 24l6.26-1.64a11.9 11.9 0 0 0 5.8 1.48h.01c6.58 0 11.94-5.36 11.94-11.94 0-3.19-1.24-6.18-3.49-8.42ZM12.07 21.82h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.71.97.99-3.62-.24-.37a9.87 9.87 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                </svg>
                <span className="tabular-nums">
                  {BUSINESS_INFO.phones[0].raw}
                </span>
              </a>
              <span aria-hidden="true" className="text-white/40">
                /
              </span>
              <a
                href={BUSINESS_INFO.phones[1].href}
                aria-label={`Call EXCLUSIVE RIDES at ${BUSINESS_INFO.phones[1].raw}`}
                className="whitespace-nowrap text-white transition-colors hover:text-[#EFAA0A] tabular-nums"
              >
                {BUSINESS_INFO.phones[1].raw}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
