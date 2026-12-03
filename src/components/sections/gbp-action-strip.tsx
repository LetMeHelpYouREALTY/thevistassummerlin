import { MapPin, MessageSquare, Phone, Star } from "lucide-react";
import { gbpSmsHref, gbpTelHref, getGbpLinks } from "@/lib/gbp";

/**
 * Shared Call / Directions / (Reviews or view on Maps) bar for all pages.
 * Renders in the root layout so it appears on every marketing route.
 */
export function GbpActionStrip() {
  const { directions, reviews, reviewsLabel, reviewsGated } = getGbpLinks();
  const tel = gbpTelHref();
  const sms = gbpSmsHref();

  return (
    <nav
      aria-label="Contact and Google Business location"
      className="relative z-40 w-full border-b border-gold-400/20 bg-ink-950 text-ivory"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-1 px-2 py-2 sm:gap-4 sm:px-4">
        <a
          href={tel}
          className="inline-flex min-h-[44px] sm:min-h-[36px] min-w-0 flex-1 items-center justify-center gap-1 rounded-md px-1 sm:px-2 py-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.06em] sm:tracking-[0.14em] text-[#F4F0E6] transition hover:text-gold-300 sm:flex-initial"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden />
          <span>Call</span>
        </a>
        <span className="hidden h-4 w-px bg-white/20 sm:block" aria-hidden />
        <a
          href={sms}
          className="inline-flex min-h-[44px] sm:min-h-[36px] min-w-0 flex-1 items-center justify-center gap-1 rounded-md px-1 sm:px-2 py-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.06em] sm:tracking-[0.14em] text-[#F4F0E6] transition hover:text-gold-300 sm:flex-initial"
        >
          <MessageSquare className="h-4 w-4 shrink-0" aria-hidden />
          <span>Text</span>
        </a>
        <span className="hidden h-4 w-px bg-white/20 sm:block" aria-hidden />
        <a
          href={directions}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] sm:min-h-[36px] min-w-0 flex-1 items-center justify-center gap-1 rounded-md px-1 sm:px-2 py-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.06em] sm:tracking-[0.14em] text-[#F4F0E6] transition hover:text-gold-300 sm:flex-initial"
        >
          <MapPin className="h-4 w-4 shrink-0" aria-hidden />
          <span>Directions</span>
        </a>
        <span className="hidden h-4 w-px bg-white/20 sm:block" aria-hidden />
        <a
          href={reviews}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] sm:min-h-[36px] min-w-0 flex-1 items-center justify-center gap-1 rounded-md px-1 sm:px-2 py-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.06em] sm:tracking-[0.14em] text-[#F4F0E6] transition hover:text-gold-300 sm:flex-initial"
        >
          <Star
            className="h-4 w-4 shrink-0"
            aria-hidden
            fill={reviewsGated ? "none" : "currentColor"}
          />
          <span className="truncate">{reviewsLabel}</span>
        </a>
      </div>
    </nav>
  );
}
