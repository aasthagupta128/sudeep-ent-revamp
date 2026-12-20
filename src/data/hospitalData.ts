export type PageId = 'home' | 'about' | 'facilities' | 'mentions';

export interface CenterLocation {
  id: string;
  city: string;
  area: string;
  timings: string;
  days: string;
  address: string;
  established: string;
  mapsUrl: string;
  phone: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  role: string;
  image: string;
  summary: string;
  experience: string;
  qualifications: string[];
  specialisations: string[];
  phone: string;
}

export type SpecialtyCategory = 'all' | 'ear' | 'nose' | 'throat';

export interface SpecialFacility {
  id: string;
  index: string;
  category: Exclude<SpecialtyCategory, 'all'>;
  categoryLabel: string;
  title: string;
  description: string;
  afterCare: string;
  referenceUrl: string;
  referenceLabel: string;
}

export interface PatientReview {
  id: string;
  author: string;
  location: string;
  treatment: string;
  quote: string;
}

export type MentionCategory = 'all' | 'awards' | 'fellowships' | 'community';

export interface MentionMilestone {
  id: string;
  index: string;
  category: Exclude<MentionCategory, 'all'>;
  categoryLabel: string;
  title: string;
  description: string;
  image: string;
  imagePosition?: 'center' | 'top';
  location?: string;
  highlight?: string;
}

export const HOSPITAL_CONTACT = {
  brand: 'Sudeep ENT',
  fullName: 'Sudeep ENT Hospital',
  phoneDisplay: '+91 97127-17-557',
  phoneHref: 'tel:+919712717557',
  established: '1988',
  reviewSubmitUrl: 'https://g.page/r/CeeIotw3seUMEBE/review',
  googleReviewsUrl:
    'https://www.google.com/maps/place/SUDEEP+ENT+HOSPITAL/@20.9503664,72.9185469,17z/data=!4m8!3m7!1s0x3be0f793ddb2c6c7:0x52a0dba773ed8697!8m2!3d20.9503614!4d72.9211218!9m1!1b1!16s%2Fg%2F11dymnpl2g?entry=ttu',
  cochlearReferenceUrl:
    'https://www.mayoclinic.org/tests-procedures/cochlear-implants/about/pac-20385021',
};

export const IMAGES = {
  logo: `${import.meta.env.BASE_URL}assets/aistudio/LOGO1_baedee1c.png`,
  heroSuite: `${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2023-09-30_at_10.52.34_PM__29__9c5556bd.jpeg`,
  doctorPrayatna: `${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Image_46eef3cc5fa4357d_dbce52a7.png`,
  doctorVidhi: `${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Image_46eef3cc5fa4357d__1__95bcedb2.png`,
  cochlearCare: `${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2023-09-30_at_10.52.34_PM__6__64fa0509.jpeg`,
  modularOT: `${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2023-09-30_at_10.52.34_PM__16__f309c32b.jpeg`,
  otSurgery: `${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Image_fe7362a25c5877a0_29b006a3.png`,
  hospitalLobby: `${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2023-09-30_at_10.52.34_PM__14__38e5e7e3.jpeg`,
  mentionAward: `${import.meta.env.BASE_URL}src/assets/images/mention_award_stage_1797764293524.jpg`,
  mentionCIWorkshop: `${import.meta.env.BASE_URL}src/assets/images/mention_ci_workshop_1797764293453.jpg`,
  mentionRobotics: `${import.meta.env.BASE_URL}src/assets/images/mention_robotics_nav_1797764292540.jpg`,
  mentionTeam: `${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2023-09-30_at_10.52.34_PM__19__30964409.jpeg`,
  mentionDebrider: `${import.meta.env.BASE_URL}src/assets/images/mention_debrider_tech_1797764293954.jpg`,
  mentionCommunity: `${import.meta.env.BASE_URL}src/assets/images/mention_community_event_1797764293697.jpg`,
};

export const HOSPITAL_STATS = [
  { value: '10,000+', label: 'ENT surgeries performed' },
  { value: '1988', label: 'Serving South Gujarat since' },
  { value: '3', label: 'Centers · Surat, Navsari, Bardoli' },
  { value: 'Modular OT', label: 'Laminar flow & Zeiss microscope' },
];

