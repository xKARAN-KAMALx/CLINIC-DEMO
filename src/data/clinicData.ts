import heroClinicImg from '../assets/images/hero_karan_clinic_1796128385538.jpg';
import doctorKaranImg from '../assets/images/doctor_karan_lead_1796128386085.jpg';
import doctorPriyaImg from '../assets/images/doctor_anjali_pediatric_1796128386772.jpg';
import doctorRohitImg from '../assets/images/doctor_rohit_ortho_1796128387204.jpg';
import wardPrivateImg from '../assets/images/ward_private_suite_1796128386841.jpg';
import wardIcuImg from '../assets/images/ward_icu_facility_1796128387438.jpg';
import type { DoctorProfile, Lang, TreatmentItem, WardFacility } from '../types/clinic';

export const CLINIC_INFO = {
  name: { en: 'Karan Clinic', hi: 'करण क्लीनिक' },
  seniorDoctorLine: {
    en: 'Senior Dr: Karan Sharma (MBBS, MD · 18+ Yrs)',
    hi: 'वरिष्ठ डॉक्टर: डॉ. करण शर्मा (MBBS, MD · 18+ वर्ष अनुभव)',
  },
  nearLocation: {
    en: 'Near Shastri Chauraha, Civil Lines, Etawah (U.P.)',
    hi: 'शास्त्री चौराहा के पास, सिविल लाइन्स, इटावा (उ.प्र.)',
  },
  tagline: {
    en: 'Trusted family doctor, specialist OPD, lab tests & 24/7 wards in Etawah.',
    hi: 'इटावा में भरोसेमंद डॉक्टर, जांच लैब और 24/7 भर्ती व इमरजेंसी सुविधा।',
  },
  phoneDisplay: '+91 98114 52790',
  phoneRaw: '+919811452790',
  emergencyDisplay: '+91 5688 254200',
  emergencyRaw: '+915688254200',
  whatsappNumber: '919811452790',
  email: 'appointments@karanclinic.in',
  addressLine1: {
    en: 'Near Shastri Chauraha, Civil Lines Main Road',
    hi: 'शास्त्री चौराहा के पास, सिविल लाइन्स मेन रोड',
  },
  addressLine2: {
    en: 'Etawah, Uttar Pradesh 206001',
    hi: 'इटावा, उत्तर प्रदेश 206001',
  },
  opdHours: {
    en: 'Mon – Sat: 8:30 AM – 8:30 PM · Sun: 9:30 AM – 2:00 PM',
    hi: 'सोम – शनि: सुबह 8:30 – रात 8:30 · रवि: सुबह 9:30 – दोपहर 2:00',
  },
  emergencyHours: {
    en: '24/7 Emergency, Trauma & ICU Open',
    hi: '24 घंटे इमरजेंसी, भर्ती और आईसीयू खुला है',
  },
  // Etawah, Uttar Pradesh coordinates (Shastri Chauraha / Civil Lines area)
  mapCoords: {
    lat: 26.7855,
    lng: 79.0215,
    bbox: '79.0050,26.7740,79.0380,26.7970',
  },
  heroImage: heroClinicImg,
  wardPrivateImage: wardPrivateImg,
  wardIcuImage: wardIcuImg,
  doctorKaranImage: doctorKaranImg,
};

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Hello Karan Clinic Etawah, I want to book an appointment.';
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    customMessage || defaultMsg
  )}`;
}

export function getDirectionsUrl(): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${CLINIC_INFO.mapCoords.lat},${CLINIC_INFO.mapCoords.lng}`;
}

export function getOpenStreetMapUrl(): string {
  return `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(
    CLINIC_INFO.mapCoords.bbox
  )}&layer=mapnik&marker=${CLINIC_INFO.mapCoords.lat},${CLINIC_INFO.mapCoords.lng}`;
}

