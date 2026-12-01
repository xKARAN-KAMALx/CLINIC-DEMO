import { useMemo, useState } from 'react';
import { CalendarCheck, MessageCircle, Search } from 'lucide-react';
import { TREATMENTS, getWhatsAppUrl } from '../data/clinicData';
import type { Lang, PageRoute } from '../types/clinic';

interface TreatmentsPageProps {
  lang: Lang;
  onNavigate: (page: PageRoute, options?: { doctor?: string; department?: string }) => void;
}

const CATEGORIES: {
  id: 'All' | 'General & Chronic' | 'Cardio & Respiratory' | 'Family & Maternal' | 'Ortho & Diagnostics';
  en: string;
  hi: string;
}[] = [
  { id: 'All', en: 'All', hi: 'सभी' },
  { id: 'General & Chronic', en: 'Fever, Sugar & BP', hi: 'बुखार व शुगर' },
  { id: 'Cardio & Respiratory', en: 'Heart & Breathing', hi: 'दिल व सांस' },
  { id: 'Family & Maternal', en: 'Child & Women', hi: 'बच्चे व महिलाएं' },
  { id: 'Ortho & Diagnostics', en: 'Bone, Skin & Lab', hi: 'हड्डी, स्किन व लैब' },
];

export function TreatmentsPage({ lang, onNavigate }: TreatmentsPageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]['id']>('All');
  const [query, setQuery] = useState('');

  const filteredTreatments = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TREATMENTS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.title.en.toLowerCase().includes(q) ||
        item.title.hi.toLowerCase().includes(q) ||
        item.summary.en.toLowerCase().includes(q) ||
        item.summary.hi.toLowerCase().includes(q) ||
        item.conditions.en.some((c) => c.toLowerCase().includes(q)) ||
        item.conditions.hi.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Page Header */}
      <section className="bg-white/95 border-b border-slate-200 py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-semibold text-teal-800">
              {lang === 'hi'
                ? 'करण क्लीनिक इटावा · किन बीमारियों का इलाज होता है'
                : 'Karan Clinic Etawah · Diseases & Treatments'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
              {lang === 'hi'
                ? 'किन बीमारियों का इलाज होता है'
                : 'Conditions & Diseases We Treat'}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              {lang === 'hi'
                ? 'बुखार, डेंगू, शुगर, बीपी, बच्चों की देखभाल से लेकर हड्डी व महिला रोग तक सभी इलाज एक ही छत के नीचे।'
                : 'Find your medical concern below and book an OPD visit or ask directly on WhatsApp.'}
            </p>
          </div>

          {/* Search & Category Filter Bar */}
          <div className="pt-1 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto">
              {CATEGORIES.map((category) => {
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

            <div className="relative w-full lg:w-80">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === 'hi'
                    ? 'बीमारी खोजें (जैसे बुखार, शुगर, घुटना)'
                    : 'Search (e.g. fever, sugar, knee)'
                }
                aria-label={lang === 'hi' ? 'बीमारी खोजें' : 'Search diseases or treatments'}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Treatments Directory with visible background images on every card */}
      <section className="py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredTreatments.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
              <p className="font-display text-lg font-semibold text-slate-900">
                {lang === 'hi'
                  ? `“${query}” के लिए कोई विभाग नहीं मिला`
                  : `No matching treatment found for “${query}”`}
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSelectedCategory('All');
                  }}
                  className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
                >
                  {lang === 'hi' ? 'सभी दिखाएं' : 'Reset Filters'}
                </button>
                <a
                  href={getWhatsAppUrl(`Hello Karan Clinic, I need treatment advice for: ${query}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg"
                >
                  {lang === 'hi' ? 'व्हाट्सएप पर पूछें' : 'Ask on WhatsApp'}
                </a>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredTreatments.map((item) => (
                <article
                  key={item.id}
                  className="border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-xs"
                  style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.92), rgba(255,255,255,0.95)), url(${item.bgImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                >
                  <div className="space-y-3.5">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-teal-800">
                        {item.categoryLabel[lang]}
                      </p>
                      <h2 className="font-display text-xl font-bold text-slate-900">
                        {item.title[lang]}
                      </h2>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {item.summary[lang]}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-200/80">
                      <div>
                        <h3 className="text-xs font-semibold text-slate-900 mb-2">
                          {lang === 'hi' ? 'प्रमुख बीमारियां' : 'Conditions Treated'}
                        </h3>
                        <ul className="space-y-1.5 text-sm text-slate-700">
                          {item.conditions[lang].map((cond) => (
                            <li key={cond} className="flex items-start gap-2">
                              <span className="text-teal-700 font-semibold" aria-hidden="true">
                                —
                              </span>
                              <span>{cond}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-xs font-semibold text-slate-900 mb-2">
                          {lang === 'hi' ? 'जांच व सुविधाएं' : 'Tests & Care'}
                        </h3>
                        <ul className="space-y-1.5 text-sm text-slate-700">
                          {item.careHighlights[lang].map((hl) => (
                            <li key={hl} className="flex items-start gap-2">
                              <span className="text-slate-400" aria-hidden="true">
                                ·
                              </span>
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-slate-600">
                      {lang === 'hi' ? 'डॉक्टर:' : 'Doctor:'}{' '}
                      <span className="font-semibold text-slate-900">
                        {item.leadSpecialist[lang]}
                      </span>
                    </p>
                    <div className="flex items-center gap-2">
                      <a
                        href={getWhatsAppUrl(
                          `Hello Karan Clinic Etawah, I want to enquire about: ${item.title[lang]}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        {lang === 'hi' ? 'व्हाट्सएप' : 'WhatsApp'}
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate('appointments', {
                            department: item.title.en,
                            doctor: item.leadSpecialist.en,
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <CalendarCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        {lang === 'hi' ? 'बुक करें' : 'Book OPD'}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
