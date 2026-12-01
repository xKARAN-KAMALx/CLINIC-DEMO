import { MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO, getWhatsAppUrl } from '../data/clinicData';
import type { Lang } from '../types/clinic';

interface FloatingActionsProps {
  lang: Lang;
}

export function FloatingActions({ lang }: FloatingActionsProps) {
  return (
    <aside
      aria-label={lang === 'hi' ? 'त्वरित संपर्क विकल्प' : 'Quick contact actions'}
      className="fixed right-3 bottom-4 sm:right-5 sm:top-1/2 sm:-translate-y-1/2 sm:bottom-auto z-40 flex flex-col gap-2.5"
    >
      <a
        href={getWhatsAppUrl(
          lang === 'hi'
            ? 'नमस्ते करण क्लीनिक इटावा, मुझे अपॉइंटमेंट बुक करना है।'
            : 'Hello Karan Clinic Etawah, I would like to book an appointment on WhatsApp.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === 'hi' ? 'व्हाट्सएप बुकिंग' : 'Book on WhatsApp'}
        title={lang === 'hi' ? 'व्हाट्सएप बुकिंग — करण क्लीनिक' : 'WhatsApp Booking — Karan Clinic'}
        className="group relative flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-600 text-white shadow-md hover:bg-emerald-700 transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-emerald-600"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        <span className="hidden lg:block pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute right-14 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium whitespace-nowrap shadow-sm">
          {lang === 'hi' ? 'व्हाट्सएप बुकिंग' : 'WhatsApp Booking'}
        </span>
      </a>

      <a
        href={`tel:${CLINIC_INFO.phoneRaw}`}
        aria-label={
          lang === 'hi'
            ? `करण क्लीनिक को कॉल करें ${CLINIC_INFO.phoneDisplay}`
            : `Call Karan Clinic at ${CLINIC_INFO.phoneDisplay}`
        }
        title={
          lang === 'hi'
            ? `कॉल करें ${CLINIC_INFO.phoneDisplay}`
            : `Call ${CLINIC_INFO.phoneDisplay}`
        }
        className="group relative flex items-center justify-center w-12 h-12 rounded-xl bg-teal-700 text-white shadow-md hover:bg-teal-800 transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700"
      >
        <Phone className="w-5 h-5" aria-hidden="true" />
        <span className="hidden lg:block pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute right-14 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium whitespace-nowrap shadow-sm tabular-nums">
          {lang === 'hi' ? `कॉल: ${CLINIC_INFO.phoneDisplay}` : `Call ${CLINIC_INFO.phoneDisplay}`}
        </span>
      </a>
    </aside>
  );
}
