import { CalendarCheck, Clock, MessageCircle } from 'lucide-react';
import { ClinicImage } from '../components/ClinicImage';
import { CLINIC_INFO, DOCTORS, QUICK_HIGHLIGHTS, getWhatsAppUrl } from '../data/clinicData';
import type { Lang, PageRoute } from '../types/clinic';

interface DoctorsPageProps {
  lang: Lang;
  onNavigate: (page: PageRoute, options?: { doctor?: string; department?: string }) => void;
}

export function DoctorsPage({ lang, onNavigate }: DoctorsPageProps) {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* About Karan Clinic Header */}
      <section className="bg-white/95 border-b border-slate-200 py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-semibold text-teal-800">
              {lang === 'hi'
                ? 'करण क्लीनिक इटावा · हमारे डॉक्टर और परिचय'
                : 'Karan Clinic Etawah · About & Doctors'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
              {lang === 'hi'
                ? 'वरिष्ठ डॉ. करण शर्मा और विशेषज्ञ मेडिकल टीम'
                : 'Senior Dr. Karan Sharma & Specialist Team'}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              {lang === 'hi'
                ? '2008 से इटावा में परिवारों की सेवा में। हमारे अनुभवी डॉक्टर आपकी बात ध्यान से सुनते हैं और कम से कम ज़रूरी दवा व सही जांच से इलाज करते हैं।'
                : 'Serving Etawah families since 2008. Our doctors listen patiently, explain reports in simple language, and provide honest, ethical treatment.'}
            </p>
          </div>

          <div
            className="lg:col-span-5 border border-slate-200 rounded-xl p-6 space-y-3"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.93), rgba(255,255,255,0.95)), url(${CLINIC_INFO.heroImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <h2 className="font-display text-base font-semibold text-slate-900">
              {lang === 'hi' ? 'हमें क्यों चुनें' : 'Why Choose Karan Clinic'}
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {QUICK_HIGHLIGHTS.map((item) => (
                <li key={item.num} className="flex items-start gap-2">
                  <span className="text-teal-700 font-semibold tabular-nums" aria-hidden="true">
                    {item.num}.
                  </span>
                  <span>
                    <strong className="text-slate-900">{item.title[lang]}</strong> —{' '}
                    {item.sub[lang]}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {DOCTORS.map((doc) => (
              <article
                key={doc.id}
                className="border border-slate-200 rounded-xl overflow-hidden flex flex-col sm:flex-row items-stretch"
                style={{
                  backgroundImage: `linear-gradient(rgba(255,255,255,0.94), rgba(255,255,255,0.96)), url(${doc.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <div className="sm:w-52 shrink-0 aspect-[3/4] sm:aspect-auto bg-slate-100">
                  <ClinicImage
                    src={doc.image}
                    alt={`${doc.name[lang]} — ${doc.role[lang]}`}
                    className="w-full h-full object-cover object-top"
                    fallbackTitle={doc.name[lang]}
                    fallbackSubtitle={doc.qualifications}
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <p className="text-xs text-slate-600 tabular-nums">
                      {doc.experienceYears}+{' '}
                      {lang === 'hi' ? 'वर्ष अनुभव' : 'Years Experience'} ·{' '}
                      {doc.languages[lang]}
                    </p>
                    <div>
                      <h2 className="font-display text-xl font-bold text-slate-900">
                        {doc.name[lang]}
                      </h2>
                      <p className="text-sm font-medium text-teal-800">{doc.role[lang]}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{doc.qualifications}</p>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">{doc.bio[lang]}</p>

                    <div className="pt-2 space-y-1.5">
                      <p className="text-xs text-slate-600">
                        {lang === 'hi' ? 'विशेषता:' : 'Focus:'}{' '}
                        <span className="text-slate-800 font-medium">
                          {doc.specialties[lang].join(' · ')}
                        </span>
                      </p>
                      <p className="flex items-center gap-1.5 text-xs text-slate-700 tabular-nums">
                        <Clock className="w-3.5 h-3.5 text-teal-700 shrink-0" aria-hidden="true" />
                        <span>{doc.opdTimings[lang]}</span>
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onNavigate('appointments', { doctor: doc.name.en })}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <CalendarCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      {lang === 'hi' ? 'अपॉइंटमेंट लें' : 'Book Visit'}
                    </button>
                    <a
                      href={getWhatsAppUrl(
                        `Hello Karan Clinic Etawah, I want to book an appointment with ${doc.name.en}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      {lang === 'hi' ? 'व्हाट्सएप स्लॉट' : 'WhatsApp Slot'}
                    </a>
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