export const CENTER_LOCATIONS: CenterLocation[] = [
  {
    id: 'surat',
    city: 'Surat',
    area: 'City Light · Varachha Road',
    timings: '6:00 PM – 9:00 PM',
    days: 'Monday – Saturday',
    address:
      'Ratna Sagar Apartment, 204–206, Near Varachha New Police Station, Varachha Road, Surat, Gujarat 395006',
    established: 'Est. 2019',
    mapsUrl: 'https://maps.app.goo.gl/7DaaQhGDwVB5gxSt5',
    phone: HOSPITAL_CONTACT.phoneDisplay,
  },
  {
    id: 'navsari',
    city: 'Navsari',
    area: 'Sandhkuva · Asha Nagar',
    timings: '10:00 AM – 4:00 PM',
    days: 'Monday – Saturday',
    address:
      'Above YES Bank, Sandhkuva, Asha Nagar, Navsari, Gujarat 396445',
    established: 'Est. 2019',
    mapsUrl: 'https://maps.app.goo.gl/YUCKCjn46eXoWC8n8',
    phone: HOSPITAL_CONTACT.phoneDisplay,
  },
  {
    id: 'bardoli',
    city: 'Bardoli',
    area: 'Surat – Bardoli Highway',
    timings: '10:00 AM – 4:00 PM',
    days: 'Monday – Saturday',
    address:
      'Block No-298, Gujarat State Highway, Surat – Bardoli Rd, Opp. DGVCL, Bardoli, Gujarat 394601',
    established: 'Est. 2019',
    mapsUrl: 'https://maps.app.goo.gl/APBxJn1KB8yx5fRH8',
    phone: HOSPITAL_CONTACT.phoneDisplay,
  },
];

export const DOCTOR_PROFILES: DoctorProfile[] = [
  {
    id: 'prayatna-kumar',
    name: 'Dr. Prayatna Kumar',
    role: 'Head & Neck · Cochlear Implant & Skull Base Surgeon',
    image: IMAGES.doctorPrayatna,
    summary:
      'Senior ENT surgeon with rigorous fellowship training in cochlear implantation, skull base procedures, and endoscopic sinus and ear surgery.',
    experience: '10+ Years Clinical Experience',
    qualifications: [
      'M.S. E.N.T. — V.N.S.G.U., Surat',
      'M.B.B.S. — V.N.S.G.U., Surat',
    ],
    specialisations: [
      'Cochlear Implant',
      'Nasal Endoscopy',
      'Skull Base Surgery',
    ],
    phone: HOSPITAL_CONTACT.phoneDisplay,
  },
  {
    id: 'vidhi-gupta',
    name: 'Dr. Vidhi Gupta',
    role: 'Neuro-otology · Vertigo & Stapes Specialist',
    image: IMAGES.doctorVidhi,
    summary:
      'Compassionate ENT specialist known for clear diagnosis, putting patients at ease, and delivering precision care for hearing, balance, and nasal disorders.',
    experience: '5+ Years Clinical Experience',
    qualifications: [
      'D.L.O. E.N.T. — Manipal',
      'M.B.B.S. — V.N.S.G.U., Surat',
    ],
    specialisations: [
      'Stapes Surgery',
      'Nasal Endoscopy',
      'Vertigo Care',
    ],
    phone: HOSPITAL_CONTACT.phoneDisplay,
  },
];

export const CORE_PILLARS = [
  {
    index: '01',
    title: 'Patient-Centric Decisions',
    description:
      'Every clinical consultation prioritizes patient comfort, honest communication, and personalized recovery plans rather than unnecessary procedures.',
  },
  {
    index: '02',
    title: 'Specialized ENT Surgeons',
    description:
      'Dr. Prayatna Kumar and Dr. Vidhi Gupta bring dedicated training in cochlear implants, skull base surgery, neuro-otology, and vertigo care.',
  },
  {
    index: '03',
    title: 'Super Specialty Infrastructure',
    description:
      'Modular laminar-flow operation theatres paired with Zeiss surgical microscopy and Karl Storz imaging deliver predictable, sterile outcomes.',
  },
];

export const WHY_CHOOSE_POINTS = [
  {
    index: '01',
    title: 'Qualified Team of Experts',
    description:
      'Dedicated expertise spanning cochlear implants, skull base surgery, neuro-otology, and diagnostic vertigo management.',
  },
  {
    index: '02',
    title: 'Over 10,000 Successful Surgeries',
    description:
      '5 to 10+ years of focused microsurgical experience supported by continuous national and international fellowship training.',
  },
  {
    index: '03',
    title: 'Open for Local & Worldwide Patients',
    description:
      'Welcoming families across South Gujarat as well as visiting international patients with transparent, ethical treatment plans.',
  },
  {
    index: '04',
    title: 'Cashless Mediclaim & Modern Rooms',
    description:
      'Air-conditioned recovery rooms, elevator access, in-house audiology and speech therapy, and full mediclaim coordination.',
  },
];

