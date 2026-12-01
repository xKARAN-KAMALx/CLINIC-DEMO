import { useMemo, useState } from 'react';
import { Clock, MessageCircle, Phone } from 'lucide-react';
import { ClinicImage } from '../components/ClinicImage';
import { CLINIC_INFO, WARDS, getWhatsAppUrl } from '../data/clinicData';
import type { Lang, PageRoute } from '../types/clinic';

interface WardsPageProps {
  lang: Lang;
  onNavigate: (page: PageRoute, options?: { doctor?: string; department?: string }) => void;
}

const WARD_CATEGORIES: {
  id: 'All Facilities' | 'Inpatient Wards' | 'Critical & Emergency' | 'Diagnostics & Support';
  en: string;
  hi: string;
}[] = [
  { id: 'All Facilities', en: 'All Facilities', hi: 'सभी सुविधाएं' },
  { id: 'Inpatient Wards', en: 'Inpatient Wards', hi: 'भर्ती वार्ड' },
  { id: 'Critical & Emergency', en: 'ICU & Emergency', hi: 'आईसीयू व इमरजेंसी' },
  { id: 'Diagnostics & Support', en: 'Lab & Medical Store', hi: 'लैब व मेडिकल स्टोर' },
];

export function WardsPage({ lang, onNavigate }: WardsPageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof WARD_CATEGORIES)[number]['id']>('All Facilities');

  const filteredWards = useMemo(() => {
    if (selectedCategory === 'All Facilities') return WARDS;
    return WARDS.filter((w) => w.category === selectedCategory);
  }, [selectedCategory]);

  const featuredVisualWards = WARDS.filter(
    (w) => w.id === 'private-deluxe-suite' || w.id === 'icu-critical-care'
  );

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Header */}
      <section className="bg-white/95 border-b border-slate-200 py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-semibold text-teal-800">
              {lang === 'hi'
                ? 'करण क्लीनिक इटावा · वार्ड, आईसीयू और लैब'
                : 'Karan Clinic Etawah · Wards, ICU & Diagnostics'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
              {lang === 'hi'
                ? 'साफ भर्ती वार्ड, 24/7 आईसीयू व जांच लैब'
                : 'Clean Wards, 24/7 ICU & On-Site Lab'}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              {lang === 'hi'
                ? 'जनरल वार्ड से लेकर एसी प्राइवेट रूम, आईसीयू, प्रसूति वार्ड, एक्स-रे व 24 घंटे मेडिकल स्टोर तक सभी सुविधाएं उपलब्ध हैं।'
                : 'Affordable General beds, AC Private rooms, 6-bed Critical Care ICU, maternity ward, X-Ray, and 24/7 pharmacy.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto">
              {WARD_CATEGORIES.map((category) => {
                const active = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {category[lang]}
                  </button>
                );
              })}
            </div>

            <a
              href={`tel:${CLINIC_INFO.emergencyRaw}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 tabular-nums whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
              {lang === 'hi' ? 'बेड पूछताछ:' : 'Bed Desk:'} {CLINIC_INFO.emergencyDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* Featured Photography Showcase */}
      {selectedCategory === 'All Facilities' && (
        <section className="py-8 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {featuredVisualWards.map((ward) => (
                <div
                  key={ward.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/10] w-full bg-slate-100">
                    <ClinicImage
                      src={ward.image}
                      alt={ward.name[lang]}
                      className="w-full h-full object-cover"
                      fallbackTitle={ward.name[lang]}
                      fallbackSubtitle={ward.bedCount[lang]}
                    />
                  </div>
                  <div className="p-6 space-y-1.5">
                    <p className="text-xs text-slate-500 tabular-nums">
                      {ward.categoryLabel[lang]} · {ward.bedCount[lang]}
                    </p>
                    <h2 className="font-display text-xl font-bold text-slate-900">
                      {ward.name[lang]}
                    </h2>
                    <p className="text-sm text-slate-600">{ward.summary[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Full Ward & Facility Cards with Background Images */}
      <section className="py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredWards.map((ward) => (
              <article
                key={ward.id}
                className="border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-xs"
                style={{
                  backgroundImage: `linear-gradient(rgba(255,255,255,0.92), rgba(255,255,255,0.95)), url(${ward.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <p className="text-xs text-teal-800 font-medium tabular-nums">
                      {ward.categoryLabel[lang]} · {ward.bedCount[lang]}
                    </p>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {ward.name[lang]}
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed">{ward.summary[lang]}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-200/80 space-y-2">
                    <p className="text-xs font-semibold text-slate-900">
                      {lang === 'hi' ? 'उपलब्ध सुविधाएं' : 'Included Facilities'}
                    </p>
                    <ul className="space-y-1.5 text-sm text-slate-700">
                      {ward.amenities[lang].map((amenity) => (
                        <li key={amenity} className="flex items-start gap-2">
                          <span className="text-teal-700 font-semibold" aria-hidden="true">
                            —
                          </span>
                          <span>{amenity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                  <p className="flex items-center gap-1.5 text-xs text-slate-600 tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-teal-700 shrink-0" aria-hidden="true" />
                    <span>
                      {lang === 'hi' ? 'मिलने का समय:' : 'Visiting:'}{' '}
                      {ward.visitingHours[lang]}
                    </span>
                  </p>
                  <div className="flex items-center gap-2">
                    <a
                      href={getWhatsAppUrl(
                        `Hello Karan Clinic Etawah, please share bed availability & charges for: ${ward.name.en}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      {lang === 'hi' ? 'बेड पूछें' : 'WhatsApp Bed'}
                    </a>
                    <button
                      type="button"
                      onClick={() => onNavigate('appointments', { department: ward.name.en })}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {lang === 'hi' ? 'पूछताछ' : 'Enquire'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