export const KEY_METRICS = [
  {
    value: '18+ Yrs',
    valueHi: '18+ वर्ष',
    label: { en: 'Senior Dr. Karan Sharma', hi: 'वरिष्ठ डॉ. करण शर्मा' },
  },
  {
    value: '24/7',
    valueHi: '24 घंटे',
    label: { en: 'Emergency & Wards Open', hi: 'इमरजेंसी व वार्ड सुविधा' },
  },
  {
    value: '8+',
    valueHi: '8+ विभाग',
    label: { en: 'Specialist Departments', hi: 'विशेषज्ञ इलाज सेवाएं' },
  },
  {
    value: 'Etawah',
    valueHi: 'इटावा',
    label: { en: 'Near Shastri Chauraha', hi: 'शास्त्री चौराहा के पास' },
  },
];

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'general-medicine-fever',
    title: {
      en: 'Fever, Dengue, Typhoid & Infections',
      hi: 'बुखार, डेंगू, टाइफाइड व इन्फेक्शन',
    },
    category: 'General & Chronic',
    categoryLabel: { en: 'General Medicine', hi: 'जनरल मेडिसिन' },
    summary: {
      en: 'Fast checkup and proper treatment for viral fever, dengue, malaria, stomach infection, and weakness.',
      hi: 'तेज़ बुखार, डेंगू, मलेरिया, टाइफाइड, पेट खराब और कमज़ोरी की तुरंत जांच और सही इलाज।',
    },
    conditions: {
      en: [
        'Dengue, Malaria & Typhoid',
        'Viral Flu, Cold & Throat Pain',
        'Stomach Pain, Acidity & Vomiting',
        'Weakness, Anemia & Vitamin Check',
      ],
      hi: [
        'डेंगू, मलेरिया और टाइफाइड बुखार',
        'वायरल फ्लू, जुकाम और गले का दर्द',
        'पेट दर्द, गैस, एसिडिटी और उल्टी-दस्त',
        'कमज़ोरी, खून की कमी और विटामिन जांच',
      ],
    },
    careHighlights: {
      en: ['Same-day blood test report', 'Drip & fever monitoring bed', 'Clear prescription'],
      hi: ['उसी दिन खून जांच रिपोर्ट', 'ग्लूकोज़ ड्रिप व निगरानी बेड', 'कम व सही दवाई'],
    },
    leadSpecialist: { en: 'Dr. Karan Sharma', hi: 'डॉ. करण शर्मा' },
    bgImage: heroClinicImg,
  },
  {
    id: 'diabetes-thyroid',
    title: {
      en: 'Sugar (Diabetes), Thyroid & BP',
      hi: 'शुगर (डायबिटीज), थायराइड व बीपी',
    },
    category: 'General & Chronic',
    categoryLabel: { en: 'Sugar & Thyroid', hi: 'शुगर व थायराइड' },
    summary: {
      en: 'Complete control plan for diabetes, thyroid imbalance, high cholesterol, and daily blood pressure.',
      hi: 'शुगर, थायराइड, कोलेस्ट्रॉल और ब्लड प्रेशर को कंट्रोल रखने के लिए आसान और नियमित इलाज।',
    },
    conditions: {
      en: [
        'Sugar / Diabetes Control',
        'Thyroid (Hypo & Hyper)',
        'High Cholesterol & Fatty Liver',
        'Weight & Weakness Issues',
      ],
      hi: [
        'शुगर (डायबिटीज) की जांच व कंट्रोल',
        'थायराइड (कम या ज़्यादा होना)',
        'कोलेस्ट्रॉल और फैटी लिवर',
        'वज़न घटना-बढ़ना व थकान',
      ],
    },
    careHighlights: {
      en: ['HbA1c & fasting lab test', 'Simple Indian diet chart', 'Regular follow-up'],
      hi: ['HbA1c और शुगर जांच लैब', 'आसान घर का डाइट चार्ट', 'नियमित जांच सुविधा'],
    },
    leadSpecialist: { en: 'Dr. Karan Sharma', hi: 'डॉ. करण शर्मा' },
    bgImage: doctorKaranImg,
  },
  {
    id: 'heart-hypertension',
    title: {
      en: 'Heart Checkup, Chest Pain & BP',
      hi: 'दिल की जांच, सीने में दर्द व बीपी',
    },
    category: 'Cardio & Respiratory',
    categoryLabel: { en: 'Heart & BP', hi: 'दिल व बीपी' },
    summary: {
      en: 'Immediate ECG test, blood pressure management, and chest pain emergency care.',
      hi: 'सीने में दर्द, घबराहट, धड़कन तेज़ होने और हाई बीपी के लिए तुरंत ईसीजी और इलाज।',
    },
    conditions: {
      en: [
        'High / Low Blood Pressure',
        'Chest Pain & Palpitations',
        'Heart Risk Checkup',
        'Post-Hospital Follow-Up',
      ],
      hi: [
        'हाई या लो ब्लड प्रेशर (BP)',
        'सीने में दर्द, जलन और घबराहट',
        'हार्ट अटैक से बचाव की जांच',
        'अस्पताल के बाद की देखभाल',
      ],
    },
    careHighlights: {
      en: ['Digital ECG in 10 minutes', '24/7 emergency stabilization', 'BP monitoring'],
      hi: ['10 मिनट में डिजिटल ईसीजी (ECG)', '24 घंटे इमरजेंसी संभाल', 'बीपी कंट्रोल प्लान'],
    },
    leadSpecialist: { en: 'Dr. Rohit Kumar', hi: 'डॉ. रोहित कुमार' },
    bgImage: wardIcuImg,
  },
  {
    id: 'respiratory-asthma',
    title: {
      en: 'Asthma, Cough & Breathing Trouble',
      hi: 'दमा (अस्थमा), खांसी व सांस फूलना',
    },
    category: 'Cardio & Respiratory',
    categoryLabel: { en: 'Chest & Lungs', hi: 'सांस व फेफड़े' },
    summary: {
      en: 'Nebulization, oxygen support, and chest care for chronic cough, asthma, and lung infection.',
      hi: 'पुरानी खांसी, दमा, निमोनिया और सांस फूलने पर भाप (नेबुलाइज़र), ऑक्सीजन व एक्स-रे सुविधा।',
    },
    conditions: {
      en: [
        'Asthma & Wheezing',
        'Long-Term Cough & Phlegm',
        'Pneumonia & Chest Infection',
        'Dust & Weather Allergy',
      ],
      hi: [
        'दमा (अस्थमा) और सीटी जैसी सांस',
        'पुरानी खांसी और बलगम',
        'निमोनिया और छाती में इन्फेक्शन',
        'धूल व मौसम की एलर्जी',
      ],
    },
    careHighlights: {
      en: ['Nebulizer & oxygen bay', 'Digital chest X-ray', 'Inhaler guidance'],
      hi: ['नेबुलाइज़र और ऑक्सीजन सुविधा', 'डिजिटल छाती का एक्स-रे', 'इनहेलर की सही जानकारी'],
    },
    leadSpecialist: { en: 'Dr. Karan Sharma', hi: 'डॉ. करण शर्मा' },
    bgImage: wardPrivateImg,
  },
  {
    id: 'pediatric-child-care',
    title: {
      en: 'Child Specialist & Vaccination',
      hi: 'बच्चों का इलाज व टीकाकरण',
    },
    category: 'Family & Maternal',
    categoryLabel: { en: 'Child Care', hi: 'शिशु व बाल रोग' },
    summary: {
      en: 'Gentle checkups for newborns and children, fever care, growth tracking, and all vaccines.',
      hi: 'नवजात शिशु से लेकर बड़े बच्चों तक बुखार, खांसी, कमज़ोरी और सभी ज़रूरी टीकों की सुविधा।',
    },
    conditions: {
      en: [
        'Newborn Care & Jaundice',
        'Child Fever, Cough & Vomiting',
        'All Child Vaccines (Teekakaran)',
        'Child Weight & Nutrition',
      ],
      hi: [
        'नवजात शिशु की देखभाल व पीलिया',
        'बच्चों का बुखार, खांसी व उल्टी-दस्त',
        'बच्चों का पूरा टीकाकरण',
        'बच्चे का वज़न, भूख व ग्रोथ जांच',
      ],
    },
    careHighlights: {
      en: ['Safe cold-chain vaccines', 'Child-friendly OPD', '24/7 fever observation'],
      hi: ['सुरक्षित फ्रिज-चेन टीके', 'बच्चों के लिए आरामदायक ओपीडी', '24 घंटे बुखार निगरानी'],
    },
    leadSpecialist: { en: 'Dr. Priya Sharma', hi: 'डॉ. प्रिया शर्मा' },
    bgImage: doctorPriyaImg,
  },
  {
    id: 'women-maternity',
    title: {
      en: "Women's Health, Pregnancy & PCOS",
      hi: 'महिला रोग, प्रेग्नेंसी व पीसीओएस',
    },
    category: 'Family & Maternal',
    categoryLabel: { en: 'Women & Maternity', hi: 'महिला व प्रसूति' },
    summary: {
      en: 'Private and caring checkups by female doctor for pregnancy, periods, PCOS, and women’s health.',
      hi: 'महिला डॉक्टर द्वारा प्रेग्नेंसी जांच, मासिक धर्म की परेशानी, पीसीओएस और कमज़ोरी का इलाज।',
    },
    conditions: {
      en: [
        'Pregnancy & Delivery Care',
        'Irregular Periods & PCOS',
        'White Discharge & UTI',
        'Hemoglobin & Calcium Deficiency',
      ],
      hi: [
        'गर्भावस्था (प्रेग्नेंसी) जांच व डिलीवरी',
        'अनियमित पीरियड्स व पीसीओएस (PCOS)',
        'सफेद पानी व पेशाब इन्फेक्शन',
        'खून व कैल्शियम की कमी',
      ],
    },
    careHighlights: {
      en: ['Lady doctor consultation', 'Clean maternity ward', 'Blood & prenatal tests'],
      hi: ['महिला डॉक्टर से परामर्श', 'साफ-सुथरा मैटरनिटी वार्ड', 'गर्भावस्था की सभी जांचें'],
    },
    leadSpecialist: { en: 'Dr. Neha Verma', hi: 'डॉ. नेहा वर्मा' },
    bgImage: wardPrivateImg,
  },
  {
    id: 'orthopedics-joints',
    title: {
      en: 'Knee, Back Pain & Fracture Care',
      hi: 'हड्डी, कमर, घुटने का दर्द व प्लास्टर',
    },
    category: 'Ortho & Diagnostics',
    categoryLabel: { en: 'Bone & Joints', hi: 'हड्डी व जोड़ रोग' },
    summary: {
      en: 'Treatment for knee arthritis, back pain, sciatica, sprains, and fracture plastering.',
      hi: 'घुटनों का दर्द, कमर दर्द, स्लिप डिस्क, मोच और टूटी हड्डी पर प्लास्टर की तुरंत सुविधा।',
    },
    conditions: {
      en: [
        'Knee Pain & Arthritis (Gathiya)',
        'Back Pain & Sciatica',
        'Fracture Plaster & Injury',
        'Neck & Shoulder Stiffness',
      ],
      hi: [
        'घुटने का दर्द और गठिया',
        'कमर दर्द, नस दबना व साइटिका',
        'चोट व टूटी हड्डी का प्लास्टर',
        'गर्दन व कंधे की जकड़न',
      ],
    },
    careHighlights: {
      en: ['On-site digital X-ray', 'Plaster & dressing room', 'Calcium & Vit-D check'],
      hi: ['क्लीनिक में डिजिटल एक्स-रे', 'प्लास्टर व पट्टी रूम', 'कैल्शियम व विटामिन-D जांच'],
    },
    leadSpecialist: { en: 'Dr. Rohit Kumar', hi: 'डॉ. रोहित कुमार' },
    bgImage: doctorRohitImg,
  },
  {
    id: 'skin-allergy-diagnostics',
    title: {
      en: 'Skin Allergy & Full Body Blood Tests',
      hi: 'चमड़ी रोग, एलर्जी व फुल बॉडी जांच',
    },
    category: 'Ortho & Diagnostics',
    categoryLabel: { en: 'Skin & Pathology', hi: 'स्किन व जांच लैब' },
    summary: {
      en: 'Relief for skin itching, fungal infection, hair fall, and morning full-body blood checkups.',
      hi: 'दाद-खाज, खुजली, एलर्जी, बाल झड़ना और सुबह घर से ब्लड सैंपल पिकअप व फुल बॉडी जांच।',
    },
    conditions: {
      en: [
        'Itching, Ringworm & Fungal Infection',
        'Skin Rashes & Food Allergy',
        'Hair Fall & Dandruff',
        'Full Body Preventive Checkup',
      ],
      hi: [
        'दाद, खाज, खुजली व फंगल इन्फेक्शन',
        'चमड़ी पर दाने व एलर्जी',
        'बाल झड़ना व रूसी',
        'संपूर्ण शरीर स्वास्थ्य जांच पैकेज',
      ],
    },
    careHighlights: {
      en: ['Morning home sample pickup', 'WhatsApp test reports', 'Affordable packages'],
      hi: ['सुबह घर से ब्लड सैंपल', 'व्हाट्सएप पर जांच रिपोर्ट', 'किफायती जांच पैकेज'],
    },
    leadSpecialist: { en: 'Dr. Priya Sharma', hi: 'डॉ. प्रिया शर्मा' },
    bgImage: heroClinicImg,
  },
];

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'dr-karan-sharma',
    name: { en: 'Dr. Karan Sharma (Senior Dr.)', hi: 'डॉ. करण शर्मा (वरिष्ठ डॉक्टर)' },
    role: {
      en: 'Medical Director & Senior Physician',
      hi: 'मुख्य चिकित्सक व वरिष्ठ फिजिशियन',
    },
    qualifications: 'MBBS, MD (Internal Medicine)',
    experienceYears: 18,
    opdTimings: {
      en: 'Mon – Sat: 9:00 AM – 2:00 PM & 5:00 PM – 8:30 PM',
      hi: 'सोम – शनि: सुबह 9:00 – 2:00 व शाम 5:00 – 8:30',
    },
    languages: { en: 'Hindi, English', hi: 'हिंदी, अंग्रेज़ी' },
    specialties: {
      en: ['Viral & Dengue Fever', 'Sugar & Thyroid', 'BP & Chest Care'],
      hi: ['बुखार व डेंगू', 'शुगर व थायराइड', 'बीपी व छाती रोग'],
    },
    bio: {
      en: 'Founder of Karan Clinic, Etawah with 18+ years experience treating fevers, diabetes, BP, and general medicine.',
      hi: 'इटावा के करण क्लीनिक के संस्थापक। 18+ वर्षों से बुखार, शुगर, बीपी और गंभीर बीमारियों का भरोसेमंद इलाज।',
    },
    image: doctorKaranImg,
  },
  {
    id: 'dr-priya-sharma',
    name: { en: 'Dr. Priya Sharma', hi: 'डॉ. प्रिया शर्मा' },
    role: {
      en: 'Senior Child Specialist (Pediatrician)',
      hi: 'वरिष्ठ शिशु व बाल रोग विशेषज्ञ',
    },
    qualifications: 'MBBS, MD (Pediatrics)',
    experienceYears: 14,
    opdTimings: {
      en: 'Mon – Sat: 10:00 AM – 2:30 PM · Sun: 10:00 AM – 1:30 PM',
      hi: 'सोम – शनि: सुबह 10:00 – 2:30 · रवि: 10:00 – 1:30',
    },
    languages: { en: 'Hindi, English', hi: 'हिंदी, अंग्रेज़ी' },
    specialties: {
      en: ['Newborn Care', 'Child Vaccination', 'Child Fever & Cough'],
      hi: ['नवजात शिशु देखभाल', 'बच्चों का टीकाकरण', 'बुखार व खांसी'],
    },
    bio: {
      en: 'Trusted pediatrician helping parents with newborn care, safe vaccination, and gentle treatment for kids.',
      hi: 'नवजात बच्चों की देखभाल, संपूर्ण टीकाकरण और बच्चों की बीमारियों के सरल व सुरक्षित इलाज में विशेषज्ञ।',
    },
    image: doctorPriyaImg,
  },
  {
    id: 'dr-rohit-kumar',
    name: { en: 'Dr. Rohit Kumar', hi: 'डॉ. रोहित कुमार' },
    role: {
      en: 'Bone, Joint & Emergency Specialist',
      hi: 'हड्डी, जोड़ रोग व इमरजेंसी विशेषज्ञ',
    },
    qualifications: 'MBBS, MS (Orthopedics)',
    experienceYears: 15,
    opdTimings: {
      en: 'Mon – Sat: 11:00 AM – 3:00 PM & 6:00 PM – 8:30 PM',
      hi: 'सोम – शनि: सुबह 11:00 – 3:00 व शाम 6:00 – 8:30',
    },
    languages: { en: 'Hindi, English', hi: 'हिंदी, अंग्रेज़ी' },
    specialties: {
      en: ['Knee & Back Pain', 'Fracture Plaster', 'Trauma & ECG'],
      hi: ['घुटने व कमर दर्द', 'फ्रैक्चर प्लास्टर', 'चोट व ईसीजी'],
    },
    bio: {
      en: 'Specialist in joint pain relief, fracture casting, sciatica, and emergency injury care.',
      hi: 'जोड़ों के दर्द, साइटिका, हड्डी टूटने पर प्लास्टर और चोट-इमरजेंसी इलाज के अनुभवी डॉक्टर।',
    },
    image: doctorRohitImg,
  },
  {
    id: 'dr-neha-verma',
    name: { en: 'Dr. Neha Verma', hi: 'डॉ. नेहा वर्मा' },
    role: {
      en: 'Women Health & Maternity Specialist',
      hi: 'महिला व प्रसूति रोग विशेषज्ञ',
    },
    qualifications: 'MBBS, DGO, DNB (Gynecology)',
    experienceYears: 12,
    opdTimings: {
      en: 'Mon – Sat: 9:30 AM – 1:30 PM & 4:30 PM – 7:30 PM',
      hi: 'सोम – शनि: सुबह 9:30 – 1:30 व शाम 4:30 – 7:30',
    },
    languages: { en: 'Hindi, English', hi: 'हिंदी, अंग्रेज़ी' },
    specialties: {
      en: ['Pregnancy Care', 'PCOS / Periods', 'Women Checkups'],
      hi: ['प्रेग्नेंसी देखभाल', 'पीसीओएस व पीरियड्स', 'महिला स्वास्थ्य जांच'],
    },
    bio: {
      en: 'Dedicated female specialist for safe pregnancy monitoring, normal/cesarean guidance, and women wellness.',
      hi: 'गर्भावस्था की पूरी देखभाल, डिलीवरी व महिलाओं की हर समस्या के संवेदनशील इलाज के लिए उपलब्ध।',
    },
    image: wardPrivateImg,
  },
];

