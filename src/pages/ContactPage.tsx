import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import {
  CLINIC_INFO,
  getDirectionsUrl,
  getOpenStreetMapUrl,
  getWhatsAppUrl,
} from '../data/clinicData';
import type { Lang } from '../types/clinic';

interface ContactPageProps {
  lang: Lang;
}

export function ContactPage({ lang }: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleQuickContact = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError(lang === 'hi' ? 'कृपया अपना नाम लिखें।' : 'Please enter your name.');
      return;
    }
    if (!/^[+]?[\d\s-]{10,15}$/.test(phone.trim())) {
      setError(
        lang === 'hi'
          ? 'कृपया सही 10 अंकों का फोन नंबर लिखें।'
          : 'Please enter a valid 10-digit phone number.'
      );
      return;
    }
    if (message.trim().length < 5) {
      setError(lang === 'hi' ? 'कृपया अपना संदेश लिखें।' : 'Please enter your message.');
      return;
    }

    setSubmitted(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Header */}
      <section className="bg-white/95 border-b border-slate-200 py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold text-teal-800">
              {lang === 'hi'
                ? 'करण क्लीनिक इटावा · पता, संपर्क और मैप'
                : 'Karan Clinic Etawah · Contact & Location Map'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
              {lang === 'hi'
                ? 'इटावा में हमारा पता, मैप और रास्ता'
                : 'Visit Karan Clinic, Etawah'}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              {CLINIC_INFO.addressLine1[lang]}, {CLINIC_INFO.addressLine2[lang]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={getDirectionsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              {lang === 'hi' ? 'रास्ता देखें (Google Maps)' : 'Get Directions (Google Maps)'}
            </a>
            <a
              href={getWhatsAppUrl(
                lang === 'hi'
                  ? 'नमस्ते करण क्लीनिक, कृपया इटावा क्लीनिक की लोकेशन भेजें।'
                  : 'Hello Karan Clinic, please share your Etawah clinic location.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              {lang === 'hi' ? 'व्हाट्सएप करें' : 'WhatsApp Clinic'}
            </a>
          </div>
        </div>
      </section>

      {/* Contact Cards + Etawah Map + Quick Enquiry */}
      <section className="py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div
              className="border border-slate-200 rounded-xl p-6 space-y-3"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.93), rgba(255,255,255,0.95)), url(${CLINIC_INFO.heroImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-800 flex items-center justify-center">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                {lang === 'hi' ? 'फोन व हेल्पलाइन' : 'Phone & Helpline'}
              </h2>
              <div className="space-y-1.5 text-sm">
                <p>
                  <span className="text-slate-600">
                    {lang === 'hi' ? 'ओपीडी नंबर: ' : 'OPD Desk: '}
                  </span>
                  <a
                    href={`tel:${CLINIC_INFO.phoneRaw}`}
                    className="font-semibold text-slate-900 hover:text-teal-800 tabular-nums"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </p>
                <p>
                  <span className="text-slate-600">
                    {lang === 'hi' ? '24/7 इमरजेंसी: ' : '24/7 Emergency: '}
                  </span>
                  <a
                    href={`tel:${CLINIC_INFO.emergencyRaw}`}
                    className="font-semibold text-slate-900 hover:text-teal-800 tabular-nums"
                  >
                    {CLINIC_INFO.emergencyDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-1.5 text-slate-700 pt-1">
                  <Mail className="w-4 h-4 text-slate-500" aria-hidden="true" />
                  <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-slate-900">
                    {CLINIC_INFO.email}
                  </a>
                </p>
              </div>
            </div>

            <div
              className="border border-slate-200 rounded-xl p-6 space-y-3"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.93), rgba(255,255,255,0.95)), url(${CLINIC_INFO.wardPrivateImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-800 flex items-center justify-center">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                {lang === 'hi' ? 'क्लीनिक समय' : 'Clinic Timings'}
              </h2>
              <div className="space-y-1.5 text-sm text-slate-700 tabular-nums">
                <p>
                  <span className="font-semibold text-slate-900">
                    {lang === 'hi' ? 'सोम – शनि:' : 'Mon – Sat OPD:'}
                  </span>{' '}
                  {lang === 'hi' ? 'सुबह 8:30 – रात 8:30' : '8:30 AM – 8:30 PM'}
                </p>
                <p>
                  <span className="font-semibold text-slate-900">
                    {lang === 'hi' ? 'रविवार:' : 'Sunday OPD:'}
                  </span>{' '}
                  {lang === 'hi' ? 'सुबह 9:30 – दोपहर 2:00' : '9:30 AM – 2:00 PM'}
                </p>
                <p className="text-teal-800 font-semibold pt-1">
                  {CLINIC_INFO.emergencyHours[lang]}
                </p>
              </div>
            </div>

            <div
              className="border border-slate-200 rounded-xl p-6 space-y-3"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.93), rgba(255,255,255,0.95)), url(${CLINIC_INFO.wardIcuImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-800 flex items-center justify-center">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                {lang === 'hi' ? 'क्लीनिक पता' : 'Clinic Address'}
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                {CLINIC_INFO.addressLine1[lang]}
                <br />
                {CLINIC_INFO.addressLine2[lang]}
              </p>
              <a
                href={getDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:text-teal-900 pt-1"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                {lang === 'hi' ? 'रास्ता खोलें →' : 'Open Google Maps Directions →'}
              </a>
            </div>
          </div>

          {/* Interactive Etawah Map + Quick Enquiry Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
              <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    {lang === 'hi'
                      ? 'करण क्लीनिक लोकेशन मैप (इटावा)'
                      : 'Karan Clinic Map — Etawah, U.P.'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {CLINIC_INFO.nearLocation[lang]}
                  </p>
                </div>
                <a
                  href={getDirectionsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                  {lang === 'hi' ? 'रास्ता देखें' : 'Get Directions'}
                </a>
              </div>

              <div className="flex-1 min-h-[340px] bg-slate-100">
                <iframe
                  title={
                    lang === 'hi'
                      ? 'करण क्लीनिक इटावा मैप'
                      : 'Karan Clinic Etawah Location Map'
                  }
                  src={getOpenStreetMapUrl()}
                  className="w-full h-full min-h-[340px] border-0"
                  loading="lazy"
                />
              </div>
            </div>

            <div
              className="lg:col-span-5 border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-center"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.94), rgba(255,255,255,0.96)), url(${CLINIC_INFO.heroImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              {submitted ? (
                <div className="space-y-4">
                  <CheckCircle2 className="w-8 h-8 text-teal-700" aria-hidden="true" />
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    {lang === 'hi' ? 'संदेश भेज दिया गया' : 'Message Sent'}
                  </h2>
                  <p className="text-sm text-slate-600">
                    {lang === 'hi'
                      ? 'हमारी टीम जल्द आपसे संपर्क करेगी। तुरंत बात करने के लिए कॉल या व्हाट्सएप करें।'
                      : 'Our front desk will get back to you shortly.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    {lang === 'hi' ? 'एक और संदेश भेजें' : 'Send Another Message'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuickContact} noValidate className="space-y-4">
                  <div className="space-y-1">
                    <h2 className="font-display text-xl font-bold text-slate-900">
                      {lang === 'hi' ? 'तुरंत संदेश भेजें' : 'Quick Contact Form'}
                    </h2>
                    <p className="text-sm text-slate-600">
                      {lang === 'hi'
                        ? 'ओपीडी, डॉक्टर समय या रास्ते से जुड़ा कोई सवाल लिखें।'
                        : 'Have a question before visiting? Leave your phone and message.'}
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800"
                    >
                      {error}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-800 mb-1"
                    >
                      {lang === 'hi' ? 'आपका नाम *' : 'Your Name *'}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={lang === 'hi' ? 'पूरा नाम' : 'Full name'}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-slate-800 mb-1"
                    >
                      {lang === 'hi' ? 'फोन नंबर *' : 'Phone Number *'}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="9811452790"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-msg"
                      className="block text-sm font-medium text-slate-800 mb-1"
                    >
                      {lang === 'hi' ? 'संदेश / सवाल *' : 'Message *'}
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        lang === 'hi'
                          ? 'अपना सवाल लिखें...'
                          : 'Ask about OPD slots, doctor availability, or directions...'
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    {lang === 'hi' ? 'संदेश भेजें' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
