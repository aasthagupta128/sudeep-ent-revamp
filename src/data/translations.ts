export type LanguageCode = 'en' | 'hi' | 'gu';

export const LANGUAGE_STORAGE_KEY = 'sudeep_ent_lang_v1';

export const LANGUAGE_OPTIONS: Array<{
  code: LanguageCode;
  nativeLabel: string;
  englishLabel: string;
  promptCta: string;
}> = [
  {
    code: 'en',
    nativeLabel: 'English',
    englishLabel: 'English',
    promptCta: 'Continue in English',
  },
  {
    code: 'hi',
    nativeLabel: 'हिन्दी',
    englishLabel: 'Hindi',
    promptCta: 'हिन्दी में आगे बढ़ें',
  },
  {
    code: 'gu',
    nativeLabel: 'ગુજરાતી',
    englishLabel: 'Gujarati',
    promptCta: 'ગુજરાતીમાં આગળ વધો',
  },
];

export interface LocalizedContent {
  brandShort: string;
  brandFull: string;
  nav: {
    home: string;
    about: string;
    facilities: string;
    mentions: string;
    locations: string;
    bookCall: string;
    callPrefix: string;
    openMenu: string;
    closeMenu: string;
  };
  languagePrompt: {
    changeLanguage: string;
    close: string;
  };
  home: {
    heroKicker: string;
    heroTitle: string;
    heroDesc: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroImageAlt: string;
    statsLabels: [string, string, string, string];
    centersKicker: string;
    centersHeading: string;
    days: string;
    openMaps: string;
    cochlearKicker: string;
    cochlearHeading: string;
    cochlearDesc: string;
    cochlearCall: string;
    cochlearOverview: string;
    careKicker: string;
    careHeading: string;
    viewAllProcedures: string;
    explore: string;
    careAreas: Array<{
      title: string;
      description: string;
      highlights: string;
    }>;
    doctorsKicker: string;
    doctorsHeading: string;
    fullDoctorProfiles: string;
    whyKicker: string;
    whyHeading: string;
    whyPoints: Array<{ title: string; description: string }>;
    reviewsKicker: string;
    reviewsHeading: string;
    leaveReview: string;
    readMoreReviews: string;
  };
  banner: {
    kicker: string;
    title: string;
    subtitle: string;
  };
  centers: Record<
    string,
    {
      city: string;
      area: string;
      address: string;
      established: string;
    }
  >;
  doctors: Record<
    string,
    {
      name: string;
      role: string;
      experience: string;
      summary: string;
      qualifications: string[];
      specialisations: string[];
    }
  >;
  reviews: Record<
    string,
    {
      author: string;
      location: string;
      treatment: string;
      quote: string;
    }
  >;
  about: {
    kicker: string;
    heading: string;
    subtitle: string;
    pillars: Array<{ title: string; description: string }>;
    specialistsKicker: string;
    specialistsHeading: string;
    educationLabel: string;
    specialisationsLabel: string;
    locationsKicker: string;
    locationsHeading: string;
    hoursLabel: string;
    phoneLabel: string;
    addressLabel: string;
    directionsCta: string;
  };
  facilities: {
    kicker: string;
    heading: string;
    subtitle: string;
    overviewP1: string;
    overviewP2: string;
    generalKicker: string;
    generalHeading: string;
    generalItems: Array<{ title: string; detail: string }>;
    specialKicker: string;
    specialHeading: string;
    filterAll: string;
    filterEar: string;
    filterNose: string;
    filterThroat: string;
    postCareLabel: string;
    items: Record<
      string,
      {
        categoryLabel: string;
        title: string;
        description: string;
        afterCare: string;
        referenceLabel: string;
      }
    >;
  };
  mentions: {
    kicker: string;
    heading: string;
    subtitle: string;
    filterAll: string;
    filterAwards: string;
    filterFellowships: string;
    filterCommunity: string;
    viewLabel: string;
    locationLabel: string;
    previous: string;
    next: string;
    closeModal: string;
    items: Record<
      string,
      {
        categoryLabel: string;
        title: string;
        description: string;
        location?: string;
        highlight?: string;
      }
    >;
  };
  footer: {
    tagline: string;
    hospitalHeading: string;
    centersHeading: string;
    sundayClosed: string;
    copyrightSuffix: string;
    regionLine: string;
    languageLabel: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, LocalizedContent> = {
  en: {
    brandShort: 'Sudeep ENT',
    brandFull: 'Sudeep ENT Hospital',
    nav: {
      home: 'Home',
      about: 'About',
      facilities: 'Facilities',
      mentions: 'Mentions',
      locations: 'Locations',
      bookCall: 'Book Call',
      callPrefix: 'Call',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    languagePrompt: {
      changeLanguage: 'Language',
      close: 'Close',
    },
    home: {
      heroKicker: 'Trusted ENT Care Since 1988 · Surat · Navsari · Bardoli',
      heroTitle: 'Specialized care for ear, nose, and throat',
      heroDesc:
        'Micro-ear surgery, cochlear implants, skull base procedures, and vertigo diagnostics delivered with clarity and clinical precision across South Gujarat.',
      heroPrimaryCta: 'Book Consultation',
      heroSecondaryCta: 'Explore Facilities',
      heroImageAlt:
        'Modern sunlit consultation suite and atrium at Sudeep ENT Hospital',
      statsLabels: [
        'ENT surgeries performed',
        'Serving South Gujarat since',
        'Centers · Surat, Navsari, Bardoli',
        'Laminar flow & Zeiss microscope',
      ],
      centersKicker: 'Our Centers · Monday to Saturday',
      centersHeading: 'Three accessible locations across South Gujarat',
      days: 'Monday – Saturday',
      openMaps: 'Open in Google Maps',
      cochlearKicker: 'Center of Excellence · South Gujarat',
      cochlearHeading: 'Cochlear implant care for children and adults',
      cochlearDesc:
        'Dedicated surgical restoration of hearing for congenital hearing loss and severe-to-profound impairment, supported by in-house audiology, processor mapping, and speech therapy.',
      cochlearCall: 'Call',
      cochlearOverview: 'Clinical Overview',
      careKicker: 'Clinical Specialties',
      careHeading: 'Comprehensive ENT treatment pathways',
      viewAllProcedures: 'View all 10 procedures',
      explore: 'Explore',
      careAreas: [
        {
          title: 'Ear & Balance',
          description:
            'Microear reconstruction, tympanomastoid surgery, stapes surgery, diagnostic vertigo care, and cochlear implantation.',
          highlights: 'Cochlear Implants · Vertigo Lab · Microear',
        },
        {
          title: 'Nose & Sinus',
          description:
            'Endoscopic sinus evaluation, allergy clinic care, snoring and sleep apnoea management, and skull base procedures.',
          highlights: 'Skull Base · Allergy Clinic · Sleep Apnoea',
        },
        {
          title: 'Throat & Voice',
          description:
            'Tonsillectomy, adenoid care, microlaryngeal voice surgery, and comprehensive head and neck evaluation.',
          highlights: 'Tonsils & Adenoids · Laryngology · Voice Care',
        },
      ],
      doctorsKicker: 'Medical Leadership',
      doctorsHeading: 'Meet our ENT specialists',
      fullDoctorProfiles: 'Full doctor profiles',
      whyKicker: 'Why Sudeep ENT',
      whyHeading: 'Built around surgical safety and honest guidance',
      whyPoints: [
        {
          title: 'Qualified Team of Experts',
          description:
            'Dedicated expertise spanning cochlear implants, skull base surgery, neuro-otology, and diagnostic vertigo management.',
        },
        {
          title: 'Over 10,000 Successful Surgeries',
          description:
            '5 to 10+ years of focused microsurgical experience supported by continuous national and international fellowship training.',
        },
        {
          title: 'Open for Local & Worldwide Patients',
          description:
            'Welcoming families across South Gujarat as well as visiting international patients with transparent, ethical treatment plans.',
        },
        {
          title: 'Cashless Mediclaim & Modern Rooms',
          description:
            'Air-conditioned recovery rooms, elevator access, in-house audiology and speech therapy, and full mediclaim coordination.',
        },
      ],
      reviewsKicker: 'Patient Stories',
      reviewsHeading: 'Trusted by patients and families',
      leaveReview: 'Leave a Google Review',
      readMoreReviews: 'Read More Google Reviews',
    },
    banner: {
      kicker: 'Consultation Desk · Mon–Sat',
      title: 'Need an ENT specialist consultation?',
      subtitle:
        'Speak directly with our hospital desk to schedule a visit in Surat, Navsari, or Bardoli.',
    },
    centers: {
      surat: {
        city: 'Surat',
        area: 'City Light · Varachha Road',
        address:
          'Ratna Sagar Apartment, 204–206, Near Varachha New Police Station, Varachha Road, Surat, Gujarat 395006',
        established: 'Est. 2019',
      },
      navsari: {
        city: 'Navsari',
        area: 'Sandhkuva · Asha Nagar',
        address: 'Above YES Bank, Sandhkuva, Asha Nagar, Navsari, Gujarat 396445',
        established: 'Est. 2019',
      },
      bardoli: {
        city: 'Bardoli',
        area: 'Surat – Bardoli Highway',
        address:
          'Block No-298, Gujarat State Highway, Surat – Bardoli Rd, Opp. DGVCL, Bardoli, Gujarat 394601',
        established: 'Est. 2019',
      },
    },
    doctors: {
      'prayatna-kumar': {
        name: 'Dr. Prayatna Kumar',
        role: 'Head & Neck · Cochlear Implant & Skull Base Surgeon',
        experience: '10+ Years Clinical Experience',
        summary:
          'Senior ENT surgeon with rigorous fellowship training in cochlear implantation, skull base procedures, and endoscopic sinus and ear surgery.',
        qualifications: [
          'M.S. E.N.T. — V.N.S.G.U., Surat',
          'M.B.B.S. — V.N.S.G.U., Surat',
        ],
        specialisations: [
          'Cochlear Implant',
          'Nasal Endoscopy',
          'Skull Base Surgery',
        ],
      },
      'vidhi-gupta': {
        name: 'Dr. Vidhi Gupta',
        role: 'Neuro-otology · Vertigo & Stapes Specialist',
        experience: '5+ Years Clinical Experience',
        summary:
          'Compassionate ENT specialist known for clear diagnosis, putting patients at ease, and delivering precision care for hearing, balance, and nasal disorders.',
        qualifications: [
          'D.L.O. E.N.T. — Manipal',
          'M.B.B.S. — V.N.S.G.U., Surat',
        ],
        specialisations: ['Stapes Surgery', 'Nasal Endoscopy', 'Vertigo Care'],
      },
    },
    reviews: {
      ankur: {
        author: 'Ankur Chaudhari',
        location: 'Surat',
        treatment: 'Nasal Polyp Surgery',
        quote:
          'My sister had a large mass in her nose and was diagnosed with a nasal polyp. Dr. Prayatna Kumar operated on her and she is doing great now. Sudeep Hospital is dependable for every ENT problem.',
      },
      alpana: {
        author: 'Alpana Vasava',
        location: 'Navsari & Bardoli',
        treatment: 'Cochlear Implant Care',
        quote:
          'Trusted ENT hospital across Surat, Navsari, and Bardoli with dedicated cochlear implant facilities in the region. Dr. Prayatna and Dr. Vidhi are experienced, thorough, and kind.',
      },
      neha: {
        author: 'Neha Chaudhari',
        location: 'Navsari',
        treatment: 'ENT Consultation',
        quote:
          'One of the finest ENT centers serving Navsari, Bardoli, and Surat with modern cochlear implant support. Both doctors take time to explain everything clearly and care deeply about patients.',
      },
    },
    about: {
      kicker: 'About Sudeep ENT Hospital · Est. 1988',
      heading: 'Compassionate ENT care built over three decades',
      subtitle:
        'Serving Surat, Navsari, and Bardoli with ethical medicine, microsurgical expertise, and dedicated cochlear implant rehabilitation.',
      pillars: [
        {
          title: 'Patient-Centric Decisions',
          description:
            'Every clinical consultation prioritizes patient comfort, honest communication, and personalized recovery plans rather than unnecessary procedures.',
        },
        {
          title: 'Specialized ENT Surgeons',
          description:
            'Dr. Prayatna Kumar and Dr. Vidhi Gupta bring dedicated training in cochlear implants, skull base surgery, neuro-otology, and vertigo care.',
        },
        {
          title: 'Super Specialty Infrastructure',
          description:
            'Modular laminar-flow operation theatres paired with Zeiss surgical microscopy and Karl Storz imaging deliver predictable, sterile outcomes.',
        },
      ],
      specialistsKicker: 'Our Specialists',
      specialistsHeading: 'Experienced surgeons dedicated to clear outcomes',
      educationLabel: 'Education & Credentials',
      specialisationsLabel: 'Key Specialisations',
      locationsKicker: 'Contact & Addresses',
      locationsHeading: 'Our hospitals across South Gujarat',
      hoursLabel: 'Hours',
      phoneLabel: 'Phone',
      addressLabel: 'Address',
      directionsCta: 'Directions on Google Maps',
    },
    facilities: {
      kicker: 'Services & Infrastructure',
      heading: 'Advanced ENT facilities designed for safe recovery',
      subtitle:
        'Clinical expertise paired with laminar-flow operating rooms, high-resolution surgical optics, and fair, transparent patient care.',
      overviewP1:
        'The clinical expertise and nursing care provided by Sudeep ENT Hospital span ear, nose, throat, head and neck, and cochlear implant specialties—built to deliver dependable treatment at a fair price.',
      overviewP2:
        'We remain meticulous about surgical safety, infection control, and post-operative comfort, continually upgrading our diagnostic and microsurgical infrastructure to support smooth healing.',
      generalKicker: 'Hospital Infrastructure',
      generalHeading: 'General facilities',
      generalItems: [
        { title: 'Modular OT with Laminar Flow', detail: 'HEPA-filtered sterile surgical environment.' },
        { title: 'Zeiss Surgical Microscope', detail: 'High-resolution optics for microear precision.' },
        { title: 'Karl Storz Spice Camera', detail: 'HD endoscopic visualization for sinus & skull base.' },
        { title: 'Vertigo Diagnostic Lab', detail: 'Targeted vestibular & balance evaluation.' },
        { title: 'In-House Audiologist', detail: 'Hearing assessments & cochlear mapping.' },
        { title: 'Speech Room & Therapy', detail: 'Post-implant auditory & speech rehabilitation.' },
        { title: 'Mediclaim Support', detail: 'Guided insurance documentation & claims desk.' },
        { title: 'Cashless Transactions', detail: 'Streamlined billing with major TPA networks.' },
      ],
      specialKicker: 'Specialized Care',
      specialHeading: 'Procedures & post-care guides',
      filterAll: 'All Procedures',
      filterEar: 'Ear & Balance',
      filterNose: 'Nose & Sinus',
      filterThroat: 'Throat & Voice',
      postCareLabel: 'Post-Procedure Care',
      items: {
        'cochlear-implant': {
          categoryLabel: 'Ear & Balance',
          title: 'Cochlear Implant Surgery',
          description:
            'Restores functional hearing for congenital deaf-mute children and adults with severe-to-profound hearing loss. An internal electronic receiver stimulates the auditory nerve directly while working alongside an external speech processor.',
          afterCare:
            'Keep the surgical site dry during early healing and avoid head impact. Scheduled device activation, mapping sessions, and audiology-guided speech therapy ensure lasting hearing rehabilitation.',
          referenceLabel: 'Mayo Clinic Reference',
        },
        'vertigo-clinic': {
          categoryLabel: 'Ear & Balance',
          title: 'Vertigo Clinic',
          description:
            'Evaluates spinning sensations, dizziness, imbalance, and nausea caused by BPPV, vestibular neuritis, or Ménière’s disease. Care combines accurate vestibular testing with repositioning maneuvers, medication, and balance therapy.',
          afterCare:
            'Avoid sudden head turns, strenuous exercise, and heavy lifting during initial recovery. Scheduled follow-up visits monitor equilibrium and adjust vestibular rehabilitation exercises.',
          referenceLabel: 'NHS Inform Reference',
        },
        'tympanomastoid-surgery': {
          categoryLabel: 'Ear & Balance',
          title: 'Ear Discharge & Tympanomastoid Surgery',
          description:
            'Clears persistent middle-ear and mastoid infection or cholesteatoma while reconstructing the eardrum and ossicular chain to protect long-term hearing and prevent recurrent complications.',
          afterCare:
            'Prevent water from entering the operated ear, refrain from forceful nose-blowing, and finish prescribed ear drops and medications. Regular follow-up checks confirm clean graft healing.',
          referenceLabel: 'Clinical Overview',
        },
        'skull-base-surgeries': {
          categoryLabel: 'Nose & Sinus',
          title: 'Skull Base Surgeries',
          description:
            'Manages complex conditions along the base of the skull—including tumors, CSF leaks, vascular anomalies, and nerve compression—primarily through minimally invasive endoscopic nasal corridors for reduced trauma and faster recovery.',
          afterCare:
            'Avoid heavy lifting, straining, or activities that raise intracranial pressure while following prescribed medications and scheduled endoscopic post-operative reviews.',
          referenceLabel: 'ENT Health Reference',
        },
        'snoring-sleep-apnoea': {
          categoryLabel: 'Nose & Sinus',
          title: 'Snoring & Sleep Apnoea Clinic',
          description:
            'Identifies upper-airway obstructions causing loud snoring and disrupted breathing during sleep. Treatment plans combine lifestyle measures, oral appliances, CPAP guidance, or targeted airway surgery tailored to each patient.',
          afterCare:
            'Following airway or palate procedures, maintain a soft soothing diet, sleep with gentle head elevation, stay well hydrated, and attend follow-up reviews to verify restful breathing.',
          referenceLabel: 'Mayo Clinic Reference',
        },
        'tonsillectomy-adenoid': {
          categoryLabel: 'Throat & Voice',
          title: 'Tonsillectomy & Adenoid Surgeries',
          description:
            'Treats recurrent throat infections, enlarged tonsils, nasal blockage, and pediatric sleep-disordered breathing—restoring comfortable swallowing and clear nasal airflow.',
          afterCare:
            'Follow a cool, soft diet, maintain steady hydration, rest from strenuous activity for two weeks, and attend post-op checks. Report any fever or bleeding immediately to our clinical desk.',
          referenceLabel: 'NCBI Reference',
        },
        'microear-surgery': {
          categoryLabel: 'Ear & Balance',
          title: 'Microear Surgery',
          description:
            'Performs delicate middle- and inner-ear reconstruction—including tympanoplasty and ossicular repair—under high-magnification Zeiss surgical microscopy to improve hearing and halt chronic infection.',
          afterCare:
            'Keep the operated ear completely dry, avoid inserting cotton buds or objects into the canal, and adhere to prescribed drops and scheduled microscopic ear reviews.',
          referenceLabel: 'NCBI PMC Reference',
        },
        'allergy-clinic': {
          categoryLabel: 'Nose & Sinus',
          title: 'Allergy Clinic',
          description:
            'Diagnoses and manages allergic rhinitis, chronic sneezing, nasal congestion, and allergic sinusitis using trigger identification, targeted pharmacotherapy, and customized immunotherapy.',
          afterCare:
            'Patients follow individualized allergen-avoidance routines, gentle saline nasal care, and periodic reviews to prevent seasonal flare-ups and preserve comfortable breathing.',
          referenceLabel: 'Mayo Clinic Reference',
        },
        'otosclerosis-stapes': {
          categoryLabel: 'Ear & Balance',
          title: 'Otosclerosis & Stapes Surgery',
          description:
            'Addresses abnormal bone remodeling that immobilizes the stapes bone and causes progressive conductive hearing loss. Precision stapedotomy or stapedectomy places a micro-prosthesis to restore clear sound conduction.',
          afterCare:
            'Avoid air travel, heavy lifting, straining, or sudden pressure changes during early healing, and attend post-operative pure-tone audiometry as advised.',
          referenceLabel: 'NCBI PMC Reference',
        },
        'laryngology-mls': {
          categoryLabel: 'Throat & Voice',
          title: 'Laryngology & Microlaryngeal Surgery',
          description:
            'Diagnoses and treats voice and airway conditions such as vocal cord nodules, polyps, cysts, and chronic hoarseness using minimally invasive instruments designed to safeguard natural vocal quality.',
          afterCare:
            'Observe strict initial voice rest, stay consistently hydrated, avoid throat clearing or inhaled irritants, and follow guided voice therapy during recovery.',
          referenceLabel: 'NCBI PMC Reference',
        },
      },
    },
    mentions: {
      kicker: 'Recognition & Archive',
      heading: 'Mentions & milestones',
      subtitle:
        'National conferences, international fellowships, equipment firsts, and community recognition across Gujarat and India.',
      filterAll: 'All Milestones',
      filterAwards: 'Awards & Conferences',
      filterFellowships: 'Fellowships & Training',
      filterCommunity: 'Community & Dignitaries',
      viewLabel: 'View',
      locationLabel: 'Location',
      previous: 'Previous',
      next: 'Next',
      closeModal: 'Close milestone detail',
      items: {
        m1: { categoryLabel: 'Community & Dignitaries', title: 'Visit with MP Mr. Ishwar Parmar', description: 'Along with Member of Parliament Mr. Ishwar Parmar from Bardoli during community healthcare outreach.', location: 'Bardoli, Gujarat' },
        m2: { categoryLabel: 'Awards & Conferences', title: 'Best Temporal Bone Dissector', description: 'Awarded Best Temporal Bone Dissector at the Bhubaneswar Cochlear Implant Conference.', location: 'Bhubaneswar', highlight: 'National Award' },
        m3: { categoryLabel: 'Fellowships & Training', title: 'Cochlear Implant Training', description: 'Hands-on cochlear implantation workshop and surgical training session at Pushkar.', location: 'Pushkar' },
        m4: { categoryLabel: 'Community & Dignitaries', title: 'Sudeep Hospital Clinical Team', description: 'Dedicated nursing, audiometry, administrative, and support staff serving patients across our centers.', location: 'South Gujarat' },
        m5: { categoryLabel: 'Community & Dignitaries', title: 'Padmashri Mrs. Ramilaben Gamit', description: 'Honored to meet Padmashri awardee Mrs. Ramilaben Gamit from Tapi district.', location: 'Tapi, Gujarat' },
        m6: { categoryLabel: 'Fellowships & Training', title: 'Navigation & Robotics Training', description: 'Advanced surgical navigation and robotics workshop attended in Bangalore.', location: 'Bangalore' },
        m7: { categoryLabel: 'Community & Dignitaries', title: 'MLA Buhari Mr. Mohanbhai Dodia', description: 'With MLA Buhari Mr. Mohanbhai Dodia discussing regional ENT access and ear care awareness.', location: 'Buhari, Gujarat' },
        m8: { categoryLabel: 'Fellowships & Training', title: 'International Skull Base Fellowship', description: 'Welcoming Dr. Abdul from Yemen—our second international fellow in the skull base fellowship program established in 2019.', location: 'Fellowship Program · Est. 2019', highlight: 'International Fellow' },
        m9: { categoryLabel: 'Fellowships & Training', title: 'Visiting Neurosurgeon from South Africa', description: 'Dr. Seth, visiting neurosurgeon from South Africa, toured our modular surgical facilities and ENT unit.', location: 'International Visit' },
        m10: { categoryLabel: 'Community & Dignitaries', title: 'Visit with Mr. Parekh of Mandvi', description: 'Community healthcare interaction alongside BJP leader Mr. Parekh of Mandvi.', location: 'Mandvi, Gujarat' },
        m11: { categoryLabel: 'Community & Dignitaries', title: 'Swamiji from Swaminarayan Mandir Sankri', description: 'Blessings and interaction with Swamiji from Swaminarayan Mandir, Sankri.', location: 'Sankri, Gujarat' },
        m12: { categoryLabel: 'Awards & Conferences', title: 'Hyderabad ENT Conference', description: 'Academic exchange with renowned ENT surgeon Dr. T. N. Janakiram Sir at the Hyderabad conference.', location: 'Hyderabad' },
        m13: { categoryLabel: 'Awards & Conferences', title: 'Lions Club Nomination', description: 'Nominated for Best Outstanding Doctor by the Lions Club in recognition of dedicated regional ENT service.', location: 'Gujarat', highlight: 'Nomination' },
        m14: { categoryLabel: 'Awards & Conferences', title: 'Bhubaneswar Cochlear Conference', description: 'Participation and clinical case discussions at the national Cochlear Implant conference in Bhubaneswar.', location: 'Bhubaneswar' },
        m15: { categoryLabel: 'Fellowships & Training', title: 'Robotic & Navigation Mentorship', description: 'Specialized robotic and navigation surgery training with Dr. Vikas Agrawal Sir in Mumbai.', location: 'Mumbai' },
        m16: { categoryLabel: 'Awards & Conferences', title: 'Medtronic M5 Debrider Installation', description: 'Installed the Medtronic M5 microdebrider system—the first of its kind in South Gujarat for precision sinus surgery.', location: 'South Gujarat First', highlight: 'Technology Milestone' },
        m17: { categoryLabel: 'Fellowships & Training', title: 'Cochlear Implant Mentorship', description: 'Advanced cochlear implant training with Dr. Neeraj Suri Madam.', location: 'Clinical Training' },
      },
    },
    footer: {
      tagline:
        'Dedicated Ear, Nose, Throat, Vertigo, Skull Base, and Cochlear Implant care across South Gujarat since 1988.',
      hospitalHeading: 'Hospital',
      centersHeading: 'Hospital Centers',
      sundayClosed: 'Sunday · Closed (Emergency on call)',
      copyrightSuffix: 'All rights reserved.',
      regionLine: 'Surat · Navsari · Bardoli, Gujarat',
      languageLabel: 'Language',
    },
  },

  hi: {
    brandShort: 'सुदीप ENT',
    brandFull: 'सुदीप ईएनटी हॉस्पिटल',
    nav: {
      home: 'होम',
      about: 'हमारे बारे में',
      facilities: 'सुविधाएँ',
      mentions: 'उपलब्धियाँ',
      locations: 'स्थान',
      bookCall: 'कॉल करें',
      callPrefix: 'कॉल',
      openMenu: 'मेनू खोलें',
      closeMenu: 'मेनू बंद करें',
    },
    languagePrompt: {
      changeLanguage: 'भाषा',
      close: 'बंद करें',
    },
    home: {
      heroKicker: '1988 से विश्वसनीय ईएनटी देखभाल · सूरत · नवसारी · बारडोली',
      heroTitle: 'कान, नाक और गले के लिए विशेष चिकित्सा देखभाल',
      heroDesc:
        'दक्षिण गुजरात में माइक्रो-ईयर सर्जरी, कॉक्लियर इम्प्लांट, स्कल बेस प्रक्रियाएँ और वर्टिगो जांच—स्पष्ट मार्गदर्शन और आधुनिक सटीकता के साथ।',
      heroPrimaryCta: 'अपॉइंटमेंट बुक करें',
      heroSecondaryCta: 'सुविधाएँ देखें',
      heroImageAlt: 'सुदीप ईएनटी हॉस्पिटल का आधुनिक परामर्श कक्ष और एट्रियम',
      statsLabels: [
        'सफल ईएनटी सर्जरी',
        'दक्षिण गुजरात में सेवा वर्ष से',
        'केंद्र · सूरत, नवसारी, बारडोली',
        'लैमिनार फ्लो और ज़ाइस माइक्रोस्कोप',
      ],
      centersKicker: 'हमारे केंद्र · सोमवार से शनिवार',
      centersHeading: 'दक्षिण गुजरात में तीन सुविधाजनक केंद्र',
      days: 'सोमवार – शनिवार',
      openMaps: 'Google मैप्स में देखें',
      cochlearKicker: 'उत्कृष्टता केंद्र · दक्षिण गुजरात',
      cochlearHeading: 'बच्चों और वयस्कों के लिए कॉक्लियर इम्प्लांट देखभाल',
      cochlearDesc:
        'जन्मजात श्रवण हानि और गंभीर बधिरता के लिए आधुनिक सर्जिकल उपचार—इन-हाउस ऑडियोलॉजी, प्रोसेसर मैपिंग और स्पीच थेरेपी के पूर्ण सहयोग के साथ।',
      cochlearCall: 'कॉल करें',
      cochlearOverview: 'चिकित्सा जानकारी',
      careKicker: 'चिकित्सा विशेषताएँ',
      careHeading: 'सम्पूर्ण ईएनटी उपचार सेवाएँ',
      viewAllProcedures: 'सभी 10 उपचार देखें',
      explore: 'विस्तार से देखें',
      careAreas: [
        {
          title: 'कान और संतुलन',
          description:
            'माइक्रो-ईयर पुनर्निर्माण, टिम्पेनोमैस्टॉइड सर्जरी, स्टेपीज़ सर्जरी, वर्टिगो जांच और कॉक्लियर इम्प्लांट।',
          highlights: 'कॉक्लियर इम्प्लांट · वर्टिगो लैब · माइक्रो-ईयर',
        },
        {
          title: 'नाक और साइनस',
          description:
            'एंडोस्कोपिक साइनस जांच, एलर्जी क्लिनिक, खर्राटे एवं स्लीप एप्निया उपचार और स्कल बेस सर्जरी।',
          highlights: 'स्कल बेस · एलर्जी क्लिनिक · स्लीप एप्निया',
        },
        {
          title: 'गला और आवाज़',
          description:
            'टॉन्सिल एवं एडिनॉइड सर्जरी, माइक्रोलैरिंजियल वॉइस सर्जरी और सिर व गर्दन की संपूर्ण जांच।',
          highlights: 'टॉन्सिल और एडिनॉइड · लैरिंजोलॉजी · वॉइस केयर',
        },
      ],
      doctorsKicker: 'हमारे विशेषज्ञ चिकित्सक',
      doctorsHeading: 'अपने ईएनटी डॉक्टरों से मिलें',
      fullDoctorProfiles: 'पूरा परिचय देखें',
      whyKicker: 'सुदीप ईएनटी क्यों चुनें',
      whyHeading: 'सर्जिकल सुरक्षा और पारदर्शी सलाह पर केंद्रित',
      whyPoints: [
        {
          title: 'योग्य और विशेषज्ञ टीम',
          description:
            'कॉक्लियर इम्प्लांट, स्कल बेस सर्जरी, न्यूरो-ओटोलॉजी और वर्टिगो प्रबंधन में समर्पित विशेषज्ञता।',
        },
        {
          title: '10,000+ सफल सर्जरी का अनुभव',
          description:
            'राष्ट्रीय एवं अंतरराष्ट्रीय फ़ेलोशिप प्रशिक्षण के साथ 5 से 10+ वर्षों का सूक्ष्म शल्य चिकित्सा अनुभव।',
        },
        {
          title: 'स्थानीय व अंतरराष्ट्रीय रोगियों के लिए',
          description:
            'दक्षिण गुजरात के परिवारों और देश-विदेश से आने वाले रोगियों के लिए स्पष्ट व नैतिक उपचार योजनाएँ।',
        },
        {
          title: 'कैशलेस मेडिक्लेम और आधुनिक कक्ष',
          description:
            'एसी रिकवरी रूम, लिफ्ट सुविधा, इन-हाउस ऑडियोलॉजी एवं स्पीच थेरेपी और मेडिक्लेम सहायता।',
        },
      ],
      reviewsKicker: 'रोगियों के अनुभव',
      reviewsHeading: 'रोगियों और परिवारों का विश्वास',
      leaveReview: 'Google समीक्षा लिखें',
      readMoreReviews: 'अधिक Google समीक्षाएँ पढ़ें',
    },
    banner: {
      kicker: 'परामर्श डेस्क · सोम–शनि',
      title: 'क्या आपको ईएनटी विशेषज्ञ से परामर्श चाहिए?',
      subtitle:
        'सूरत, नवसारी या बारडोली में अपॉइंटमेंट लेने के लिए सीधे हमारे हॉस्पिटल डेस्क से बात करें।',
    },
    centers: {
      surat: {
        city: 'सूरत',
        area: 'सिटी लाइट · वराछा रोड',
        address:
          'रत्न सागर अपार्टमेंट, 204–206, वराछा नए पुलिस स्टेशन के पास, वराछा रोड, सूरत, गुजरात 395006',
        established: 'स्था. 2019',
      },
      navsari: {
        city: 'नवसारी',
        area: 'सांधकुवा · आशा नगर',
        address: 'YES बैंक के ऊपर, सांधकुवा, आशा नगर, नवसारी, गुजरात 396445',
        established: 'स्था. 2019',
      },
      bardoli: {
        city: 'बारडोली',
        area: 'सूरत – बारडोली हाईवे',
        address:
          'ब्लॉक नं-298, गुजरात स्टेट हाईवे, सूरत – बारडोली रोड, DGVCL के सामने, बारडोली, गुजरात 394601',
        established: 'स्था. 2019',
      },
    },
    doctors: {
      'prayatna-kumar': {
        name: 'डॉ. प्रयत्न कुमार',
        role: 'हेड एंड नेक · कॉक्लियर इम्प्लांट एवं स्कल बेस सर्जन',
        experience: '10+ वर्षों का चिकित्सीय अनुभव',
        summary:
          'कॉक्लियर इम्प्लांट, स्कल बेस प्रक्रियाओं और एंडोस्कोपिक साइनस व कान की सर्जरी में विशेष प्रशिक्षण प्राप्त वरिष्ठ ईएनटी सर्जन।',
        qualifications: [
          'M.S. E.N.T. — V.N.S.G.U., सूरत',
          'M.B.B.S. — V.N.S.G.U., सूरत',
        ],
        specialisations: [
          'कॉक्लियर इम्प्लांट',
          'नेज़ल एंडोस्कोपी',
          'स्कल बेस सर्जरी',
        ],
      },
      'vidhi-gupta': {
        name: 'डॉ. विधि गुप्ता',
        role: 'न्यूरो-ओटोलॉजी · वर्टिगो एवं स्टेपीज़ विशेषज्ञ',
        experience: '5+ वर्षों का चिकित्सीय अनुभव',
        summary:
          'संवेदनशील ईएनटी विशेषज्ञ, जो सटीक निदान, सरल संवाद और सुनने, संतुलन व नाक के विकारों के कुशल उपचार के लिए जानी जाती हैं।',
        qualifications: [
          'D.L.O. E.N.T. — मणिपाल',
          'M.B.B.S. — V.N.S.G.U., सूरत',
        ],
        specialisations: ['स्टेपीज़ सर्जरी', 'नेज़ल एंडोस्कोपी', 'वर्टिगो देखभाल'],
      },
    },
    reviews: {
      ankur: {
        author: 'अंकुर चौधरी',
        location: 'सूरत',
        treatment: 'नेज़ल पॉलिप सर्जरी',
        quote:
          'मेरी बहन की नाक में बड़ी गाँठ थी जिसे नेज़ल पॉलिप बताया गया। डॉ. प्रयत्न कुमार सर ने उसका ऑपरेशन किया और अब वह बिल्कुल ठीक है। हर ईएनटी समस्या के लिए सुदीप हॉस्पिटल भरोसेमंद है।',
      },
      alpana: {
        author: 'अल्पना वसावा',
        location: 'नवसारी एवं बारडोली',
        treatment: 'कॉक्लियर इम्प्लांट देखभाल',
        quote:
          'सूरत, नवसारी और बारडोली में समर्पित कॉक्लियर इम्प्लांट सुविधा वाला विश्वसनीय ईएनटी अस्पताल। डॉ. प्रयत्न और डॉ. विधि बहुत अनुभवी और संवेदनशील हैं।',
      },
      neha: {
        author: 'नेहा चौधरी',
        location: 'नवसारी',
        treatment: 'ईएनटी परामर्श',
        quote:
          'नवसारी, बारडोली और सूरत में आधुनिक कॉक्लियर इम्प्लांट सुविधाओं वाला बेहतरीन ईएनटी केंद्र। दोनों डॉक्टर हर बात स्पष्ट रूप से समझाते हैं।',
      },
    },
    about: {
      kicker: 'सुदीप ईएनटी हॉस्पिटल · स्थापना 1988',
      heading: 'तीन दशकों से समर्पित और संवेदनशील ईएनटी देखभाल',
      subtitle:
        'सूरत, नवसारी और बारडोली में नैतिक चिकित्सा, सूक्ष्म शल्य चिकित्सा और कॉक्लियर इम्प्लांट पुनर्वास सेवाएँ।',
      pillars: [
        {
          title: 'रोगी-केंद्रित निर्णय',
          description:
            'हर परामर्श में अनावश्यक प्रक्रियाओं से बचते हुए रोगी की सुविधा, स्पष्ट संवाद और व्यक्तिगत स्वास्थ्य लाभ को प्राथमिकता दी जाती है।',
        },
        {
          title: 'विशेषज्ञ ईएनटी सर्जन',
          description:
            'डॉ. प्रयत्न कुमार और डॉ. विधि गुप्ता कॉक्लियर इम्प्लांट, स्कल बेस सर्जरी, न्यूरो-ओटोलॉजी और वर्टिगो उपचार में विशेष रूप से प्रशिक्षित हैं।',
        },
        {
          title: 'सुपर स्पेशियलिटी सुविधाएँ',
          description:
            'ज़ाइस सर्जिकल माइक्रोस्कोप और कार्ल स्टॉर्ज़ इमेजिंग से सुसज्जित मॉड्यूलर लैमिनार-फ्लो ऑपरेशन थिएटर।',
        },
      ],
      specialistsKicker: 'हमारे विशेषज्ञ',
      specialistsHeading: 'सुरक्षित परिणामों के लिए समर्पित अनुभवी सर्जन',
      educationLabel: 'शिक्षा एवं योग्यता',
      specialisationsLabel: 'प्रमुख विशेषताएँ',
      locationsKicker: 'संपर्क और पते',
      locationsHeading: 'दक्षिण गुजरात में हमारे अस्पताल',
      hoursLabel: 'समय',
      phoneLabel: 'फ़ोन',
      addressLabel: 'पता',
      directionsCta: 'Google मैप्स पर रास्ता देखें',
    },
    facilities: {
      kicker: 'सेवाएँ एवं बुनियादी ढाँचा',
      heading: 'सुरक्षित उपचार के लिए आधुनिक ईएनटी सुविधाएँ',
      subtitle:
        'उचित और पारदर्शी शुल्क पर लैमिनार-फ्लो ऑपरेशन थिएटर, उच्च-स्तरीय सर्जिकल ऑप्टिक्स और विशेषज्ञ देखभाल।',
      overviewP1:
        'सुदीप ईएनटी हॉस्पिटल की चिकित्सा विशेषज्ञता और नर्सिंग देखभाल कान, नाक, गला, सिर व गर्दन और कॉक्लियर इम्प्लांट की सभी आवश्यकताओं को भरोसेमंद ढंग से पूरा करती है।',
      overviewP2:
        'हम शल्य सुरक्षा, संक्रमण नियंत्रण और रोगी की सुविधा के प्रति पूरी तरह सतर्क हैं और निरंतर आधुनिक तकनीक में निवेश करते रहते हैं।',
      generalKicker: 'अस्पताल सुविधाएँ',
      generalHeading: 'सामान्य सुविधाएँ',
      generalItems: [
        { title: 'लैमिनार फ्लो मॉड्यूलर ओटी', detail: 'HEPA-फ़िल्टर युक्त संक्रमण-मुक्त ऑपरेशन थिएटर।' },
        { title: 'ज़ाइस सर्जिकल माइक्रोस्कोप', detail: 'माइक्रो-ईयर सर्जरी के लिए उच्च-स्पष्टता ऑप्टिक्स।' },
        { title: 'कार्ल स्टॉर्ज़ स्पाइस कैमरा', detail: 'साइनस और स्कल बेस के लिए HD एंडोस्कोपी।' },
        { title: 'वर्टिगो डायग्नोस्टिक लैब', detail: 'संतुलन एवं चक्कर से संबंधित सटीक जांच।' },
        { title: 'इन-हाउस ऑडियोलॉजिस्ट', detail: 'श्रवण परीक्षण और कॉक्लियर मैपिंग।' },
        { title: 'स्पीच रूम और थेरेपी', detail: 'इम्प्लांट के बाद श्रवण एवं वाणी पुनर्वास।' },
        { title: 'मेडिक्लेम सहायता', detail: 'बीमा दस्तावेज़ीकरण और क्लेम मार्गदर्शन।' },
        { title: 'कैशलेस लेनदेन', detail: 'प्रमुख TPA नेटवर्क के साथ सरल बिलिंग।' },
      ],
      specialKicker: 'विशेष उपचार',
      specialHeading: 'प्रक्रियाएँ और देखभाल निर्देश',
      filterAll: 'सभी उपचार',
      filterEar: 'कान और संतुलन',
      filterNose: 'नाक और साइनस',
      filterThroat: 'गला और आवाज़',
      postCareLabel: 'ऑपरेशन के बाद की देखभाल',
      items: {
        'cochlear-implant': {
          categoryLabel: 'कान और संतुलन',
          title: 'कॉक्लियर इम्प्लांट सर्जरी',
          description:
            'जन्मजात श्रवण हानि वाले बच्चों और गंभीर बधिरता से प्रभावित वयस्कों की सुनने की क्षमता लौटाती है। आंतरिक उपकरण श्रवण तंत्रिका को सीधे उत्तेजित करता है और बाहरी प्रोसेसर के साथ कार्य करता है।',
          afterCare:
            'प्रारंभिक उपचार के दौरान सर्जरी वाले स्थान को सूखा रखें और सिर पर चोट से बचें। नियमित डिवाइस मैपिंग और स्पीच थेरेपी से बेहतर परिणाम मिलते हैं।',
          referenceLabel: 'मेयो क्लिनिक संदर्भ',
        },
        'vertigo-clinic': {
          categoryLabel: 'कान और संतुलन',
          title: 'वर्टिगो क्लिनिक',
          description:
            'BPPV, वेस्टिबुलर न्यूराइटिस या मेनियर रोग के कारण चक्कर, असंतुलन और मतली की सटीक जांच कर रिपोज़िशनिंग प्रक्रिया, दवा और बैलेंस थेरेपी से उपचार किया जाता है।',
          afterCare:
            'शुरुआती दिनों में सिर को अचानक घुमाने, भारी व्यायाम और वज़न उठाने से बचें। फॉलो-अप जांच से संतुलन में सुधार की निगरानी की जाती है।',
          referenceLabel: 'NHS इन्फॉर्म संदर्भ',
        },
        'tympanomastoid-surgery': {
          categoryLabel: 'कान और संतुलन',
          title: 'कान बहना एवं टिम्पेनोमैस्टॉइड सर्जरी',
          description:
            'लगातार कान के संक्रमण या कोलेस्टीटोमा को साफ करते हुए कान के पर्दे और अस्थिकाओं का पुनर्निर्माण किया जाता है ताकि सुनने की शक्ति सुरक्षित रहे।',
          afterCare:
            'ऑपरेट किए गए कान में पानी न जाने दें, ज़ोर से नाक न छिनकें और निर्धारित ईयर ड्रॉप्स तथा दवाएँ पूरी लें।',
          referenceLabel: 'चिकित्सा सारांश',
        },
        'skull-base-surgeries': {
          categoryLabel: 'नाक और साइनस',
          title: 'स्कल बेस सर्जरी',
          description:
            'खोपड़ी के आधार से जुड़े ट्यूमर, CSF लीक और तंत्रिका दबाव जैसी जटिल स्थितियों का न्यूनतम एंडोस्कोपिक नाक के मार्ग से सुरक्षित उपचार किया जाता है।',
          afterCare:
            'भारी वज़न उठाने व अधिक तनाव से बचें तथा डॉक्टर द्वारा बताई गई दवाएँ और एंडोस्कोपिक फॉलो-अप जांच समय पर कराएँ।',
          referenceLabel: 'ENT हेल्थ संदर्भ',
        },
        'snoring-sleep-apnoea': {
          categoryLabel: 'नाक और साइनस',
          title: 'खर्राटे और स्लीप एप्निया क्लिनिक',
          description:
            'नींद में तेज़ खर्राटे और सांस रुकने के कारणों की पहचान कर जीवनशैली सुधार, ओरल अप्लायंस, CPAP मार्गदर्शन या लक्षित एयरवे सर्जरी से उपचार किया जाता है।',
          afterCare:
            'प्रक्रिया के बाद नरम व हल्का भोजन लें, सोते समय सिर थोड़ा ऊँचा रखें और पर्याप्त पानी पिएँ।',
          referenceLabel: 'मेयो क्लिनिक संदर्भ',
        },
        'tonsillectomy-adenoid': {
          categoryLabel: 'गला और आवाज़',
          title: 'टॉन्सिल और एडिनॉइड सर्जरी',
          description:
            'बार-बार गले के संक्रमण, बढ़े हुए टॉन्सिल, नाक बंद होने और बच्चों में नींद संबंधी सांस समस्या का प्रभावी उपचार कर सामान्य श्वसन बहाल किया जाता है।',
          afterCare:
            'ठंडा और नरम भोजन लें, पर्याप्त तरल पदार्थ पिएँ, दो सप्ताह कठिन गतिविधि से बचें और बुखार या रक्तस्राव होने पर तुरंत संपर्क करें।',
          referenceLabel: 'NCBI संदर्भ',
        },
        'microear-surgery': {
          categoryLabel: 'कान और संतुलन',
          title: 'माइक्रो-ईयर सर्जरी',
          description:
            'ज़ाइस सर्जिकल माइक्रोस्कोप की मदद से मध्य और आंतरिक कान की सूक्ष्म मरम्मत (टिम्पेनोप्लास्टी आदि) कर श्रवण सुधार और संक्रमण नियंत्रण किया जाता है।',
          afterCare:
            'कान को पूरी तरह सूखा रखें, कान में कोई वस्तु न डालें और निर्धारित ड्रॉप्स व जांच का पालन करें।',
          referenceLabel: 'NCBI PMC संदर्भ',
        },
        'allergy-clinic': {
          categoryLabel: 'नाक और साइनस',
          title: 'एलर्जी क्लिनिक',
          description:
            'एलर्जिक राइनाइटिस, लगातार छींक, नाक बंद और साइनस एलर्जी का ट्रिगर पहचान, दवाओं और अनुकूलित इम्यूनोथेरेपी द्वारा उपचार।',
          afterCare:
            'व्यक्तिगत एलर्जी बचाव निर्देशों, सलाइन नेज़ल केयर और नियमित समीक्षा का पालन करें।',
          referenceLabel: 'मेयो क्लिनिक संदर्भ',
        },
        'otosclerosis-stapes': {
          categoryLabel: 'कान और संतुलन',
          title: 'ओटोस्क्लेरोसिस एवं स्टेपीज़ सर्जरी',
          description:
            'मध्य कान की अस्थि के जाम होने से धीरे-धीरे बढ़ती श्रवण हानि को माइक्रो-प्रोस्थेसिस प्रत्यारोपण द्वारा ठीक कर स्पष्ट ध्वनि संचार लौटाया जाता है।',
          afterCare:
            'प्रारंभिक रिकवरी में हवाई यात्रा, भारी वज़न उठाने व अचानक दबाव बदलाव से बचें और ऑडियोमेट्री जांच कराएँ।',
          referenceLabel: 'NCBI PMC संदर्भ',
        },
        'laryngology-mls': {
          categoryLabel: 'गला और आवाज़',
          title: 'लैरिंजोलॉजी एवं माइक्रोलैरिंजियल सर्जरी',
          description:
            'वोकल कॉर्ड नोड्यूल्स, पॉलिप, सिस्ट और लगातार आवाज़ बैठने की समस्या का सूक्ष्म उपकरणों से सुरक्षित उपचार ताकि प्राकृतिक आवाज़ बनी रहे।',
          afterCare:
            'शुरुआती पूर्ण वॉइस रेस्ट का पालन करें, पर्याप्त पानी पिएँ और वॉइस थेरेपी से आवाज़ की रिकवरी सुनिश्चित करें।',
          referenceLabel: 'NCBI PMC संदर्भ',
        },
      },
    },
    mentions: {
      kicker: 'सम्मान एवं अभिलेखागार',
      heading: 'उपलब्धियाँ और उल्लेख',
      subtitle:
        'राष्ट्रीय सम्मेलन, अंतरराष्ट्रीय फ़ेलोशिप, आधुनिक उपकरण और गुजरात व भारत में सामाजिक सम्मान।',
      filterAll: 'सभी उपलब्धियाँ',
      filterAwards: 'पुरस्कार और सम्मेलन',
      filterFellowships: 'फ़ेलोशिप और प्रशिक्षण',
      filterCommunity: 'समुदाय और अतिथि',
      viewLabel: 'देखें',
      locationLabel: 'स्थान',
      previous: 'पिछला',
      next: 'अगला',
      closeModal: 'बंद करें',
      items: {
        m1: { categoryLabel: 'समुदाय और अतिथि', title: 'सांसद श्री ईश्वर परमार के साथ भेंट', description: 'सामुदायिक स्वास्थ्य जागरूकता कार्यक्रम के दौरान बारडोली के सांसद श्री ईश्वर परमार के साथ।', location: 'बारडोली, गुजरात' },
        m2: { categoryLabel: 'पुरस्कार और सम्मेलन', title: 'सर्वश्रेष्ठ टेम्पोरल बोन डिसेक्टर', description: 'भुवनेश्वर कॉक्लियर इम्प्लांट सम्मेलन में सर्वश्रेष्ठ टेम्पोरल बोन डिसेक्टर सम्मान प्राप्त।', location: 'भुवनेश्वर', highlight: 'राष्ट्रीय सम्मान' },
        m3: { categoryLabel: 'फ़ेलोशिप और प्रशिक्षण', title: 'कॉक्लियर इम्प्लांट प्रशिक्षण', description: 'पुष्कर में आयोजित व्यावहारिक कॉक्लियर इम्प्लांटेशन कार्यशाला और सर्जिकल प्रशिक्षण।', location: 'पुष्कर' },
        m4: { categoryLabel: 'समुदाय और अतिथि', title: 'सुदीप हॉस्पिटल की चिकित्सा टीम', description: 'हमारे सभी केंद्रों में रोगियों की सेवा में समर्पित नर्सिंग, ऑडियोमेट्री और सहयोगी स्टाफ।', location: 'दक्षिण गुजरात' },
        m5: { categoryLabel: 'समुदाय और अतिथि', title: 'पद्मश्री श्रीमती रमीलाबेन गामित', description: 'तापी ज़िले की पद्मश्री सम्मानित श्रीमती रमीलाबेन गामित के साथ गरिमामय भेंट।', location: 'तापी, गुजरात' },
        m6: { categoryLabel: 'फ़ेलोशिप और प्रशिक्षण', title: 'नेविगेशन एवं रोबोटिक्स प्रशिक्षण', description: 'बैंगलोर में आधुनिक सर्जिकल नेविगेशन और रोबोटिक्स कार्यशाला में सहभागिता।', location: 'बैंगलोर' },
        m7: { categoryLabel: 'समुदाय और अतिथि', title: 'विधायक बुहारी श्री मोहनभाई डोडिया', description: 'क्षेत्रीय ईएनटी स्वास्थ्य सेवाओं पर बुहारी विधायक श्री मोहनभाई डोडिया के साथ चर्चा।', location: 'बुहारी, गुजरात' },
        m8: { categoryLabel: 'फ़ेलोशिप और प्रशिक्षण', title: 'अंतरराष्ट्रीय स्कल बेस फ़ेलोशिप', description: 'यमन से आए डॉ. अब्दुल—2019 में शुरू हुए स्कल बेस फ़ेलोशिप कार्यक्रम के हमारे दूसरे अंतरराष्ट्रीय फ़ेलो।', location: 'फ़ेलोशिप कार्यक्रम · स्था. 2019', highlight: 'अंतरराष्ट्रीय फ़ेलो' },
        m9: { categoryLabel: 'फ़ेलोशिप और प्रशिक्षण', title: 'दक्षिण अफ्रीका से न्यूरोसर्जन का दौरा', description: 'दक्षिण अफ्रीका के न्यूरोसर्जन डॉ. सेठ ने हमारी मॉड्यूलर सर्जिकल सुविधाओं और ईएनटी इकाई का निरीक्षण किया।', location: 'अंतरराष्ट्रीय भेंट' },
        m10: { categoryLabel: 'समुदाय और अतिथि', title: 'मांडवी के श्री पारख के साथ भेंट', description: 'मांडवी में सामुदायिक स्वास्थ्य पहल के दौरान भाजपा नेता श्री पारख के साथ।', location: 'मांडवी, गुजरात' },
        m11: { categoryLabel: 'समुदाय और अतिथि', title: 'स्वामीनारायण मंदिर सांकरी के स्वामीजी', description: 'स्वामीनारायण मंदिर सांकरी के पूज्य स्वामीजी से आशीर्वाद एवं संवाद।', location: 'सांकरी, गुजरात' },
        m12: { categoryLabel: 'पुरस्कार और सम्मेलन', title: 'हैदराबाद ईएनटी सम्मेलन', description: 'हैदराबाद सम्मेलन में प्रसिद्ध ईएनटी सर्जन डॉ. टी. एन. जानकीराम सर के साथ शैक्षणिक संवाद।', location: 'हैदराबाद' },
        m13: { categoryLabel: 'पुरस्कार और सम्मेलन', title: 'लायंस क्लब नामांकन', description: 'क्षेत्रीय ईएनटी सेवाओं के सम्मान में लायंस क्लब द्वारा सर्वश्रेष्ठ उत्कृष्ट चिकित्सक के लिए नामांकित।', location: 'गुजरात', highlight: 'नामांकन' },
        m14: { categoryLabel: 'पुरस्कार और सम्मेलन', title: 'भुवनेश्वर कॉक्लियर सम्मेलन', description: 'भुवनेश्वर में राष्ट्रीय कॉक्लियर इम्प्लांट सम्मेलन में सहभागिता एवं केस चर्चा।', location: 'भुवनेश्वर' },
        m15: { categoryLabel: 'फ़ेलोशिप और प्रशिक्षण', title: 'रोबोटिक एवं नेविगेशन मार्गदर्शन', description: 'मुंबई में डॉ. विकास अग्रवाल सर के मार्गदर्शन में विशेष रोबोटिक और नेविगेशन सर्जरी प्रशिक्षण।', location: 'मुंबई' },
        m16: { categoryLabel: 'पुरस्कार और सम्मेलन', title: 'मेडट्रॉनिक M5 डिब्राइडर स्थापना', description: 'सटीक साइनस सर्जरी के लिए दक्षिण गुजरात में पहली बार मेडट्रॉनिक M5 माइक्रोडिब्राइडर प्रणाली स्थापित।', location: 'दक्षिण गुजरात में प्रथम', highlight: 'तकनीकी उपलब्धि' },
        m17: { categoryLabel: 'फ़ेलोशिप और प्रशिक्षण', title: 'कॉक्लियर इम्प्लांट मार्गदर्शन', description: 'डॉ. नीरज सूरी मैडम के साथ उन्नत कॉक्लियर इम्प्लांट प्रशिक्षण।', location: 'चिकित्सीय प्रशिक्षण' },
      },
    },
    footer: {
      tagline:
        '1988 से दक्षिण गुजरात में कान, नाक, गला, वर्टिगो, स्कल बेस और कॉक्लियर इम्प्लांट की समर्पित देखभाल।',
      hospitalHeading: 'अस्पताल',
      centersHeading: 'अस्पताल केंद्र',
      sundayClosed: 'रविवार · बंद (आपातकालीन सेवा ऑन कॉल)',
      copyrightSuffix: 'सर्वाधिकार सुरक्षित।',
      regionLine: 'सूरत · नवसारी · बारडोली, गुजरात',
      languageLabel: 'भाषा',
    },
  },

  gu: {
    brandShort: 'સુદીપ ENT',
    brandFull: 'સુદીપ ઈએનટી હોસ્પિટલ',
    nav: {
      home: 'હોમ',
      about: 'અમારા વિશે',
      facilities: 'સુવિધાઓ',
      mentions: 'સિદ્ધિઓ',
      locations: 'સ્થળો',
      bookCall: 'કૉલ કરો',
      callPrefix: 'કૉલ',
      openMenu: 'મેનૂ ખોલો',
      closeMenu: 'મેનૂ બંધ કરો',
    },
    languagePrompt: {
      changeLanguage: 'ભાષા',
      close: 'બંધ કરો',
    },
    home: {
      heroKicker: '1988 થી વિશ્વસનીય ઈએનટી સંભાળ · સુરત · નવસારી · બારડોલી',
      heroTitle: 'કાન, નાક અને ગળા માટે વિશેષ તબીબી સંભાળ',
      heroDesc:
        'દક્ષિણ ગુજરાતમાં માઇક્રો-ઇયર સર્જરી, કોક્લિયર ઇમ્પ્લાન્ટ, સ્કલ બેઝ પ્રક્રિયાઓ અને વર્ટિગો તપાસ—સ્પષ્ટ માર્ગદર્શન અને આધુનિક ચોકસાઈ સાથે.',
      heroPrimaryCta: 'અપોઇન્ટમેન્ટ બુક કરો',
      heroSecondaryCta: 'સુવિધાઓ જુઓ',
      heroImageAlt: 'સુદીપ ઈએનટી હોસ્પિટલનું આધુનિક કન્સલ્ટેશન સ્યુટ અને એટ્રિયમ',
      statsLabels: [
        'સફળ ઈએનટી સર્જરી',
        'દક્ષિણ ગુજરાતમાં સેવા વર્ષથી',
        'કેન્દ્રો · સુરત, નવસારી, બારડોલી',
        'લેમિનાર ફ્લો અને ઝાઈસ માઇક્રોસ્કોપ',
      ],
      centersKicker: 'અમારા કેન્દ્રો · સોમવારથી શનિવાર',
      centersHeading: 'દક્ષિણ ગુજરાતમાં ત્રણ સુવિધાજનક કેન્દ્રો',
      days: 'સોમવાર – શનિવાર',
      openMaps: 'Google મેપ્સમાં ખોલો',
      cochlearKicker: 'ઉત્કૃષ્ટતા કેન્દ્ર · દક્ષિણ ગુજરાત',
      cochlearHeading: 'બાળકો અને પુખ્ત વયના લોકો માટે કોક્લિયર ઇમ્પ્લાન્ટ સંભાળ',
      cochlearDesc:
        'જન્મજાત સાંભળવાની ખામી અને ગંભીર બહેરાશ માટે આધુનિક સર્જિકલ સારવાર—ઇન-હાઉસ ઓડિયોલોજી, પ્રોસેસર મેપિંગ અને સ્પીચ થેરાપીના સંપૂર્ણ સહયોગ સાથે.',
      cochlearCall: 'કૉલ કરો',
      cochlearOverview: 'તબીબી માહિતી',
      careKicker: 'તબીબી વિશેષતાઓ',
      careHeading: 'સંપૂર્ણ ઈએનટી સારવાર સેવાઓ',
      viewAllProcedures: 'તમામ 10 સારવાર જુઓ',
      explore: 'વિગતે જુઓ',
      careAreas: [
        {
          title: 'કાન અને સંતુલન',
          description:
            'માઇક્રો-ઇયર પુનર્નિર્માણ, ટિમ્પેનોમેસ્ટોઇડ સર્જરી, સ્ટેપીઝ સર્જરી, વર્ટિગો તપાસ અને કોક્લિયર ઇમ્પ્લાન્ટ.',
          highlights: 'કોક્લિયર ઇમ્પ્લાન્ટ · વર્ટિગો લેબ · માઇક્રો-ઇયર',
        },
        {
          title: 'નાક અને સાઇનસ',
          description:
            'એન્ડોસ્કોપિક સાઇનસ તપાસ, એલર્જી ક્લિનિક, નસકોરા અને સ્લીપ એપનિયા સારવાર તેમજ સ્કલ બેઝ સર્જરી.',
          highlights: 'સ્કલ બેઝ · એલર્જી ક્લિનિક · સ્લીપ એપનિયા',
        },
        {
          title: 'ગળું અને અવાજ',
          description:
            'ટોન્સિલ અને એડિનોઇડ સર્જરી, માઇક્રોલેરિંજિયલ વોઇસ સર્જરી અને માથા તથા ગળાની સંપૂર્ણ તપાસ.',
          highlights: 'ટોન્સિલ અને એડિનોઇડ · લેરિંજોલોજી · વોઇસ કેર',
        },
      ],
      doctorsKicker: 'અમારા નિષ્ણાત તબીબો',
      doctorsHeading: 'તમારા ઈએનટી ડૉક્ટરોને મળો',
      fullDoctorProfiles: 'સંપૂર્ણ પરિચય જુઓ',
      whyKicker: 'સુદીપ ઈએનટી શા માટે પસંદ કરશો',
      whyHeading: 'સર્જિકલ સુરક્ષા અને પારદર્શક સલાહ પર આધારિત',
      whyPoints: [
        {
          title: 'લાયક અને નિષ્ણાત ટીમ',
          description:
            'કોક્લિયર ઇમ્પ્લાન્ટ, સ્કલ બેઝ સર્જરી, ન્યુરો-ઓટોલોજી અને વર્ટિગો વ્યવસ્થાપનમાં સમર્પિત નિષ્ણાતતા.',
        },
        {
          title: '10,000+ સફળ સર્જરીનો અનુભવ',
          description:
            'રાષ્ટ્રીય અને આંતરરાષ્ટ્રીય ફેલોશિપ તાલીમ સાથે 5 થી 10+ વર્ષનો સૂક્ષ્મ શસ્ત્રક્રિયા અનુભવ.',
        },
        {
          title: 'સ્થાનિક અને આંતરરાષ્ટ્રીય દર્દીઓ માટે',
          description:
            'દક્ષિણ ગુજરાતના પરિવારો અને દેશ-વિદેશથી આવતા દર્દીઓ માટે પારદર્શક અને નૈતિક સારવાર યોજનાઓ.',
        },
        {
          title: 'કેશલેસ મેડિકલેમ અને આધુનિક રૂમ',
          description:
            'એસી રિકવરી રૂમ, લિફ્ટ સુવિધા, ઇન-હાઉસ ઓડિયોલોજી અને સ્પીચ થેરાપી તેમજ મેડિકલેમ સહાય.',
        },
      ],
      reviewsKicker: 'દર્દીઓના અનુભવો',
      reviewsHeading: 'દર્દીઓ અને પરિવારોનો વિશ્વાસ',
      leaveReview: 'Google રિવ્યૂ લખો',
      readMoreReviews: 'વધુ Google રિવ્યૂ વાંચો',
    },
    banner: {
      kicker: 'કન્સલ્ટેશન ડેસ્ક · સોમ–શનિ',
      title: 'શું તમને ઈએનટી નિષ્ણાતની સલાહ જોઈએ છે?',
      subtitle:
        'સુરત, નવસારી અથવા બારડોલીમાં મુલાકાત માટે સીધો અમારા હોસ્પિટલ ડેસ્કનો સંપર્ક કરો.',
    },
    centers: {
      surat: {
        city: 'સુરત',
        area: 'સિટી લાઇટ · વરાછા રોડ',
        address:
          'રત્ન સાગર એપાર્ટમેન્ટ, 204–206, વરાછા નવા પોલીસ સ્ટેશન પાસે, વરાછા રોડ, સુરત, ગુજરાત 395006',
        established: 'સ્થા. 2019',
      },
      navsari: {
        city: 'નવસારી',
        area: 'સાંધકુવા · આશા નગર',
        address: 'YES બેંક ઉપર, સાંધકુવા, આશા નગર, નવસારી, ગુજરાત 396445',
        established: 'સ્થા. 2019',
      },
      bardoli: {
        city: 'બારડોલી',
        area: 'સુરત – બારડોલી હાઇવે',
        address:
          'બ્લોક નં-298, ગુજરાત સ્ટેટ હાઇવે, સુરત – બારડોલી રોડ, DGVCL સામે, બારડોલી, ગુજરાત 394601',
        established: 'સ્થા. 2019',
      },
    },
    doctors: {
      'prayatna-kumar': {
        name: 'ડૉ. પ્રયત્ન કુમાર',
        role: 'હેડ એન્ડ નેક · કોક્લિયર ઇમ્પ્લાન્ટ અને સ્કલ બેઝ સર્જન',
        experience: '10+ વર્ષનો તબીબી અનુભવ',
        summary:
          'કોક્લિયર ઇમ્પ્લાન્ટ, સ્કલ બેઝ પ્રક્રિયાઓ અને એન્ડોસ્કોપિક સાઇનસ તથા કાનની સર્જરીમાં વિશેષ તાલીમ પામેલા વરિષ્ઠ ઈએનટી સર્જન.',
        qualifications: [
          'M.S. E.N.T. — V.N.S.G.U., સુરત',
          'M.B.B.S. — V.N.S.G.U., સુરત',
        ],
        specialisations: [
          'કોક્લિયર ઇમ્પ્લાન્ટ',
          'નેઝલ એન્ડોસ્કોપી',
          'સ્કલ બેઝ સર્જરી',
        ],
      },
      'vidhi-gupta': {
        name: 'ડૉ. વિધિ ગુપ્તા',
        role: 'ન્યુરો-ઓટોલોજી · વર્ટિગો અને સ્ટેપીઝ નિષ્ણાત',
        experience: '5+ વર્ષનો તબીબી અનુભવ',
        summary:
          'સંવેદનશીલ ઈએનટી નિષ્ણાત, જે સચોટ નિદાન, સરળ સંવાદ અને સાંભળવાની, સંતુલનની તથા નાકની સમસ્યાઓની કુશળ સારવાર માટે જાણીતા છે.',
        qualifications: [
          'D.L.O. E.N.T. — મણિપાલ',
          'M.B.B.S. — V.N.S.G.U., સુરત',
        ],
        specialisations: ['સ્ટેપીઝ સર્જરી', 'નેઝલ એન્ડોસ્કોપી', 'વર્ટિગો સંભાળ'],
      },
    },
    reviews: {
      ankur: {
        author: 'અંકુર ચૌધરી',
        location: 'સુરત',
        treatment: 'નેઝલ પોલિપ સર્જરી',
        quote:
          'મારી બહેનના નાકમાં મોટી ગાંઠ હતી જેનું નિદાન નેઝલ પોલિપ તરીકે થયું હતું. ડૉ. પ્રયત્ન કુમાર સરે ઓપરેશન કર્યું અને હવે તે એકદમ સ્વસ્થ છે. દરેક ઈએનટી સમસ્યા માટે સુદીપ હોસ્પિટલ વિશ્વસનીય છે.',
      },
      alpana: {
        author: 'અલ્પના વસાવા',
        location: 'નવસારી અને બારડોલી',
        treatment: 'કોક્લિયર ઇમ્પ્લાન્ટ સંભાળ',
        quote:
          'સુરત, નવસારી અને બારડોલીમાં સમર્પિત કોક્લિયર ઇમ્પ્લાન્ટ સુવિધા ધરાવતી વિશ્વસનીય ઈએનટી હોસ્પિટલ. ડૉ. પ્રયત્ન અને ડૉ. વિધિ ખૂબ અનુભવી અને દયાળુ છે.',
      },
      neha: {
        author: 'નેહા ચૌધરી',
        location: 'નવસારી',
        treatment: 'ઈએનટી પરામર્શ',
        quote:
          'નવસારી, બારડોલી અને સુરતમાં આધુનિક કોક્લિયર ઇમ્પ્લાન્ટ સુવિધા ધરાવતું શ્રેષ્ઠ ઈએનટી કેન્દ્ર. બંને ડૉક્ટરો દરેક બાબત સ્પષ્ટ રીતે સમજાવે છે.',
      },
    },
    about: {
      kicker: 'સુદીપ ઈએનટી હોસ્પિટલ · સ્થાપના 1988',
      heading: 'ત્રણ દાયકાથી સમર્પિત અને સંવેદનશીલ ઈએનટી સંભાળ',
      subtitle:
        'સુરત, નવસારી અને બારડોલીમાં નૈતિક તબીબી સેવા, સૂક્ષ્મ શસ્ત્રક્રિયા અને કોક્લિયર ઇમ્પ્લાન્ટ પુનર્વસન.',
      pillars: [
        {
          title: 'દર્દી-કેન્દ્રિત નિર્ણયો',
          description:
            'દરેક પરામર્શમાં બિનજરૂરી પ્રક્રિયાઓ ટાળી દર્દીની સુવિધા, સ્પષ્ટ સંવાદ અને વ્યક્તિગત સાજા થવાની યોજનાને પ્રાથમિકતા આપવામાં આવે છે.',
        },
        {
          title: 'નિષ્ણાત ઈએનટી સર્જનો',
          description:
            'ડૉ. પ્રયત્ન કુમાર અને ડૉ. વિધિ ગુપ્તા કોક્લિયર ઇમ્પ્લાન્ટ, સ્કલ બેઝ સર્જરી, ન્યુરો-ઓટોલોજી અને વર્ટિગો સારવારમાં વિશેષ તાલીમ ધરાવે છે.',
        },
        {
          title: 'સુપર સ્પેશિયાલિટી સુવિધાઓ',
          description:
            'ઝાઈસ સર્જિકલ માઇક્રોસ્કોપ અને કાર્લ સ્ટોર્ઝ ઇમેજિંગથી સજ્જ મોડ્યુલર લેમિનાર-ફ્લો ઓપરેશન થિયેટર.',
        },
      ],
      specialistsKicker: 'અમારા નિષ્ણાતો',
      specialistsHeading: 'સુરક્ષિત પરિણામો માટે સમર્પિત અનુભવી સર્જનો',
      educationLabel: 'શિક્ષણ અને લાયકાત',
      specialisationsLabel: 'મુખ્ય વિશેષતાઓ',
      locationsKicker: 'સંપર્ક અને સરનામા',
      locationsHeading: 'દક્ષિણ ગુજરાતમાં અમારી હોસ્પિટલો',
      hoursLabel: 'સમય',
      phoneLabel: 'ફોન',
      addressLabel: 'સરનામું',
      directionsCta: 'Google મેપ્સ પર રસ્તો જુઓ',
    },
    facilities: {
      kicker: 'સેવાઓ અને ઇન્ફ્રાસ્ટ્રક્ચર',
      heading: 'સુરક્ષિત સારવાર માટે આધુનિક ઈએનટી સુવિધાઓ',
      subtitle:
        'વાજબી અને પારદર્શક દરે લેમિનાર-ફ્લો ઓપરેશન થિયેટર, ઉચ્ચ-ગુણવત્તાવાળા સર્જિકલ ઓપ્ટિક્સ અને નિષ્ણાત સંભાળ.',
      overviewP1:
        'સુદીપ ઈએનટી હોસ્પિટલની તબીબી નિષ્ણાતતા અને નર્સિંગ સંભાળ કાન, નાક, ગળું, માથું અને ગળું તથા કોક્લિયર ઇમ્પ્લાન્ટની તમામ જરૂરિયાતોને વિશ્વસનીય રીતે પૂરી કરે છે.',
      overviewP2:
        'અમે શસ્ત્રક્રિયાની સુરક્ષા, ચેપ નિયંત્રણ અને દર્દીની સુવિધા પ્રત્યે સતત સતર્ક છીએ અને આધુનિક તકનીકમાં સતત અપગ્રેડ કરીએ છીએ.',
      generalKicker: 'હોસ્પિટલ સુવિધાઓ',
      generalHeading: 'સામાન્ય સુવિધાઓ',
      generalItems: [
        { title: 'લેમિનાર ફ્લો મોડ્યુલર ઓટી', detail: 'HEPA-ફિલ્ટરયુક્ત ચેપમુક્ત ઓપરેશન થિયેટર.' },
        { title: 'ઝાઈસ સર્જિકલ માઇક્રોસ્કોપ', detail: 'માઇક્રો-ઇયર સર્જરી માટે ઉચ્ચ-સ્પષ્ટતા ઓપ્ટિક્સ.' },
        { title: 'કાર્લ સ્ટોર્ઝ સ્પાઇસ કેમેરા', detail: 'સાઇનસ અને સ્કલ બેઝ માટે HD એન્ડોસ્કોપી.' },
        { title: 'વર્ટિગો ડાયગ્નોસ્ટિક લેબ', detail: 'સંતુલન અને ચક્કર સંબંધિત સચોટ તપાસ.' },
        { title: 'ઇન-હાઉસ ઓડિયોલોજિસ્ટ', detail: 'શ્રવણ પરીક્ષણ અને કોક્લિયર મેપિંગ.' },
        { title: 'સ્પીચ રૂમ અને થેરાપી', detail: 'ઇમ્પ્લાન્ટ બાદ શ્રવણ અને વાણી પુનર્વસન.' },
        { title: 'મેડિકલેમ સહાય', detail: 'વીમા દસ્તાવેજીકરણ અને ક્લેમ માર્ગદર્શન.' },
        { title: 'કેશલેસ વ્યવહાર', detail: 'મુખ્ય TPA નેટવર્ક સાથે સરળ બિલિંગ.' },
      ],
      specialKicker: 'વિશેષ સારવાર',
      specialHeading: 'પ્રક્રિયાઓ અને સંભાળ માર્ગદર્શિકા',
      filterAll: 'તમામ સારવાર',
      filterEar: 'કાન અને સંતુલન',
      filterNose: 'નાક અને સાઇનસ',
      filterThroat: 'ગળું અને અવાજ',
      postCareLabel: 'ઓપરેશન પછીની સંભાળ',
      items: {
        'cochlear-implant': {
          categoryLabel: 'કાન અને સંતુલન',
          title: 'કોક્લિયર ઇમ્પ્લાન્ટ સર્જરી',
          description:
            'જન્મજાત સાંભળવાની ખામી ધરાવતા બાળકો અને ગંભીર બહેરાશથી પીડાતા પુખ્ત વયના લોકોને સાંભળવાની ક્ષમતા પાછી આપે છે. આંતરિક ઉપકરણ સીધું શ્રવણ ચેતાને ઉત્તેજિત કરે છે.',
          afterCare:
            'શરૂઆતના સાજા થવાના સમયમાં સર્જરીની જગ્યાને સૂકી રાખો અને માથા પર ઈજાથી બચો. નિયમિત ડિવાઇસ મેપિંગ અને સ્પીચ થેરાપીથી શ્રેષ્ઠ પરિણામ મળે છે.',
          referenceLabel: 'મેયો ક્લિનિક સંદર્ભ',
        },
        'vertigo-clinic': {
          categoryLabel: 'કાન અને સંતુલન',
          title: 'વર્ટિગો ક્લિનિક',
          description:
            'BPPV, વેસ્ટિબ્યુલર ન્યુરાઇટિસ અથવા મેનિયર રોગના કારણે ચક્કર, અસંતુલન અને ઉબકાનું સચોટ નિદાન કરી રિપોઝિશનિંગ, દવા અને બેલેન્સ થેરાપીથી સારવાર.',
          afterCare:
            'શરૂઆતના દિવસોમાં માથું અચાનક ફેરવવું, ભારે કસરત અને વજન ઉપાડવાનું ટાળો. ફોલો-અપ મુલાકાતથી સંતુલનની પ્રગતિ તપાસવામાં આવે છે.',
          referenceLabel: 'NHS ઇન્ફોર્મ સંદર્ભ',
        },
        'tympanomastoid-surgery': {
          categoryLabel: 'કાન અને સંતુલન',
          title: 'કાન વહેવું અને ટિમ્પેનોમેસ્ટોઇડ સર્જરી',
          description:
            'લાંબા સમયથી થતા કાનના ચેપ અથવા કોલેસ્ટીટોમાને સાફ કરી કાનનો પડદો અને અસ્થિઓનું પુનર્નિર્માણ કરવામાં આવે છે.',
          afterCare:
            'ઓપરેટ કરેલા કાનમાં પાણી ન જવા દો, જોરથી નાક ન છિંકો અને આપેલા ટીપાં તથા દવાઓ નિયમિત લો.',
          referenceLabel: 'તબીબી સારાંશ',
        },
        'skull-base-surgeries': {
          categoryLabel: 'નાક અને સાઇનસ',
          title: 'સ્કલ બેઝ સર્જરી',
          description:
            'ખોપડીના આધાર સાથે જોડાયેલી ગાંઠ, CSF લીક અને ચેતા દબાણ જેવી જટિલ સમસ્યાઓની નાકના એન્ડોસ્કોપિક માર્ગથી સુરક્ષિત સારવાર.',
          afterCare:
            'ભારે વજન ઉપાડવાનું અને વધુ તાણ ટાળો તથા નિયમિત એન્ડોસ્કોપિક ફોલો-અપ તપાસ કરાવો.',
          referenceLabel: 'ENT હેલ્થ સંદર્ભ',
        },
        'snoring-sleep-apnoea': {
          categoryLabel: 'નાક અને સાઇનસ',
          title: 'નસકોરા અને સ્લીપ એપનિયા ક્લિનિક',
          description:
            'ઊંઘમાં જોરથી નસકોરા અને શ્વાસ અટકવાના કારણોની ઓળખ કરી જીવનશૈલી ફેરફાર, ઓરલ અપ્લાયન્સ, CPAP માર્ગદર્શન અથવા એરવે સર્જરીથી સારવાર.',
          afterCare:
            'સારવાર બાદ નરમ અને હળવો ખોરાક લો, સૂતી વખતે માથું થોડું ઊંચું રાખો અને પૂરતું પાણી પીઓ.',
          referenceLabel: 'મેયો ક્લિનિક સંદર્ભ',
        },
        'tonsillectomy-adenoid': {
          categoryLabel: 'ગળું અને અવાજ',
          title: 'ટોન્સિલ અને એડિનોઇડ સર્જરી',
          description:
            'વારંવાર ગળાનો ચેપ, વધેલા ટોન્સિલ, નાક બંધ થવું અને બાળકોમાં ઊંઘ દરમિયાન શ્વાસની તકલીફની અસરકારક સારવાર.',
          afterCare:
            'ઠંડો અને નરમ ખોરાક લો, પૂરતું પ્રવાહી પીઓ, બે અઠવાડિયા ભારે કામ ટાળો અને તાવ કે રક્તસ્રાવ થાય તો તરત સંપર્ક કરો.',
          referenceLabel: 'NCBI સંદર્ભ',
        },
        'microear-surgery': {
          categoryLabel: 'કાન અને સંતુલન',
          title: 'માઇક્રો-ઇયર સર્જરી',
          description:
            'ઝાઈસ સર્જિકલ માઇક્રોસ્કોપની મદદથી મધ્ય અને આંતરિક કાનની સૂક્ષ્મ મરામત કરી સાંભળવાની શક્તિ સુધારવી.',
          afterCare:
            'કાન સંપૂર્ણ સૂકો રાખો, કાનમાં કોઈ વસ્તુ ન નાખો અને નિર્ધારિત ટીપાં તથા તપાસનું પાલન કરો.',
          referenceLabel: 'NCBI PMC સંદર્ભ',
        },
        'allergy-clinic': {
          categoryLabel: 'નાક અને સાઇનસ',
          title: 'એલર્જી ક્લિનિક',
          description:
            'એલર્જિક રાઇનાઇટિસ, સતત છીંકો, નાક બંધ અને સાઇનસ એલર્જીની ટ્રિગર ઓળખ, દવાઓ અને ઇમ્યુનોથેરાપી દ્વારા સારવાર.',
          afterCare:
            'વ્યક્તિગત એલર્જી બચાવ સૂચનાઓ, સેલાઇન નેઝલ કેર અને નિયમિત સમીક્ષાનું પાલન કરો.',
          referenceLabel: 'મેયો ક્લિનિક સંદર્ભ',
        },
        'otosclerosis-stapes': {
          categoryLabel: 'કાન અને સંતુલન',
          title: 'ઓટોસ્ક્લેરોસિસ અને સ્ટેપીઝ સર્જરી',
          description:
            'મધ્ય કાનનું હાડકું જકડાઈ જવાથી થતી બહેરાશને માઇક્રો-પ્રોસ્થેસિસ દ્વારા સુધારી સ્પષ્ટ સાંભળવાની ક્ષમતા પાછી લાવવી.',
          afterCare:
            'શરૂઆતમાં હવાઈ મુસાફરી, ભારે વજન અને અચાનક દબાણના ફેરફાર ટાળો તથા ઓડિયોમેટ્રી તપાસ કરાવો.',
          referenceLabel: 'NCBI PMC સંદર્ભ',
        },
        'laryngology-mls': {
          categoryLabel: 'ગળું અને અવાજ',
          title: 'લેરિંજોલોજી અને માઇક્રોલેરિંજિયલ સર્જરી',
          description:
            'વોકલ કોર્ડ નોડ્યુલ્સ, પોલિપ, સિસ્ટ અને સતત અવાજ બેસી જવાની સમસ્યાની સૂક્ષ્મ સાધનોથી સુરક્ષિત સારવાર.',
          afterCare:
            'શરૂઆતમાં સંપૂર્ણ વોઇસ રેસ્ટ રાખો, પૂરતું પાણી પીઓ અને વોઇસ થેરાપીનું પાલન કરો.',
          referenceLabel: 'NCBI PMC સંદર્ભ',
        },
      },
    },
    mentions: {
      kicker: 'સન્માન અને સંગ્રહ',
      heading: 'સિદ્ધિઓ અને ઉલ્લેખો',
      subtitle:
        'રાષ્ટ્રીય સંમેલનો, આંતરરાષ્ટ્રીય ફેલોશિપ, આધુનિક સાધનો અને ગુજરાત તથા ભારતમાં સામાજિક સન્માન.',
      filterAll: 'તમામ સિદ્ધિઓ',
      filterAwards: 'પુરસ્કાર અને સંમેલન',
      filterFellowships: 'ફેલોશિપ અને તાલીમ',
      filterCommunity: 'સમુદાય અને મહાનુભાવો',
      viewLabel: 'જુઓ',
      locationLabel: 'સ્થળ',
      previous: 'પાછલું',
      next: 'આગળ',
      closeModal: 'બંધ કરો',
      items: {
        m1: { categoryLabel: 'સમુદાય અને મહાનુભાવો', title: 'સાંસદ શ્રી ઈશ્વર પરમાર સાથે મુલાકાત', description: 'સામુદાયિક આરોગ્ય જાગૃતિ કાર્યક્રમ દરમિયાન બારડોલીના સાંસદ શ્રી ઈશ્વર પરમાર સાથે.', location: 'બારડોલી, ગુજરાત' },
        m2: { categoryLabel: 'પુરસ્કાર અને સંમેલન', title: 'શ્રેષ્ઠ ટેમ્પોરલ બોન ડિસેક્ટર', description: 'ભુવનેશ્વર કોક્લિયર ઇમ્પ્લાન્ટ સંમેલનમાં શ્રેષ્ઠ ટેમ્પોરલ બોન ડિસેક્ટર એવોર્ડ પ્રાપ્ત.', location: 'ભુવનેશ્વર', highlight: 'રાષ્ટ્રીય એવોર્ડ' },
        m3: { categoryLabel: 'ફેલોશિપ અને તાલીમ', title: 'કોક્લિયર ઇમ્પ્લાન્ટ તાલીમ', description: 'પુષ્કર ખાતે આયોજિત પ્રાયોગિક કોક્લિયર ઇમ્પ્લાન્ટેશન વર્કશોપ અને સર્જિકલ તાલીમ.', location: 'પુષ્કર' },
        m4: { categoryLabel: 'સમુદાય અને મહાનુભાવો', title: 'સુદીપ હોસ્પિટલની તબીબી ટીમ', description: 'અમારા તમામ કેન્દ્રોમાં દર્દીઓની સેવામાં સમર્પિત નર્સિંગ, ઓડિયોમેટ્રી અને સહાયક સ્ટાફ.', location: 'દક્ષિણ ગુજરાત' },
        m5: { categoryLabel: 'સમુદાય અને મહાનુભાવો', title: 'પદ્મશ્રી શ્રીમતી રમીલાબેન ગામિત', description: 'તાપી જિલ્લાના પદ્મશ્રી સન્માનિત શ્રીમતી રમીલાબેન ગામિત સાથે ગૌરવપૂર્ણ મુલાકાત.', location: 'તાપી, ગુજરાત' },
        m6: { categoryLabel: 'ફેલોશિપ અને તાલીમ', title: 'નેવિગેશન અને રોબોટિક્સ તાલીમ', description: 'બેંગ્લોરમાં આધુનિક સર્જિકલ નેવિગેશન અને રોબોટિક્સ વર્કશોપમાં સહભાગિતા.', location: 'બેંગ્લોર' },
        m7: { categoryLabel: 'સમુદાય અને મહાનુભાવો', title: 'ધારાસભ્ય બુહારી શ્રી મોહનભાઈ ડોડિયા', description: 'પ્રાદેશિક ઈએનટી આરોગ્ય સેવાઓ અંગે બુહારી ધારાસભ્ય શ્રી મોહનભાઈ ડોડિયા સાથે ચર્ચા.', location: 'બુહારી, ગુજરાત' },
        m8: { categoryLabel: 'ફેલોશિપ અને તાલીમ', title: 'આંતરરાષ્ટ્રીય સ્કલ બેઝ ફેલોશિપ', description: 'યમનથી આવેલા ડૉ. અબ્દુલ—2019 માં શરૂ થયેલ સ્કલ બેઝ ફેલોશિપના અમારા બીજા આંતરરાષ્ટ્રીય ફેલો.', location: 'ફેલોશિપ પ્રોગ્રામ · સ્થા. 2019', highlight: 'આંતરરાષ્ટ્રીય ફેલો' },
        m9: { categoryLabel: 'ફેલોશિપ અને તાલીમ', title: 'દક્ષિણ આફ્રિકાના ન્યુરોસર્જનની મુલાકાત', description: 'દક્ષિણ આફ્રિકાના ન્યુરોસર્જન ડૉ. શેઠે અમારી મોડ્યુલર સર્જિકલ સુવિધાઓ અને ઈએનટી યુનિટની મુલાકાત લીધી.', location: 'આંતરરાષ્ટ્રીય મુલાકાત' },
        m10: { categoryLabel: 'સમુદાય અને મહાનુભાવો', title: 'માંડવીના શ્રી પારેખ સાથે મુલાકાત', description: 'માંડવીમાં સામુદાયિક આરોગ્ય પહેલ દરમિયાન ભાજપ નેતા શ્રી પારેખ સાથે.', location: 'માંડવી, ગુજરાત' },
        m11: { categoryLabel: 'સમુદાય અને મહાનુભાવો', title: 'સ્વામિનારાયણ મંદિર સાંકરીના સ્વામીજી', description: 'સ્વામિનારાયણ મંદિર સાંકરીના પૂજ્ય સ્વામીજીના આશીર્વાદ અને સંવાદ.', location: 'સાંકરી, ગુજરાત' },
        m12: { categoryLabel: 'પુરસ્કાર અને સંમેલન', title: 'હૈદરાબાદ ઈએનટી સંમેલન', description: 'હૈદરાબાદ સંમેલનમાં પ્રખ્યાત ઈએનટી સર્જન ડૉ. ટી. એન. જાનકીરામ સર સાથે શૈક્ષણિક સંવાદ.', location: 'હૈદરાબાદ' },
        m13: { categoryLabel: 'પુરસ્કાર અને સંમેલન', title: 'લાયન્સ ક્લબ નામાંકન', description: 'પ્રાદેશિક ઈએનટી સેવાઓ બદલ લાયન્સ ક્લબ દ્વારા શ્રેષ્ઠ ઉત્કૃષ્ટ તબીબ તરીકે નામાંકિત.', location: 'ગુજરાત', highlight: 'નામાંકન' },
        m14: { categoryLabel: 'પુરસ્કાર અને સંમેલન', title: 'ભુવનેશ્વર કોક્લિયર સંમેલન', description: 'ભુવનેશ્વરમાં રાષ્ટ્રીય કોક્લિયર ઇમ્પ્લાન્ટ સંમેલનમાં સહભાગિતા અને કેસ ચર્ચા.', location: 'ભુવનેશ્વર' },
        m15: { categoryLabel: 'ફેલોશિપ અને તાલીમ', title: 'રોબોટિક અને નેવિગેશન માર્ગદર્શન', description: 'મુંબઈમાં ડૉ. વિકાસ અગ્રવાલ સરના માર્ગદર્શન હેઠળ વિશેષ રોબોટિક અને નેવિગેશન સર્જરી તાલીમ.', location: 'મુંબઈ' },
        m16: { categoryLabel: 'પુરસ્કાર અને સંમેલન', title: 'મેડટ્રોનિક M5 ડિબ્રાઈડર સ્થાપના', description: 'ચોકસાઈપૂર્વક સાઇનસ સર્જરી માટે દક્ષિણ ગુજરાતમાં સૌપ્રથમ મેડટ્રોનિક M5 માઇક્રોડિબ્રાઈડર સિસ્ટમ સ્થાપિત.', location: 'દક્ષિણ ગુજરાતમાં પ્રથમ', highlight: 'તકનીકી સિદ્ધિ' },
        m17: { categoryLabel: 'ફેલોશિપ અને તાલીમ', title: 'કોક્લિયર ઇમ્પ્લાન્ટ માર્ગદર્શન', description: 'ડૉ. નીરજ સૂરી મેડમ સાથે અદ્યતન કોક્લિયર ઇમ્પ્લાન્ટ તાલીમ.', location: 'તબીબી તાલીમ' },
      },
    },
    footer: {
      tagline:
        '1988 થી દક્ષિણ ગુજરાતમાં કાન, નાક, ગળું, વર્ટિગો, સ્કલ બેઝ અને કોક્લિયર ઇમ્પ્લાન્ટની સમર્પિત સંભાળ.',
      hospitalHeading: 'હોસ્પિટલ',
      centersHeading: 'હોસ્પિટલ કેન્દ્રો',
      sundayClosed: 'રવિવાર · બંધ (ઇમરજન્સી ઓન કૉલ)',
      copyrightSuffix: 'સર્વાધિકાર સુરક્ષિત.',
      regionLine: 'સુરત · નવસારી · બારડોલી, ગુજરાત',
      languageLabel: 'ભાષા',
    },
  },
};
