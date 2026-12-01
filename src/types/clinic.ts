export type Lang = 'en' | 'hi';

export type PageRoute =
  | 'home'
  | 'treatments'
  | 'doctors'
  | 'wards'
  | 'appointments'
  | 'contact';

export interface BiText {
  en: string;
  hi: string;
}

export interface TreatmentItem {
  id: string;
  title: BiText;
  category: 'General & Chronic' | 'Cardio & Respiratory' | 'Family & Maternal' | 'Ortho & Diagnostics';
  categoryLabel: BiText;
  summary: BiText;
  conditions: { en: string[]; hi: string[] };
  careHighlights: { en: string[]; hi: string[] };
  leadSpecialist: BiText;
  bgImage: string;
}

export interface DoctorProfile {
  id: string;
  name: BiText;
  role: BiText;
  qualifications: string;
  experienceYears: number;
  opdTimings: BiText;
  languages: BiText;
  specialties: { en: string[]; hi: string[] };
  bio: BiText;
  image: string;
}

export interface WardFacility {
  id: string;
  name: BiText;
  category: 'Inpatient Wards' | 'Critical & Emergency' | 'Diagnostics & Support';
  categoryLabel: BiText;
  bedCount: BiText;
  visitingHours: BiText;
  summary: BiText;
  amenities: { en: string[]; hi: string[] };
  image: string;
}

export interface AppointmentRecord {
  referenceId: string;
  patientName: string;
  phone: string;
  email: string;
  department: string;
  doctor: string;
  date: string;
  timeSlot: string;
  visitType: string;
  notes: string;
  createdAt: string;
}