export const GENERAL_FACILITIES = [
  { index: '01', title: 'Modular OT with Laminar Flow', detail: 'HEPA-filtered sterile surgical environment.' },
  { index: '02', title: 'Zeiss Surgical Microscope', detail: 'High-resolution optics for microear precision.' },
  { index: '03', title: 'Karl Storz Spice Camera', detail: 'HD endoscopic visualization for sinus & skull base.' },
  { index: '04', title: 'Vertigo Diagnostic Lab', detail: 'Targeted vestibular & balance evaluation.' },
  { index: '05', title: 'In-House Audiologist', detail: 'Hearing assessments & cochlear mapping.' },
  { index: '06', title: 'Speech Room & Therapy', detail: 'Post-implant auditory & speech rehabilitation.' },
  { index: '07', title: 'Mediclaim Support', detail: 'Guided insurance documentation & claims desk.' },
  { index: '08', title: 'Cashless Transactions', detail: 'Streamlined billing with major TPA networks.' },
];

export const SPECIAL_FACILITIES: SpecialFacility[] = [
  {
    id: 'cochlear-implant',
    index: '01',
    category: 'ear',
    categoryLabel: 'Ear & Balance',
    title: 'Cochlear Implant Surgery',
    description:
      'Restores functional hearing for congenital deaf-mute children and adults with severe-to-profound hearing loss. An internal electronic receiver stimulates the auditory nerve directly while working alongside an external speech processor.',
    afterCare:
      'Keep the surgical site dry during early healing and avoid head impact. Scheduled device activation, mapping sessions, and audiology-guided speech therapy ensure lasting hearing rehabilitation.',
    referenceUrl: 'https://www.mayoclinic.org/tests-procedures/cochlear-implants/about/pac-20385021',
    referenceLabel: 'Mayo Clinic Reference',
  },
  {
    id: 'vertigo-clinic',
    index: '02',
    category: 'ear',
    categoryLabel: 'Ear & Balance',
    title: 'Vertigo Clinic',
    description:
      'Evaluates spinning sensations, dizziness, imbalance, and nausea caused by BPPV, vestibular neuritis, or Ménière’s disease. Care combines accurate vestibular testing with repositioning maneuvers, medication, and balance therapy.',
    afterCare:
      'Avoid sudden head turns, strenuous exercise, and heavy lifting during initial recovery. Scheduled follow-up visits monitor equilibrium and adjust vestibular rehabilitation exercises.',
    referenceUrl: 'https://www.nhsinform.scot/illnesses-and-conditions/ears-nose-and-throat/vertigo',
    referenceLabel: 'NHS Inform Reference',
  },
  {
    id: 'tympanomastoid-surgery',
    index: '03',
    category: 'ear',
    categoryLabel: 'Ear & Balance',
    title: 'Ear Discharge & Tympanomastoid Surgery',
    description:
      'Clears persistent middle-ear and mastoid infection or cholesteatoma while reconstructing the eardrum and ossicular chain to protect long-term hearing and prevent recurrent complications.',
    afterCare:
      'Prevent water from entering the operated ear, refrain from forceful nose-blowing, and finish prescribed ear drops and medications. Regular follow-up checks confirm clean graft healing.',
    referenceUrl: 'https://fortworthent.net/audiology-hearing-loss/tympanoplasty-mastoidectomy/',
    referenceLabel: 'Clinical Overview',
  },
  {
    id: 'skull-base-surgeries',
    index: '04',
    category: 'nose',
    categoryLabel: 'Nose & Sinus',
    title: 'Skull Base Surgeries',
    description:
      'Manages complex conditions along the base of the skull—including tumors, CSF leaks, vascular anomalies, and nerve compression—primarily through minimally invasive endoscopic nasal corridors for reduced trauma and faster recovery.',
    afterCare:
      'Avoid heavy lifting, straining, or activities that raise intracranial pressure while following prescribed medications and scheduled endoscopic post-operative reviews.',
    referenceUrl: 'https://www.enthealth.org/be_ent_smart/what-is-skull-base-surgery/',
    referenceLabel: 'ENT Health Reference',
  },
  {
    id: 'snoring-sleep-apnoea',
    index: '05',
    category: 'nose',
    categoryLabel: 'Nose & Sinus',
    title: 'Snoring & Sleep Apnoea Clinic',
    description:
      'Identifies upper-airway obstructions causing loud snoring and disrupted breathing during sleep. Treatment plans combine lifestyle measures, oral appliances, CPAP guidance, or targeted airway surgery tailored to each patient.',
    afterCare:
      'Following airway or palate procedures, maintain a soft soothing diet, sleep with gentle head elevation, stay well hydrated, and attend follow-up reviews to verify restful breathing.',
    referenceUrl: 'https://www.mayoclinic.org/diseases-conditions/sleep-apnea/diagnosis-treatment/drc-20377636',
    referenceLabel: 'Mayo Clinic Reference',
  },
  {
    id: 'tonsillectomy-adenoid',
    index: '06',
    category: 'throat',
    categoryLabel: 'Throat & Voice',
    title: 'Tonsillectomy & Adenoid Surgeries',
    description:
      'Treats recurrent throat infections, enlarged tonsils, nasal blockage, and pediatric sleep-disordered breathing—restoring comfortable swallowing and clear nasal airflow.',
    afterCare:
      'Follow a cool, soft diet, maintain steady hydration, rest from strenuous activity for two weeks, and attend post-op checks. Report any fever or bleeding immediately to our clinical desk.',
    referenceUrl: 'https://www.ncbi.nlm.nih.gov/books/NBK536942/',
    referenceLabel: 'NCBI Reference',
  },
  {
    id: 'microear-surgery',
    index: '07',
    category: 'ear',
    categoryLabel: 'Ear & Balance',
    title: 'Microear Surgery',
    description:
      'Performs delicate middle- and inner-ear reconstruction—including tympanoplasty and ossicular repair—under high-magnification Zeiss surgical microscopy to improve hearing and halt chronic infection.',
    afterCare:
      'Keep the operated ear completely dry, avoid inserting cotton buds or objects into the canal, and adhere to prescribed drops and scheduled microscopic ear reviews.',
    referenceUrl: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3451440/',
    referenceLabel: 'NCBI PMC Reference',
  },
  {
    id: 'allergy-clinic',
    index: '08',
    category: 'nose',
    categoryLabel: 'Nose & Sinus',
    title: 'Allergy Clinic',
    description:
      'Diagnoses and manages allergic rhinitis, chronic sneezing, nasal congestion, and allergic sinusitis using trigger identification, targeted pharmacotherapy, and customized immunotherapy.',
    afterCare:
      'Patients follow individualized allergen-avoidance routines, gentle saline nasal care, and periodic reviews to prevent seasonal flare-ups and preserve comfortable breathing.',
    referenceUrl: 'https://www.mayoclinic.org/diseases-conditions/allergies/diagnosis-treatment/drc-20351503',
    referenceLabel: 'Mayo Clinic Reference',
  },
  {
    id: 'otosclerosis-stapes',
    index: '09',
    category: 'ear',
    categoryLabel: 'Ear & Balance',
    title: 'Otosclerosis & Stapes Surgery',
    description:
      'Addresses abnormal bone remodeling that immobilizes the stapes bone and causes progressive conductive hearing loss. Precision stapedotomy or stapedectomy places a micro-prosthesis to restore clear sound conduction.',
    afterCare:
      'Avoid air travel, heavy lifting, straining, or sudden pressure changes during early healing, and attend post-operative pure-tone audiometry as advised.',
    referenceUrl: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7265776/',
    referenceLabel: 'NCBI PMC Reference',
  },
  {
    id: 'laryngology-mls',
    index: '10',
    category: 'throat',
    categoryLabel: 'Throat & Voice',
    title: 'Laryngology & Microlaryngeal Surgery',
    description:
      'Diagnoses and treats voice and airway conditions such as vocal cord nodules, polyps, cysts, and chronic hoarseness using minimally invasive instruments designed to safeguard natural vocal quality.',
    afterCare:
      'Observe strict initial voice rest, stay consistently hydrated, avoid throat clearing or inhaled irritants, and follow guided voice therapy during recovery.',
    referenceUrl: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3546402/',
    referenceLabel: 'NCBI PMC Reference',
  },
];

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'ankur',
    author: 'Ankur Chaudhari',
    location: 'Surat',
    treatment: 'Nasal Polyp Surgery',
    quote:
      'My sister had a large mass in her nose and was diagnosed with a nasal polyp. Dr. Prayatna Kumar operated on her and she is doing great now. Sudeep Hospital is dependable for every ENT problem.',
  },
  {
    id: 'alpana',
    author: 'Alpana Vasava',
    location: 'Navsari & Bardoli',
    treatment: 'Cochlear Implant Care',
    quote:
      'Trusted ENT hospital across Surat, Navsari, and Bardoli with dedicated cochlear implant facilities in the region. Dr. Prayatna and Dr. Vidhi are experienced, thorough, and kind.',
  },
  {
    id: 'neha',
    author: 'Neha Chaudhari',
    location: 'Navsari',
    treatment: 'ENT Consultation',
    quote:
      'One of the finest ENT centers serving Navsari, Bardoli, and Surat with modern cochlear implant support. Both doctors take time to explain everything clearly and care deeply about patients.',
  },
];