export const WARDS: WardFacility[] = [
  {
    id: 'general-ward',
    name: { en: 'General Ward', hi: 'जनरल वार्ड (सामान्य वार्ड)' },
    category: 'Inpatient Wards',
    categoryLabel: { en: 'Inpatient Wards', hi: 'भर्ती वार्ड' },
    bedCount: { en: '12 Beds · Clean & Affordable', hi: '12 बेड · साफ और किफायती' },
    visitingHours: { en: '11 AM – 1 PM & 5 PM – 7 PM', hi: 'सुबह 11–1 व शाम 5–7' },
    summary: {
      en: 'Clean, airy beds for fever drips, dengue recovery, and daily doctor observation at affordable rates.',
      hi: 'कम खर्च में बुखार, डेंगू, ड्रिप चढ़ाने और डॉक्टर की नियमित देखभाल के लिए साफ-सुथरा वार्ड।',
    },
    amenities: {
      en: ['24/7 Duty Nurse', 'Oxygen point at bed', 'Twice daily doctor round', 'Curtain privacy'],
      hi: ['24 घंटे नर्स सेवा', 'हर बेड पर ऑक्सीजन पॉइंट', 'दिन में 2 बार डॉक्टर राउंड', 'पर्दा सुविधा'],
    },
    image: heroClinicImg,
  },
  {
    id: 'semi-private-ward',
    name: { en: 'Semi-Private AC Room (2-Bed)', hi: 'सेमी-प्राइवेट एसी रूम (2 बेड)' },
    category: 'Inpatient Wards',
    categoryLabel: { en: 'Inpatient Wards', hi: 'भर्ती वार्ड' },
    bedCount: { en: '8 Rooms · Twin Sharing AC', hi: '8 कमरे · 2 बेड एसी रूम' },
    visitingHours: { en: '10 AM – 8 PM (1 Attendant)', hi: 'सुबह 10 – रात 8' },
    summary: {
      en: 'Quiet AC twin-sharing rooms with attached washroom and attendant chair for comfortable rest.',
      hi: 'शांत एसी कमरा, अटैच बाथरूम और परिवार के एक सदस्य के बैठने-आराम करने की सुविधा।',
    },
    amenities: {
      en: ['AC & Attached Bathroom', 'Attendant Chair', 'Nurse Call Bell', 'RO Water'],
      hi: ['एसी व अटैच बाथरूम', 'अटेंडेंट कुर्सी', 'नर्स कॉल बेल', 'आरओ पीने का पानी'],
    },
    image: wardPrivateImg,
  },
  {
    id: 'private-deluxe-suite',
    name: { en: 'Private Deluxe Room', hi: 'प्राइवेट डीलक्स रूम (सिंगल)' },
    category: 'Inpatient Wards',
    categoryLabel: { en: 'Inpatient Wards', hi: 'भर्ती वार्ड' },
    bedCount: { en: '6 Suites · Single Patient Room', hi: '6 कमरे · अलग सिंगल रूम' },
    visitingHours: { en: '24/7 Family Attendant Allowed', hi: '24 घंटे परिवार साथ रह सकता है' },
    summary: {
      en: 'Single patient room with electric bed, family sofa-bed, TV, AC, and peaceful recovery.',
      hi: 'मरीज के लिए अलग प्राइवेट एसी कमरा, परिवार के सोने के लिए सोफा-बेड, टीवी और पूरा आराम।',
    },
    amenities: {
      en: ['Electric Patient Bed', 'Family Sofa-Cum-Bed', 'Smart TV & Wi-Fi', 'Attached Bathroom'],
      hi: ['इलेक्ट्रिक मेडिकल बेड', 'परिवार हेतु सोफा-बेड', 'टीवी व वाई-फाई', 'साफ अटैच बाथरूम'],
    },
    image: wardPrivateImg,
  },
  {
    id: 'icu-critical-care',
    name: { en: 'ICU & Critical Care Ward', hi: 'आईसीयू (ICU) व क्रिटिकल केयर' },
    category: 'Critical & Emergency',
    categoryLabel: { en: 'Critical & Emergency', hi: 'आईसीयू व इमरजेंसी' },
    bedCount: { en: '6 ICU Beds · 24/7 Monitoring', hi: '6 आईसीयू बेड · 24 घंटे निगरानी' },
    visitingHours: { en: 'Scheduled Brief Visits', hi: 'तय समय पर मिलना' },
    summary: {
      en: 'Equipped with cardiac monitors, ventilator/BiPAP support, oxygen pipeline, and 1:1 trained ICU nurses.',
      hi: 'मॉनिटर, वेंटिलेटर/बाईपैप, सेंट्रल ऑक्सीजन और 24 घंटे प्रशिक्षित आईसीयू स्टाफ की निगरानी।',
    },
    amenities: {
      en: ['ECG & SpO2 Monitors', 'Ventilator & BiPAP', 'Central Oxygen', 'Glass Isolation Bays'],
      hi: ['ईसीजी व ऑक्सीजन मॉनिटर', 'वेंटिलेटर व बाईपैप', 'सेंट्रल ऑक्सीजन लाइन', 'संक्रमण-मुक्त केबिन'],
    },
    image: wardIcuImg,
  },
  {
    id: 'maternity-neonatal',
    name: { en: 'Maternity & Child Ward', hi: 'प्रसूति (डिलीवरी) व शिशु वार्ड' },
    category: 'Inpatient Wards',
    categoryLabel: { en: 'Inpatient Wards', hi: 'भर्ती वार्ड' },
    bedCount: { en: '5 Rooms · Baby Warmer', hi: '5 कमरे · शिशु वार्मर सुविधा' },
    visitingHours: { en: '10 AM – 7 PM', hi: 'सुबह 10 – शाम 7' },
    summary: {
      en: 'Safe delivery room, post-delivery mother care, and newborn warmer & jaundice phototherapy unit.',
      hi: 'सुरक्षित डिलीवरी, प्रसूति के बाद मां की देखभाल और नवजात शिशु के लिए वार्मर व पीलिया लाइट।',
    },
    amenities: {
      en: ['Clean Delivery Room', 'Baby Radiant Warmer', 'Phototherapy Unit', 'Daily Pediatric Check'],
      hi: ['साफ डिलीवरी रूम', 'शिशु वार्मर मशीन', 'पीलिया फोटोथेरेपी', 'रोज़ बच्चों के डॉक्टर जांच'],
    },
    image: doctorPriyaImg,
  },
  {
    id: 'emergency-trauma-bay',
    name: { en: '24/7 Emergency & Trauma Bay', hi: '24/7 इमरजेंसी व चोट-दुर्घटना वार्ड' },
    category: 'Critical & Emergency',
    categoryLabel: { en: 'Critical & Emergency', hi: 'आईसीयू व इमरजेंसी' },
    bedCount: { en: '4 Emergency Beds · Always Open', hi: '4 इमरजेंसी बेड · 24 घंटे चालू' },
    visitingHours: { en: 'Open 24 Hours · 365 Days', hi: '24 घंटे · 365 दिन खुला' },
    summary: {
      en: 'Immediate treatment within 3 minutes for high fever, chest pain, breathing attack, burns, or accident injury.',
      hi: 'तेज़ बुखार, सीने दर्द, सांस अटकने, जलने या एक्सीडेंट चोट में 3 मिनट के अंदर तुरंत इलाज शुरू।',
    },
    amenities: {
      en: ['Duty Doctor 24x7', 'Instant ECG & Oxygen', 'Stitches & Plaster Room', 'Ambulance Support'],
      hi: ['24 घंटे ड्यूटी डॉक्टर', 'तुरंत ईसीजी व ऑक्सीजन', 'टांके व प्लास्टर रूम', 'एम्बुलेंस सहायता'],
    },
    image: wardIcuImg,
  },
  {
    id: 'diagnostic-pathology-lab',
    name: { en: 'Pathology Lab, ECG & Digital X-Ray', hi: 'जांच लैब, ईसीजी व डिजिटल एक्स-रे' },
    category: 'Diagnostics & Support',
    categoryLabel: { en: 'Lab & Pharmacy', hi: 'लैब व मेडिकल स्टोर' },
    bedCount: { en: 'Reports in 2–4 Hours', hi: '2–4 घंटे में जांच रिपोर्ट' },
    visitingHours: { en: '7:00 AM – 8:30 PM Daily', hi: 'सुबह 7:00 – रात 8:30 रोज़' },
    summary: {
      en: 'Accurate blood tests, dengue/typhoid panels, digital X-ray, and ECG right inside the clinic.',
      hi: 'खून, पेशाब, डेंगू, टाइफाइड, शुगर, थायराइड, डिजिटल एक्स-रे और ईसीजी क्लीनिक के अंदर ही।',
    },
    amenities: {
      en: ['Home Blood Collection', 'WhatsApp Reports', 'Digital X-Ray', '12-Lead ECG'],
      hi: ['घर से ब्लड सैंपल', 'व्हाट्सएप पर रिपोर्ट', 'डिजिटल एक्स-रे', 'ईसीजी जांच'],
    },
    image: doctorRohitImg,
  },
  {
    id: 'in-house-pharmacy',
    name: { en: '24/7 Clinic Medical Store', hi: '24/7 क्लीनिक मेडिकल स्टोर' },
    category: 'Diagnostics & Support',
    categoryLabel: { en: 'Lab & Pharmacy', hi: 'लैब व मेडिकल स्टोर' },
    bedCount: { en: '100% Genuine Medicines', hi: '100% असली दवाइयां' },
    visitingHours: { en: 'Open 24 Hours', hi: '24 घंटे खुला' },
    summary: {
      en: 'Genuine prescription medicines, injections, diabetes supplies, and fridge-stored child vaccines.',
      hi: 'असली दवाइयां, इंजेक्शन, शुगर किट और फ्रिज में सुरक्षित रखे जाने वाले सभी टीके उपलब्ध।',
    },
    amenities: {
      en: ['Printed GST Bill', '2–8°C Vaccine Fridge', 'Dosage Guidance', 'Open All Night'],
      hi: ['पक्का जीएसटी बिल', 'टीकों के लिए कोल्ड फ्रिज', 'दवाई खाने की पूरी सलाह', 'रात में भी खुला'],
    },
    image: heroClinicImg,
  },
];

export const QUICK_HIGHLIGHTS = [
  {
    num: '01',
    title: { en: 'Same-Day Lab Reports', hi: 'उसी दिन जांच रिपोर्ट' },
    sub: { en: 'Blood, X-Ray & ECG inside clinic', hi: 'खून जांच, एक्स-रे व ईसीजी अंदर ही' },
  },
  {
    num: '02',
    title: { en: 'Clear & Fair Fees', hi: 'सही और साफ फीस' },
    sub: { en: 'No extra tests or hidden charges', hi: 'कोई फालतू जांच या छिपा खर्च नहीं' },
  },
  {
    num: '03',
    title: { en: '24/7 Etawah Emergency', hi: '24/7 इटावा इमरजेंसी' },
    sub: { en: 'Duty doctor & ICU beds ready', hi: 'ड्यूटी डॉक्टर व आईसीयू बेड तैयार' },
  },
];

export const APPOINTMENT_SLOTS = [
  '09:00 AM – 10:30 AM',
  '10:30 AM – 12:00 PM',
  '12:00 PM – 02:00 PM',
  '05:00 PM – 06:30 PM',
  '06:30 PM – 08:30 PM',
];

export function t(item: { en: string; hi: string }, lang: Lang): string {
  return item[lang];
}
