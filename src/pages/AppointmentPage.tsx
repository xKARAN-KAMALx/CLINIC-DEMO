import { useEffect, useState } from 'react';
import { CalendarCheck, CheckCircle2, MessageCircle, Phone, Send } from 'lucide-react';
import {
  APPOINTMENT_SLOTS,
  CLINIC_INFO,
  DOCTORS,
  TREATMENTS,
  getWhatsAppUrl,
} from '../data/clinicData';
import type { AppointmentRecord, Lang } from '../types/clinic';

interface AppointmentPageProps {
  lang: Lang;
  preselectedDoctor?: string;
  preselectedDepartment?: string;
}

const STORAGE_KEY = 'karan_clinic_appointments_v1';

export function AppointmentPage({
  lang,
  preselectedDoctor = '',
  preselectedDepartment = '',
}: AppointmentPageProps) {
  const [activeTab, setActiveTab] = useState<'appointment' | 'enquiry'>('appointment');

  const todayStr = new Date().toISOString().split('T')[0];
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState(
    preselectedDepartment || TREATMENTS[0].title.en
  );
  const [doctor, setDoctor] = useState(preselectedDoctor || DOCTORS[0].name.en);
  const [date, setDate] = useState(todayStr);
  const [timeSlot, setTimeSlot] = useState(APPOINTMENT_SLOTS[0]);
  const [visitType, setVisitType] = useState('In-Clinic OPD');
  const [notes, setNotes] = useState('');
  const [apptError, setApptError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<AppointmentRecord | null>(null);
  const [recentBookings, setRecentBookings] = useState<AppointmentRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Enquiry Form State
  const [enqName, setEnqName] = useState('');
  const [enqPhone, setEnqPhone] = useState('');
  const [enqEmail, setEnqEmail] = useState('');
  const [enqTopic, setEnqTopic] = useState('OPD Consultation & Fees');
  const [enqMessage, setEnqMessage] = useState('');
  const [enqError, setEnqError] = useState('');
  const [enqSuccess, setEnqSuccess] = useState<{
    name: string;
    topic: string;
    phone: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedDoctor) setDoctor(preselectedDoctor);
  }, [preselectedDoctor]);

  useEffect(() => {
    if (preselectedDepartment) setDepartment(preselectedDepartment);
  }, [preselectedDepartment]);

  const validatePhone = (val: string) => /^[+]?[\d\s-]{10,15}$/.test(val.trim());
  const validateEmail = (val: string) =>
    !val.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

  const handleAppointmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApptError('');

    if (patientName.trim().length < 2) {
      setApptError(
        lang === 'hi' ? 'कृपया मरीज का पूरा नाम लिखें।' : 'Please enter the patient’s full name.'
      );
      return;
    }
    if (!validatePhone(phone)) {
      setApptError(
        lang === 'hi'
          ? 'कृपया सही 10 अंकों का मोबाइल नंबर डालें।'
          : 'Please enter a valid 10-digit mobile number.'
      );
      return;
    }
    if (!validateEmail(email)) {
      setApptError(
        lang === 'hi'
          ? 'कृपया सही ईमेल लिखें या खाली छोड़ दें।'
          : 'Please enter a valid email address or leave it blank.'
      );
      return;
    }
    if (!date || date < todayStr) {
      setApptError(
        lang === 'hi' ? 'कृपया आज या आगे की तारीख चुनें।' : 'Please choose today or a future date.'
      );
      return;
    }

    const refNum = `KC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: AppointmentRecord = {
      referenceId: refNum,
      patientName: patientName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      department,
      doctor,
      date,
      timeSlot,
      visitType,
      notes: notes.trim(),
      createdAt: new Date().toLocaleString(),
    };

    const updated = [record, ...recentBookings].slice(0, 5);
    setRecentBookings(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }

    setConfirmedBooking(record);
    setPatientName('');
    setPhone('');
    setEmail('');
    setNotes('');
  };

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnqError('');

    if (enqName.trim().length < 2) {
      setEnqError(lang === 'hi' ? 'कृपया अपना नाम लिखें।' : 'Please enter your name.');
      return;
    }
    if (!validatePhone(enqPhone)) {
      setEnqError(
        lang === 'hi'
          ? 'कृपया सही 10 अंकों का फोन नंबर लिखें।'
          : 'Please enter a valid 10-digit phone number.'
      );
      return;
    }
    if (!validateEmail(enqEmail)) {
      setEnqError(
        lang === 'hi'
          ? 'कृपया सही ईमेल लिखें या खाली छोड़ दें।'
          : 'Please enter a valid email address or leave it blank.'
      );
      return;
    }
    if (enqMessage.trim().length < 5) {
      setEnqError(
        lang === 'hi' ? 'कृपया अपनी समस्या या सवाल लिखें।' : 'Please write your message.'
      );
      return;
    }

    setEnqSuccess({
      name: enqName.trim(),
      topic: enqTopic,
      phone: enqPhone.trim(),
      message: enqMessage.trim(),
    });
    setEnqName('');
    setEnqPhone('');
    setEnqEmail('');
    setEnqMessage('');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Page Header */}
      <section className="bg-white/95 border-b border-slate-200 py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold text-teal-800">
              {lang === 'hi'
                ? 'करण क्लीनिक इटावा · अपॉइंटमेंट और पूछताछ'
                : 'Karan Clinic Etawah · Appointments & Enquiry'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
              {lang === 'hi'
                ? 'अपॉइंटमेंट बुक करें या सवाल पूछें'
                : 'Book Appointment or Send Enquiry'}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              {lang === 'hi'
                ? 'डॉक्टर से मिलने का समय तय करें या वार्ड, फीस और जांच के बारे में पूछें।'
                : 'Reserve an OPD slot with our doctors or ask about wards, tests, and fees.'}
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setActiveTab('appointment')}
              className={`px-4 py-2.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'appointment'
                  ? 'bg-white text-slate-900 shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lang === 'hi' ? 'अपॉइंटमेंट फॉर्म' : 'Appointment Form'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('enquiry')}
              className={`px-4 py-2.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'enquiry'
                  ? 'bg-white text-slate-900 shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lang === 'hi' ? 'पूछताछ फॉर्म' : 'Enquiry Form'}
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form Card with subtle background image */}
          <div
            className="lg:col-span-8 border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.94), rgba(255,255,255,0.96)), url(${CLINIC_INFO.heroImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {activeTab === 'appointment' ? (
              confirmedBooking ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-7 h-7 text-teal-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-teal-800">
                        {lang === 'hi' ? 'अपॉइंटमेंट दर्ज हो गया' : 'Appointment Request Registered'}
                      </p>
                      <h2 className="font-display text-2xl font-bold text-slate-900">
                        {lang === 'hi' ? 'रजिस्ट्रेशन नंबर:' : 'Reference ID:'}{' '}
                        <span className="tabular-nums">{confirmedBooking.referenceId}</span>
                      </h2>
                      <p className="text-sm text-slate-600">
                        {lang === 'hi'
                          ? 'तुरंत कन्फर्म करने के लिए नीचे व्हाट्सएप बटन दबाकर अपनी स्लिप भेजें।'
                          : 'Tap Confirm on WhatsApp below to send your slot slip directly to our desk.'}
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-slate-200 text-sm">
                    <div>
                      <dt className="text-slate-500 text-xs">
                        {lang === 'hi' ? 'मरीज का नाम' : 'Patient Name'}
                      </dt>
                      <dd className="font-semibold text-slate-900 mt-0.5">
                        {confirmedBooking.patientName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500 text-xs">
                        {lang === 'hi' ? 'मोबाइल नंबर' : 'Phone Number'}
                      </dt>
                      <dd className="font-semibold text-slate-900 tabular-nums mt-0.5">
                        {confirmedBooking.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500 text-xs">
                        {lang === 'hi' ? 'डॉक्टर व विभाग' : 'Doctor & Department'}
                      </dt>
                      <dd className="font-semibold text-slate-900 mt-0.5">
                        {confirmedBooking.doctor} · {confirmedBooking.department}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500 text-xs">
                        {lang === 'hi' ? 'तारीख व समय' : 'Date & Time Slot'}
                      </dt>
                      <dd className="font-semibold text-slate-900 tabular-nums mt-0.5">
                        {confirmedBooking.date} · {confirmedBooking.timeSlot}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={getWhatsAppUrl(
                        `Hello Karan Clinic Etawah, Appointment Ref: ${confirmedBooking.referenceId}\nPatient: ${confirmedBooking.patientName}\nPhone: ${confirmedBooking.phone}\nDoctor: ${confirmedBooking.doctor}\nDate: ${confirmedBooking.date} (${confirmedBooking.timeSlot})`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      {lang === 'hi' ? 'व्हाट्सएप पर कन्फर्म करें' : 'Confirm on WhatsApp'}
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirmedBooking(null)}
                      className="px-4 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-700 cursor-pointer"
                    >
                      {lang === 'hi' ? 'नया अपॉइंटमेंट बुक करें' : 'Book Another Slot'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleAppointmentSubmit} noValidate className="space-y-5">
                  <div className="space-y-1">
                    <h2 className="font-display text-xl font-bold text-slate-900">
                      {lang === 'hi' ? 'ओपीडी अपॉइंटमेंट फॉर्म' : 'OPD Appointment Form'}
                    </h2>
                    <p className="text-sm text-slate-600">
                      {lang === 'hi'
                        ? 'मरीज का नाम, नंबर और तारीख भरें (* वाले खाने ज़रूरी हैं)।'
                        : 'Fill in patient details below. Fields marked * are required.'}
                    </p>
                  </div>

                  {apptError && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-sm text-rose-800"
                    >
                      {apptError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="appt-name"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        {lang === 'hi' ? 'मरीज का पूरा नाम *' : 'Patient Full Name *'}
                      </label>
                      <input
                        id="appt-name"
                        type="text"
                        required
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder={lang === 'hi' ? 'जैसे: अमित वर्मा' : 'e.g. Amit Verma'}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="appt-phone"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        {lang === 'hi' ? 'मोबाइल / व्हाट्सएप नंबर *' : 'Mobile / WhatsApp Number *'}
                      </label>
                      <input
                        id="appt-phone"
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
                        htmlFor="appt-email"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        {lang === 'hi' ? 'ईमेल (वैकल्पिक)' : 'Email (Optional)'}
                      </label>
                      <input
                        id="appt-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="example@email.com"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="appt-visit-type"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        {lang === 'hi' ? 'दिखाने का तरीका' : 'Visit Mode'}
                      </label>
                      <select
                        id="appt-visit-type"
                        value={visitType}
                        onChange={(e) => setVisitType(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                      >
                        <option value="In-Clinic OPD">
                          {lang === 'hi' ? 'क्लीनिक आकर दिखाना (OPD)' : 'In-Clinic OPD Visit'}
                        </option>
                        <option value="Video Consultation">
                          {lang === 'hi' ? 'वीडियो कॉल परामर्श' : 'Video Consultation'}
                        </option>
                        <option value="Urgent Care">
                          {lang === 'hi' ? 'तुरंत / इमरजेंसी' : 'Urgent / Same-Day'}
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="appt-dept"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        {lang === 'hi' ? 'बीमारी / विभाग चुनें' : 'Department / Issue'}
                      </label>
                      <select
                        id="appt-dept"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                      >
                        {TREATMENTS.map((t) => (
                          <option key={t.id} value={t.title.en}>
                            {t.title[lang]}
                          </option>
                        ))}
                        <option value="Ward / Admission Enquiry">
                          {lang === 'hi' ? 'वार्ड / भर्ती पूछताछ' : 'Ward / Admission'}
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="appt-doctor"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        {lang === 'hi' ? 'डॉक्टर चुनें' : 'Select Doctor'}
                      </label>
                      <select
                        id="appt-doctor"
                        value={doctor}
                        onChange={(e) => setDoctor(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                      >
                        {DOCTORS.map((d) => (
                          <option key={d.id} value={d.name.en}>
                            {d.name[lang]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="appt-date"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        {lang === 'hi' ? 'तारीख चुनें *' : 'Preferred Date *'}
                      </label>
                      <input
                        id="appt-date"
                        type="date"
                        min={todayStr}
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-700"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="appt-slot"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        {lang === 'hi' ? 'समय चुनें' : 'Preferred Time Slot'}
                      </label>
                      <select
                        id="appt-slot"
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-700"
                      >
                        {APPOINTMENT_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="appt-notes"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {lang === 'hi' ? 'बीमारी या लक्षण (वैकल्पिक)' : 'Symptoms / Note (Optional)'}
                    </label>
                    <textarea
                      id="appt-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        lang === 'hi'
                          ? 'जैसे: 3 दिन से बुखार है...'
                          : 'Briefly mention symptoms or existing medicines...'
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                    {lang === 'hi' ? 'अपॉइंटमेंट बुक करें' : 'Confirm Appointment'}
                  </button>
                </form>
              )
            ) : enqSuccess ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-7 h-7 text-teal-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-teal-800">
                      {lang === 'hi' ? 'पूछताछ प्राप्त हुई' : 'Enquiry Received'}
                    </p>
                    <h2 className="font-display text-2xl font-bold text-slate-900">
                      {lang === 'hi' ? `धन्यवाद, ${enqSuccess.name}` : `Thank you, ${enqSuccess.name}`}
                    </h2>
                    <p className="text-sm text-slate-600">
                      {lang === 'hi'
                        ? `हमारी टीम जल्द ही ${enqSuccess.phone} पर आपसे संपर्क करेगी। तुरंत जवाब के लिए व्हाट्सएप पर भेजें।`
                        : `Our coordinator will call you back on ${enqSuccess.phone} shortly.`}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={getWhatsAppUrl(
                      `Hello Karan Clinic Etawah, Enquiry from ${enqSuccess.name} (${enqSuccess.phone})\nTopic: ${enqSuccess.topic}\nMessage: ${enqSuccess.message}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    {lang === 'hi' ? 'व्हाट्सएप पर भेजें' : 'Send on WhatsApp'}
                  </a>
                  <button
                    type="button"
                    onClick={() => setEnqSuccess(null)}
                    className="px-4 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-700 cursor-pointer"
                  >
                    {lang === 'hi' ? 'एक और पूछताछ भेजें' : 'Another Enquiry'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} noValidate className="space-y-5">
                <div className="space-y-1">
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    {lang === 'hi' ? 'क्लीनिक व वार्ड पूछताछ फॉर्म' : 'General & Ward Enquiry Form'}
                  </h2>
                  <p className="text-sm text-slate-600">
                    {lang === 'hi'
                      ? 'वार्ड चार्ज, जांच रेट या डॉक्टर की उपलब्धता के बारे में पूछें।'
                      : 'Ask about treatment availability, lab test charges, or ward beds.'}
                  </p>
                </div>

                {enqError && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-sm text-rose-800"
                  >
                    {enqError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enq-name"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {lang === 'hi' ? 'आपका नाम *' : 'Your Full Name *'}
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      required
                      value={enqName}
                      onChange={(e) => setEnqName(e.target.value)}
                      placeholder={lang === 'hi' ? 'जैसे: सुनीता रावत' : 'e.g. Sunita Rawat'}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enq-phone"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {lang === 'hi' ? 'मोबाइल नंबर *' : 'Phone Number *'}
                    </label>
                    <input
                      id="enq-phone"
                      type="tel"
                      required
                      value={enqPhone}
                      onChange={(e) => setEnqPhone(e.target.value)}
                      placeholder="9811452790"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enq-email"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {lang === 'hi' ? 'ईमेल (वैकल्पिक)' : 'Email (Optional)'}
                    </label>
                    <input
                      id="enq-email"
                      type="email"
                      value={enqEmail}
                      onChange={(e) => setEnqEmail(e.target.value)}
                      placeholder="example@email.com"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enq-topic"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {lang === 'hi' ? 'विषय चुनें' : 'Enquiry Topic'}
                    </label>
                    <select
                      id="enq-topic"
                      value={enqTopic}
                      onChange={(e) => setEnqTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                    >
                      <option value="OPD Consultation & Fees">
                        {lang === 'hi' ? 'ओपीडी व डॉक्टर फीस' : 'OPD Consultation & Fees'}
                      </option>
                      <option value="Ward & ICU Bed Availability">
                        {lang === 'hi' ? 'वार्ड व आईसीयू बेड जानकारी' : 'Ward & ICU Availability'}
                      </option>
                      <option value="Pathology Lab & Home Collection">
                        {lang === 'hi' ? 'खून जांच व घर से सैंपल' : 'Lab Tests & Home Pickup'}
                      </option>
                      <option value="Other Medical Enquiry">
                        {lang === 'hi' ? 'अन्य सवाल' : 'Other Question'}
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enq-msg"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    {lang === 'hi' ? 'आपका संदेश *' : 'Your Message *'}
                  </label>
                  <textarea
                    id="enq-msg"
                    rows={4}
                    required
                    value={enqMessage}
                    onChange={(e) => setEnqMessage(e.target.value)}
                    placeholder={
                      lang === 'hi'
                        ? 'अपना सवाल लिखें...'
                        : 'Write your question about treatment, ward charges, or doctor availability...'
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  {lang === 'hi' ? 'पूछताछ भेजें' : 'Submit Enquiry'}
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Instant WhatsApp + Call + Recent Bookings */}
          <div className="lg:col-span-4 space-y-6">
            <div
              className="border border-slate-200 rounded-xl p-6 space-y-4"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.93), rgba(255,255,255,0.95)), url(${CLINIC_INFO.wardPrivateImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <h2 className="font-display text-lg font-bold text-slate-900">
                {lang === 'hi' ? 'सीधा व्हाट्सएप व कॉल' : 'Direct WhatsApp & Call'}
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                {lang === 'hi'
                  ? 'फॉर्म भरने की जगह सीधे व्हाट्सएप मैसेज या फोन कॉल से भी बुकिंग कर सकते हैं।'
                  : 'Prefer booking directly from your phone? Tap below to message or call us.'}
              </p>

              <div className="space-y-2.5 pt-1">
                <a
                  href={getWhatsAppUrl(
                    lang === 'hi'
                      ? 'नमस्ते करण क्लीनिक इटावा, मुझे आज का अपॉइंटमेंट बुक करना है।'
                      : 'Hello Karan Clinic Etawah, I want to book an appointment today.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  {lang === 'hi' ? 'व्हाट्सएप बुकिंग' : 'Instant WhatsApp Booking'}
                </a>

                <a
                  href={`tel:${CLINIC_INFO.phoneRaw}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-teal-700" aria-hidden="true" />
                  {lang === 'hi' ? 'कॉल:' : 'Call'} {CLINIC_INFO.phoneDisplay}
                </a>
              </div>

              <div className="pt-3 border-t border-slate-200 text-xs text-slate-600 space-y-1">
                <p className="font-semibold text-slate-800">
                  {lang === 'hi' ? '24/7 इमरजेंसी नंबर (इटावा)' : '24/7 Emergency Number'}
                </p>
                <p className="tabular-nums">{CLINIC_INFO.emergencyDisplay}</p>
              </div>
            </div>

            {recentBookings.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  {lang === 'hi' ? 'आपकी पिछली बुकिंग' : 'Your Recent Bookings'}
                </h3>
                <ul className="divide-y divide-slate-100 text-xs">
                  {recentBookings.map((b) => (
                    <li key={b.referenceId} className="py-2.5 space-y-1">
                      <div className="flex items-center justify-between font-semibold text-slate-900">
                        <span className="tabular-nums">{b.referenceId}</span>
                        <span className="tabular-nums text-teal-800">{b.date}</span>
                      </div>
                      <p className="text-slate-700">
                        {b.patientName} · {b.doctor}
                      </p>
                      <p className="text-slate-500 tabular-nums">{b.timeSlot}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