export const MENTION_MILESTONES: MentionMilestone[] = [
  {
    id: 'm1',
    index: '01',
    category: 'community',
    categoryLabel: 'Community & Dignitaries',
    title: 'Visit with MP Mr. Ishwar Parmar',
    description: 'Along with Member of Parliament Mr. Ishwar Parmar from Bardoli during community healthcare outreach.',
    image: `${import.meta.env.BASE_URL}assets/aistudio/image1_3a2dee65.jpeg`,
    imagePosition: 'top',
    location: 'Bardoli, Gujarat',
  },
  {
    id: 'm2',
    index: '02',
    category: 'awards',
    categoryLabel: 'Awards & Conferences',
    title: 'Best Temporal Bone Dissector',
    description: 'Awarded Best Temporal Bone Dissector at the Bhubaneswar Cochlear Implant Conference.',
    image: `${import.meta.env.BASE_URL}assets/aistudio/image2_ee81230e.jpeg`,
    imagePosition: 'top',
    location: 'Bhubaneswar',
    highlight: 'National Award',
  },
  {
    id: 'm3',
    index: '03',
    category: 'fellowships',
    categoryLabel: 'Fellowships & Training',
    title: 'Cochlear Implant Training',
    description: 'Hands-on cochlear implantation workshop and surgical training session at Pushkar.',
    image: `${import.meta.env.BASE_URL}assets/aistudio/image3_16b031d1.jpeg`,
    imagePosition: 'top',
    location: 'Pushkar',
  },
  {
    id: 'm4',
    index: '04',
    category: 'community',
    categoryLabel: 'Community & Dignitaries',
    title: 'Sudeep Hospital Clinical Team',
    description: 'Dedicated nursing, audiometry, administrative, and support staff serving patients across our centers.',
    image: `${import.meta.env.BASE_URL}assets/aistudio/image4_f370f1fb.jpeg`,
    imagePosition: 'top',
    location: 'South Gujarat',
  },
  {
    id: 'm5',
    index: '05',
    category: 'community',
    categoryLabel: 'Community & Dignitaries',
    title: 'Padmashri Mrs. Ramilaben Gamit',
    description: 'Honored to meet Padmashri awardee Mrs. Ramilaben Gamit from Tapi district.',
    image: `${import.meta.env.BASE_URL}assets/aistudio/image5_fa5e7414.jpeg`,
    imagePosition: 'top',
    location: 'Tapi, Gujarat',
  },
  {
    id: 'm6',
    index: '06',
    category: 'fellowships',
    categoryLabel: 'Fellowships & Training',
    title: 'Navigation & Robotics Training',
    description: 'Advanced surgical navigation and robotics workshop attended in Bangalore.',
    image: `${import.meta.env.BASE_URL}assets/aistudio/image6_37236e26.jpeg`,
    location: 'Bangalore',
  },
  {
    id: 'm7',
    index: '07',
    category: 'community',
    categoryLabel: 'Community & Dignitaries',
    title: 'MLA Buhari Mr. Mohanbhai Dodia',
    description: 'With MLA Buhari Mr. Mohanbhai Dodia discussing regional ENT access and ear care awareness.',
    image: `${import.meta.env.BASE_URL}assets/aistudio/image7_8230df41.jpeg`,
    imagePosition: 'top',
    location: 'Buhari, Gujarat',
  },
  {
    id: 'm8',
    index: '08',
    category: 'fellowships',
    categoryLabel: 'Fellowships & Training',
    title: 'International Skull Base Fellowship',
    description: 'Welcoming Dr. Abdul from Yemen—our second international fellow in the skull base fellowship program established in 2019.',
    image: `${import.meta.env.BASE_URL}assets/aistudio/image8_d65fba19.jpeg`,
    imagePosition: 'top',
    location: 'Fellowship Program · Est. 2019',
    highlight: 'International Fellow',
  },
  {
    id: 'm9',
    index: '09',
    category: 'fellowships',
    categoryLabel: 'Fellowships & Training',
    title: 'Visiting Neurosurgeon from South Africa',
    description: 'Dr. Seth, visiting neurosurgeon from South Africa, toured our modular surgical facilities and ENT unit.',
    image: `${import.meta.env.BASE_URL}assets/aistudio/image9_298725a8.jpeg`,
    imagePosition: 'top',
    location: 'International Visit',
  },
  {
    id: 'm10',
    index: '10',
    category: 'community',
    categoryLabel: 'Community & Dignitaries',
    title: 'Visit with Mr. Parekh of Mandvi',
    description: 'Community healthcare interaction alongside BJP leader Mr. Parekh of Mandvi.',
    image: `${import.meta.env.BASE_URL}assets/aistudio/image10_35f9e7c6.jpeg`,
    imagePosition: 'top',
    location: 'Mandvi, Gujarat',
  },
  {
    id: 'm11',
    index: '11',
    category: 'community',
    categoryLabel: 'Community & Dignitaries',
    title: 'Swamiji from Swaminarayan Mandir Sankri',
    description: 'Blessings and interaction with Swamiji from Swaminarayan Mandir, Sankri.',
    image: `${import.meta.env.BASE_URL}assets/aistudio/image11_68fab585.jpeg`,
    imagePosition: 'top',
    location: 'Sankri, Gujarat',
  },
  {
    id: 'm12',
    index: '12',
    category: 'awards',
    categoryLabel: 'Awards & Conferences',
    title: 'Hyderabad ENT Conference',
    description: 'Academic exchange with renowned ENT surgeon Dr. T. N. Janakiram Sir at the Hyderabad conference.',
    image: `${import.meta.env.BASE_URL}assets/aistudio/image12_1214f089.jpeg`,
    imagePosition: 'top',
    location: 'Hyderabad',
  },
  {
    id: 'm13',
    index: '13',
    category: 'awards',
    categoryLabel: 'Awards & Conferences',
    title: 'Lions Club Nomination',
    description: 'Nominated for Best Outstanding Doctor by the Lions Club in recognition of dedicated regional ENT service.',
    image: `${import.meta.env.BASE_URL}assets/aistudio/image13_35d48872.jpeg`,
    imagePosition: 'top',
    location: 'Gujarat',
    highlight: 'Nomination',
  },
  {
    id: 'm14',
    index: '14',
    category: 'awards',
    categoryLabel: 'Awards & Conferences',
    title: 'Bhubaneswar Cochlear Conference',
    description: 'Participation and clinical case discussions at the national Cochlear Implant conference in Bhubaneswar.',
    image: `${import.meta.env.BASE_URL}assets/aistudio/image14_34a1ec33.jpeg`,
    imagePosition: 'top',
    location: 'Bhubaneswar',
  },
  {
    id: 'm15',
    index: '15',
    category: 'fellowships',
    categoryLabel: 'Fellowships & Training',
    title: 'Robotic & Navigation Mentorship',
    description: 'Specialized robotic and navigation surgery training with Dr. Vikas Agrawal Sir in Mumbai.',
    image: `${import.meta.env.BASE_URL}assets/aistudio/image15_0167c721.jpeg`,
    imagePosition: 'top',
    location: 'Mumbai',
  },
  {
    id: 'm16',
    index: '16',
    category: 'awards',
    categoryLabel: 'Awards & Conferences',
    title: 'Medtronic M5 Debrider Installation',
    description: 'Installed the Medtronic M5 microdebrider system—the first of its kind in South Gujarat for precision sinus surgery.',
    image: `${import.meta.env.BASE_URL}assets/aistudio/image16_c0d765e4.jpeg`,
    imagePosition: 'top',
    location: 'South Gujarat First',
    highlight: 'Technology Milestone',
  },
  {
    id: 'm17',
    index: '17',
    category: 'fellowships',
    categoryLabel: 'Fellowships & Training',
    title: 'Cochlear Implant Mentorship',
    description: 'Advanced cochlear implant training with Dr. Neeraj Suri Madam.',
    image: `${import.meta.env.BASE_URL}assets/aistudio/image17_a81bb498.jpeg`,
    imagePosition: 'top',
    location: 'Clinical Training',
  },
];
