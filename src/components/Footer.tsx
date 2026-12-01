import { MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { CLINIC_INFO, getDirectionsUrl, getWhatsAppUrl } from '../data/clinicData';
import type { Lang, PageRoute } from '../types/clinic';

interface FooterProps {
  lang: Lang;
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  const handleLink = (e: React.MouseEvent, page: PageRoute) => {
    e.preventDefault();
    onNavigate(page);
  };

  const links: { id: PageRoute; en: string; hi: string }[] = [
    { id: 'home', en: 'Home', hi: 'होम' },
    { id: 'treatments', en: 'Treatments & Diseases', hi: 'बीमारियों का इलाज' },
    { id: 'doctors', en: 'Doctors & About', hi: 'हमारे डॉक्टर व परिचय' },
    { id: 'wards', en: 'Wards & ICU', hi: 'वार्ड, आईसीयू व लैब' },
    { id: 'appointments', en: 'Book Appointment & Enquiry', hi: 'अपॉइंटमेंट व पूछताछ' },
    { id: 'contact', en: 'Contact & Etawah Map', hi: 'संपर्क और इटावा मैप' },
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Clinic Brand Summary */}
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-white tracking-tight">
              {CLINIC_INFO.name[lang]}
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              {CLINIC_INFO.tagline[lang]}
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                {lang === 'hi' ? 'व्हाट्सएप बुकिंग' : 'WhatsApp Booking'}
              </a>
              <a
                href={getDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-200 text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                {lang === 'hi' ? 'रास्ता देखें' : 'Get Directions'}
              </a>
            </div>
          </div>

          {/* Quick Pages */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              {lang === 'hi' ? 'क्लीनिक पेज' : 'Clinic Pages'}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleLink(e, link.id)}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Timings */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              {lang === 'hi' ? 'खुलने का समय' : 'Clinic Timings'}
            </h3>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-slate-400">
                  {lang === 'hi' ? 'ओपीडी समय (OPD)' : 'OPD Hours'}
                </dt>
                <dd className="text-slate-200 tabular-nums mt-0.5">
                  {lang === 'hi'
                    ? 'सोम – शनि: सुबह 8:30 – रात 8:30'
                    : 'Mon – Sat: 8:30 AM – 8:30 PM'}
                </dd>
                <dd className="text-slate-200 tabular-nums">
                  {lang === 'hi'
                    ? 'रविवार: सुबह 9:30 – दोपहर 2:00'
                    : 'Sunday: 9:30 AM – 2:00 PM'}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">
                  {lang === 'hi' ? 'इमरजेंसी व भर्ती वार्ड' : 'Emergency & Wards'}
                </dt>
                <dd className="text-teal-300 font-medium mt-0.5">
                  {lang === 'hi' ? '24 घंटे खुला · सभी 7 दिन' : 'Open 24 Hours · All 7 Days'}
                </dd>
              </div>
            </dl>
          </div>

          {/* Contact & Location */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              {lang === 'hi' ? 'संपर्क और पता' : 'Reach Us'}
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-1" aria-hidden="true" />
                <span>
                  {CLINIC_INFO.addressLine1[lang]}, {CLINIC_INFO.addressLine2[lang]}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${CLINIC_INFO.phoneRaw}`}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {lang === 'hi' ? 'ओपीडी:' : 'OPD:'} {CLINIC_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${CLINIC_INFO.emergencyRaw}`}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {lang === 'hi' ? 'इमरजेंसी:' : 'Emergency:'} {CLINIC_INFO.emergencyDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {year} {CLINIC_INFO.name[lang]}.{' '}
            {lang === 'hi' ? 'सर्वाधिकार सुरक्षित।' : 'All rights reserved.'}
          </p>
          <p>
            {CLINIC_INFO.nearLocation[lang]}
          </p>
        </div>
      </div>
    </footer>
  );
}
