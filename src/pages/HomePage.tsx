import {
  ArrowRight,
  CalendarCheck,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Stethoscope,
} from 'lucide-react';
import { ClinicImage } from '../components/ClinicImage';
import {
  CLINIC_INFO,
  KEY_METRICS,
  QUICK_HIGHLIGHTS,
  getDirectionsUrl,
  getOpenStreetMapUrl,
  getWhatsAppUrl,
} from '../data/clinicData';
import type { Lang, PageRoute } from '../types/clinic';

interface HomePageProps {
  lang: Lang;
  onNavigate: (page: PageRoute, options?: { doctor?: string; department?: string }) => void;
}

export function HomePage({ lang, onNavigate }: HomePageProps) {
  const quickCards: {
    page: PageRoute;
    title: { en: string; hi: string };
    sub: { en: string; hi: string };
    cta: { en: string; hi: string };
    bgImage: string;
  }[] = [
    {
      page: 'treatments',
      title: { en: 'Diseases & Treatments', hi: 'किन बीमारियों का इलाज होता है' },
      sub: {
        en: 'Fever, Dengue, Sugar, BP, Child Care, Ortho & Lab Tests.',
        hi: 'बुखार, डेंगू, शुगर, बीपी, बच्चों, महिलाओं व हड्डी रोग का इलाज।',
      },
      cta: { en: 'See All Treatments', hi: 'सभी इलाज देखें' },
      bgImage: CLINIC_INFO.heroImage,
    },
    {
      page: 'doctors',
      title: { en: 'Senior Dr. Karan & Team', hi: 'वरिष्ठ डॉ. करण और टीम' },
      sub: {
        en: 'Meet our MD/MS doctors, check OPD timings & book directly.',
        hi: 'सभी विशेषज्ञ डॉक्टरों की जानकारी और ओपीडी समय देखें।',
      },
      cta: { en: 'Meet Our Doctors', hi: 'डॉक्टर देखें' },
      bgImage: CLINIC_INFO.doctorKaranImage,
    },
    {
      page: 'wards',
      title: { en: 'Wards, ICU & Lab', hi: 'वार्ड, आईसीयू और लैब सुविधा' },
      sub: {
        en: 'General Ward, AC Private Rooms, 24/7 ICU, X-Ray & Pharmacy.',
        hi: 'जनरल वार्ड, एसी प्राइवेट रूम, आईसीयू, जांच लैब व मेडिकल स्टोर।',
      },
      cta: { en: 'Explore Wards', hi: 'वार्ड व सुविधाएं देखें' },
      bgImage: CLINIC_INFO.wardPrivateImage,
    },
    {
      page: 'appointments',
      title: { en: 'Appointment & Enquiry', hi: 'अपॉइंटमेंट और पूछताछ फॉर्म' },
      sub: {
        en: 'Book OPD slot online, send enquiry, or confirm via WhatsApp.',
        hi: 'ऑनलाइन ओपीडी समय बुक करें या व्हाट्सएप से तुरंत पूछें।',
      },
      cta: { en: 'Book / Enquire Now', hi: 'फॉर्म खोलें' },
      bgImage: CLINIC_INFO.wardIcuImage,
    },
  ];

  const scrollToHomeMap = () => {
    const el = document.getElementById('home-etawah-map');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onNavigate('contact');
    }
  };

  return (
    <div>
      {/* 1. Hero Section: Attraction + Essential Etawah & Senior Dr. Info + Map & Directions */}
      <section className="relative bg-white/90 border-b border-slate-200 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-[0.07] pointer-events-none"
          style={{ backgroundImage: `url(${CLINIC_INFO.heroImage})` }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <div className="space-y-1.5">
                <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800">
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{CLINIC_INFO.nearLocation[lang]}</span>
                </p>
                <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-800 sm:ml-4">
                  <Stethoscope className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
                  <span>{CLINIC_INFO.seniorDoctorLine[lang]}</span>
                </p>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12]">
                {lang === 'hi'
                  ? 'करण क्लीनिक — इटावा में भरोसेमंद इलाज व 24/7 सेवा'
                  : 'Karan Clinic — Trusted Care & 24/7 Wards in Etawah'}
              </h1>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl">
                {CLINIC_INFO.tagline[lang]}
              </p>

              {/* Hero Actions including Appointment, WhatsApp, Get Directions & Map */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('appointments')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                  {lang === 'hi' ? 'अपॉइंटमेंट बुक करें' : 'Book Appointment'}
                </button>

                <a
                  href={getWhatsAppUrl(
                    lang === 'hi'
                      ? 'नमस्ते करण क्लीनिक इटावा, मुझे अपॉइंटमेंट बुक करना है।'
                      : 'Hello Karan Clinic Etawah, I want to book an OPD appointment.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  {lang === 'hi' ? 'व्हाट्सएप बुकिंग' : 'WhatsApp Booking'}
                </a>

                <a
                  href={getDirectionsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4 text-teal-700" aria-hidden="true" />
                  {lang === 'hi' ? 'रास्ता देखें' : 'Get Directions'}
                </a>

                <button
                  type="button"
                  onClick={scrollToHomeMap}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  {lang === 'hi' ? 'मैप देखें' : 'Map'}
                </button>
              </div>

              <p className="text-sm text-slate-600 tabular-nums pt-1">
                {lang === 'hi' ? 'कॉल / हेल्पलाइन:' : 'Call / Helpline:'}{' '}
                <a
                  href={`tel:${CLINIC_INFO.phoneRaw}`}
                  className="font-semibold text-slate-900 hover:text-teal-800"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>{' '}
                · {CLINIC_INFO.opdHours[lang]}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[240px] sm:min-h-[320px] lg:min-h-[390px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
                <ClinicImage
                  src={CLINIC_INFO.heroImage}
                  alt={
                    lang === 'hi'
                      ? 'करण क्लीनिक इटावा रिसेप्शन और मरीज प्रतीक्षालय'
                      : 'Karan Clinic Etawah reception and patient lounge'
                  }
                  className="w-full h-full object-cover"
                  fallbackTitle={CLINIC_INFO.name[lang]}
                  fallbackSubtitle={CLINIC_INFO.nearLocation[lang]}
                />
              </div>
            </div>
          </div>

          {/* Compact 4-Column Highlight Strip */}
          <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-5">
            {KEY_METRICS.map((m) => (
              <div
                key={m.value}
                className="relative rounded-lg border border-slate-200 bg-white/95 p-4 overflow-hidden"
                style={{
                  backgroundImage: `linear-gradient(rgba(255,255,255,0.92), rgba(255,255,255,0.94)), url(${CLINIC_INFO.heroImage})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <p className="font-display text-xl sm:text-2xl font-bold text-slate-900 tabular-nums">
                  {lang === 'hi' ? m.valueHi : m.value}
                </p>
                <p className="text-xs sm:text-sm font-medium text-slate-700 mt-0.5">
                  {m.label[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Short Page Directory Cards (Every card with visible background image + clear overlay) */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-teal-800">
                {lang === 'hi' ? 'करण क्लीनिक सेवाएं' : 'Explore Karan Clinic'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                {lang === 'hi'
                  ? 'हर जानकारी के लिए अलग पेज चुनें'
                  : 'Everything you need, one tap away.'}
              </h2>
            </div>
            <a
              href={`tel:${CLINIC_INFO.emergencyRaw}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal-800 hover:text-teal-900 tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {lang === 'hi' ? '24/7 इमरजेंसी:' : '24/7 Emergency:'}{' '}
              {CLINIC_INFO.emergencyDisplay}
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {quickCards.map((card) => (
              <button
                key={card.page}
                type="button"
                onClick={() => onNavigate(card.page)}
                className="group relative text-left rounded-xl overflow-hidden border border-slate-200 min-h-[240px] flex flex-col justify-end p-6 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                style={{
                  backgroundImage: `linear-gradient(to top, rgba(15, 23, 42, 0.90) 15%, rgba(15, 23, 42, 0.55) 60%, rgba(15, 23, 42, 0.30) 100%), url(${card.bgImage})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <div className="space-y-2 relative z-10">
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-teal-200 transition-colors">
                    {card.title[lang]}
                  </h3>
                  <p className="text-sm text-slate-200 leading-snug">{card.sub[lang]}</p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300 pt-1">
                    {card.cta[lang]}
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* 3-Point Short Clinic Promise Strip (with visible background image) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {QUICK_HIGHLIGHTS.map((item) => (
              <div
                key={item.num}
                className="rounded-xl border border-slate-200 p-5 flex items-start gap-4"
                style={{
                  backgroundImage: `linear-gradient(rgba(255,255,255,0.92), rgba(255,255,255,0.94)), url(${CLINIC_INFO.wardPrivateImage})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <span className="font-display text-lg font-bold text-teal-800 tabular-nums">
                  {item.num}.
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {item.title[lang]}
                  </h3>
                  <p className="text-sm text-slate-600 mt-0.5">{item.sub[lang]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Etawah Map & Directions Strip right on Home */}
      <section
        id="home-etawah-map"
        className="py-10 lg:py-14 bg-white/95 border-t border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div
              className="lg:col-span-5 rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between space-y-6"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.93), rgba(255,255,255,0.95)), url(${CLINIC_INFO.heroImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="space-y-3">
                <p className="text-xs font-semibold text-teal-800">
                  {lang === 'hi' ? 'इटावा क्लीनिक लोकेशन' : 'Etawah Clinic Location'}
                </p>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  {CLINIC_INFO.nearLocation[lang]}
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {CLINIC_INFO.addressLine1[lang]}, {CLINIC_INFO.addressLine2[lang]}
                </p>
                <p className="text-xs text-slate-600 tabular-nums">
                  {CLINIC_INFO.opdHours[lang]} · {CLINIC_INFO.emergencyHours[lang]}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={getDirectionsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  {lang === 'hi' ? 'गूगल मैप पर रास्ता देखें' : 'Get Directions'}
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
                >
                  {lang === 'hi' ? 'संपर्क और पूछताछ' : 'Contact Page'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-xl border border-slate-200 overflow-hidden min-h-[280px] bg-slate-100">
              <iframe
                title={
                  lang === 'hi'
                    ? 'करण क्लीनिक इटावा मैप'
                    : 'Karan Clinic Etawah Location Map'
                }
                src={getOpenStreetMapUrl()}
                className="w-full h-full min-h-[280px] border-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
