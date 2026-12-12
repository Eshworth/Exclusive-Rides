import { useState } from 'react';
import { ArrowRight, Check, Copy, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/fleetData';

interface ContactSectionProps {
  onRequestQuote: () => void;
}

export default function ContactSection({ onRequestQuote }: ContactSectionProps) {
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const handleCopyPhone = async (rawNumber: string) => {
    try {
      await navigator.clipboard.writeText(rawNumber);
      setCopiedPhone(rawNumber);
      window.setTimeout(() => {
        setCopiedPhone((current) => (current === rawNumber ? null : current));
      }, 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#051634]/8 bg-[#F5F0E8] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-heading text-sm font-semibold text-[#EFAA0A]">
              Contact Us
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#051634] sm:text-4xl">
              Speak With EXCLUSIVE RIDES in Mutare
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#051634]/78">
              Reach out to our team directly by telephone for 32-seater bus
              hire and trailer rental enquiries from Mutare to anywhere in
              Zimbabwe.
            </p>
          </div>

          <button
            type="button"
            onClick={onRequestQuote}
            className="inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#051634] px-6 py-3 font-heading text-sm font-bold text-white transition-colors hover:bg-[#0C234B]"
          >
            <span>Request a Quote Online</span>
            <ArrowRight className="h-4 w-4 text-[#EFAA0A]" aria-hidden="true" />
          </button>
        </div>

        {/* Contact Details Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {BUSINESS_INFO.phones.map((phone) => {
            const isCopied = copiedPhone === phone.raw;
            return (
              <div
                key={phone.raw}
                className="flex flex-col justify-between rounded-xl border border-[#051634]/12 bg-white p-6 sm:p-8 lg:col-span-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#051634] text-[#EFAA0A]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyPhone(phone.raw)}
                      aria-label={`Copy phone number ${phone.raw}`}
                      className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md border border-[#051634]/15 px-3 py-1.5 font-heading text-xs font-semibold text-[#051634]/80 transition-colors hover:border-[#051634] hover:text-[#051634]"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#051634]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="mt-5 font-heading text-xs font-semibold text-[#051634]/60">
                    {phone.label}
                  </p>
                  <a
                    href={phone.href}
                    className="mt-1 block font-heading text-2xl font-extrabold tracking-tight text-[#051634] transition-colors hover:text-[#D99700] tabular-nums"
                  >
                    {phone.raw}
                  </a>
                </div>

                <div className="mt-6 border-t border-[#051634]/10 pt-4">
                  <a
                    href={phone.href}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-[#EFAA0A] px-4 py-2.5 font-heading text-sm font-bold text-[#051634] transition-colors hover:bg-[#D99700]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            );
          })}

          {/* Location & Coverage Card */}
          <div className="flex flex-col justify-between rounded-xl border border-[#051634]/12 bg-white p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#F5F0E8] text-[#051634]">
                <MapPin className="h-6 w-6 text-[#EFAA0A]" aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-xs font-semibold text-[#051634]/60">
                  Location &amp; Service Coverage
                </p>
                <h3 className="mt-1 font-heading text-xl font-bold text-[#051634]">
                  {BUSINESS_INFO.name} — {BUSINESS_INFO.location}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#051634]/78 sm:text-base">
                  {BUSINESS_INFO.coverage} Optional trailer hire is available on
                  request when submitting your quotation enquiry.
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-[#051634]/10 pt-4">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md border border-[#051634] px-5 py-2.5 font-heading text-sm font-semibold text-[#051634] transition-colors hover:bg-[#051634] hover:text-white"
              >
                <span>Go to Booking Form</span>
                <ArrowRight className="h-4 w-4 text-[#EFAA0A]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
