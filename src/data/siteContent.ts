import archAcademicPerspective from '../assets/images/arch_academic_perspective_1798420402461.jpg';
import archEnglishStudy from '../assets/images/arch_english_study_1798420401874.jpg';
import archExamPrecision from '../assets/images/arch_exam_precision_1798420401898.jpg';
import archProfessionalStudio from '../assets/images/arch_professional_studio_1798420403822.jpg';
import type {RoutePath} from '../lib/router';

export const SITE_MEDIA = {
  aboutPerspective: archAcademicPerspective,
  programEnglish: archEnglishStudy,
  programExam: archExamPrecision,
  programProfessional: archProfessionalStudio,
} as const;

export const SITE_CONTACT = {
  email: 'apertureins26@gmail.com',
  formspreeAction: 'https://formspree.io/f/meakovoa',
  instagramUrl: 'https://www.instagram.com/aperture_26/',
} as const;

export interface ProgramItem {
  number: string;
  slug: RoutePath;
  name: string;
  tagline: string;
  homeDescription: string;
  homeLinkLabel: string;
  programDescription: string;
  areas: string;
  programLinkLabel: string;
  intendedLearners: string;
  contentAreasDetail: string;
  deliveryInfo: string;
  objectives: string[];
  inquiryLabel: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
}

export const PROGRAMS: ProgramItem[] = [
  {
    number: '01',
    slug: '/programs/english.html',
    name: 'APERTURE English',
    tagline: 'Find your voice. Strengthen your English.',
    homeDescription:
      'Develop practical English skills for everyday communication, academic success, and confident self-expression.',
    homeLinkLabel: 'Explore English',
    programDescription:
      'Develop practical English skills for everyday communication, academic purposes, and personal growth.',
    areas:
      'General English, conversation, grammar, vocabulary, speaking, writing, and academic English.',
    programLinkLabel: 'Explore APERTURE English',
    intendedLearners:
      'Learners seeking stronger spoken fluency, grammatical accuracy, academic readiness, and confidence in everyday or study environments.',
    contentAreasDetail:
      'General English, conversation, grammar, vocabulary, speaking, writing, and academic English.',
    deliveryInfo:
      'Available through instructor-led live online classes and structured self-paced courses.',
    objectives: [
      'Communicate clearly and naturally across everyday and academic contexts.',
      'Expand active vocabulary and grammatical precision.',
      'Develop structured speaking and coherent writing skills.',
    ],
    inquiryLabel: 'Inquire about APERTURE English',
    image: SITE_MEDIA.programEnglish,
    imageAlt: 'Structured stack of deep navy, white, and slate hardcover books beside a matte black fountain pen under sharp angled light',
    imageCaption: 'Structured language study and confident expression.',
  },
  {
    number: '02',
    slug: '/programs/examination-preparation.html',
    name: 'Examination Preparation',
    tagline: 'Prepare with purpose. Perform with confidence.',
    homeDescription:
      'Prepare strategically for IELTS, TOEFL, TOEIC, and other English proficiency assessments through targeted practice and guidance.',
    homeLinkLabel: 'Explore exam preparation',
    programDescription:
      'Develop language proficiency and examination strategies for IELTS, TOEFL, TOEIC, and other English proficiency assessments.',
    areas: 'Reading, listening, speaking, writing, academic skills, and test strategies.',
    programLinkLabel: 'Explore Examination Preparation',
    intendedLearners:
      'Candidates preparing for international university admission, workplace advancement, professional registration, or migration language benchmarks.',
    contentAreasDetail:
      'Reading, listening, speaking, writing, academic skills, and test strategies for IELTS, TOEFL, TOEIC, and related assessments.',
    deliveryInfo:
      'Available through live online preparation classes and self-paced study modules.',
    objectives: [
      'Master task formats and timing across all four test skills.',
      'Apply targeted strategies for reading, listening, speaking, and writing.',
      'Build test-day confidence through guided practice and feedback.',
    ],
    inquiryLabel: 'Inquire about Examination Preparation',
    image: SITE_MEDIA.programExam,
    imageAlt: 'Modern glass-walled university reading hall with angled deep navy steel mullions and crisp white stone desks',
    imageCaption: 'Precision preparation across all four assessment skills.',
  },
  {
    number: '03',
    slug: '/programs/professional.html',
    name: 'APERTURE Professional',
    tagline: 'Communicate better. Move forward professionally.',
    homeDescription:
      'Communicate with clarity and confidence in the workplace and across professional settings.',
    homeLinkLabel: 'Explore professional learning',
    programDescription:
      'Build the communication skills needed to navigate modern workplaces and professional environments.',
    areas:
      'Business English, workplace communication, presentations, meetings, interviews, and professional writing.',
    programLinkLabel: 'Explore APERTURE Professional',
    intendedLearners:
      'Working professionals, team leads, and job seekers aiming to communicate effectively in international or English-speaking workplaces.',
    contentAreasDetail:
      'Business English, workplace communication, presentations, meetings, interviews, and professional writing.',
    deliveryInfo:
      'Available through live online coaching sessions and flexible self-paced modules.',
    objectives: [
      'Deliver clear presentations and contribute confidently in meetings.',
      'Write polished, effective workplace emails and professional documents.',
      'Navigate interviews and cross-cultural professional interactions.',
    ],
    inquiryLabel: 'Inquire about APERTURE Professional',
    image: SITE_MEDIA.programProfessional,
    imageAlt: 'Executive academic seminar room with slate-navy architectural walls, diagonal steel framing, and city skyline at dusk',
    imageCaption: 'Clarity and command across modern workplace settings.',
  },
];

export interface ExamOffering {
  code: string;
  fullName: string;
  description: string;
}

export const EXAM_OFFERINGS: ExamOffering[] = [
  {
    code: 'IELTS',
    fullName: 'International English Language Testing System',
    description:
      'Targeted preparation across reading, listening, speaking, and writing for academic study, professional registration, and migration pathways.',
  },
  {
    code: 'TOEFL',
    fullName: 'Test of English as a Foreign Language',
    description:
      'Focused academic language practice and test strategies designed to build readiness for international university admission and English-medium study.',
  },
  {
    code: 'TOEIC',
    fullName: 'Test of English for International Communication',
    description:
      'Assesses practical English communication skills used in global workplace and professional environments, helping candidates demonstrate readiness in listening, reading, speaking, and writing.',
  },
];

export const CORE_VALUES = [
  {title: 'Excellence', description: 'We pursue quality in every learning experience.'},
  {title: 'Growth', description: 'We encourage curiosity and continuous development.'},
  {title: 'Purpose', description: 'We connect learning with meaningful outcomes.'},
  {title: 'Innovation', description: 'We embrace effective and relevant approaches to education.'},
  {title: 'Empowerment', description: 'We help learners recognize and develop their potential.'},
  {title: 'Inclusivity', description: 'We welcome learners from diverse backgrounds and locations.'},
];

export const APPROACH_PRINCIPLES = [
  'Practical knowledge and real-world application.',
  'Clear objectives and meaningful outcomes.',
  'Active participation and engagement.',
  'Individual learning goals and development.',
  'Continuous improvement and lifelong learning.',
];

export const LEARNING_MODES = [
  {
    number: '01',
    title: 'Live online learning',
    homeDescription:
      'Join guided online classes, engage in discussion, receive feedback, and work toward your goals with instructor support.',
    subtitle: 'Learn together. Grow through interaction.',
    fullDescription:
      'Our instructor-led online classes provide opportunities for learners to engage directly with instructors and participate in structured learning experiences.',
    features: [
      'Scheduled live sessions.',
      'Instructor-led discussions.',
      'Guided practice and activities.',
      'Real-time interaction.',
      'Feedback and learning support.',
    ],
  },
  {
    number: '02',
    title: 'Self-paced learning',
    homeDescription:
      'Access structured learning materials and work through lessons at a pace that suits your schedule.',
    subtitle: 'Learn independently. Progress at your own pace.',
    fullDescription:
      'Our self-paced courses are designed for individuals who prefer greater flexibility in managing their learning schedules.',
    features: [
      'Structured digital learning materials.',
      'Organized lessons and modules.',
      'Independent learning activities.',
      'Flexible study schedules.',
      'Review and reinforcement.',
    ],
  },
];

export const LEARNING_JOURNEY = [
  {
    number: '01',
    title: 'Discover',
    description: 'Explore the programs and identify your learning goals.',
  },
  {
    number: '02',
    title: 'Connect',
    description: 'Send an inquiry and discuss your preferred learning arrangement.',
  },
  {
    number: '03',
    title: 'Choose',
    description: 'Review course details, requirements, schedules, and fees.',
  },
  {
    number: '04',
    title: 'Begin',
    description: 'Confirm enrollment and start your learning experience.',
  },
  {
    number: '05',
    title: 'Grow',
    description: 'Apply what you learn and continue developing your capabilities.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqGroup {
  title: string;
  items: FaqItem[];
}

export const FAQ_GROUPS: FaqGroup[] = [
  {
    title: 'Getting to know APERTURE',
    items: [
      {
        question: 'What is APERTURE Institute?',
        answer:
          'APERTURE Institute is a modern online learning academy offering programs in English language development, examination preparation, and professional communication.',
      },
      {
        question: 'Is APERTURE a physical school?',
        answer:
          'No. APERTURE is an online learning academy. All learning arrangements are designed for online delivery.',
      },
      {
        question: 'Who can study at APERTURE?',
        answer:
          'Our programs are designed for both local and international learners. Individual course requirements may vary.',
      },
    ],
  },
  {
    title: 'Programs',
    items: [
      {
        question: 'What courses are available?',
        answer:
          'Our three active programs are APERTURE English, Examination Preparation, and APERTURE Professional. Educator Development is a potential future pathway and is not currently available as an active program.',
      },
      {
        question: 'Do you offer IELTS, TOEFL, and TOEIC preparation?',
        answer:
          'Yes. IELTS, TOEFL, and TOEIC (Test of English for International Communication) are all included in our Examination Preparation program.',
      },
      {
        question: 'Do you offer courses for teachers?',
        answer:
          'Educator Development is being considered as a future pathway. It is not currently offered as an active program. Please contact us for updates.',
      },
    ],
  },
  {
    title: 'Learning arrangements',
    items: [
      {
        question: 'Are classes conducted online?',
        answer: 'Yes. Our learning arrangements are online.',
      },
      {
        question: 'Can I choose between live classes and self-paced courses?',
        answer:
          'Both options are part of our learning model. Availability depends on the course.',
      },
      {
        question: 'Can I study from another country?',
        answer:
          'Yes. Our online learning model is intended to serve learners locally and internationally.',
      },
    ],
  },
  {
    title: 'Enrollment',
    items: [
      {
        question: 'How do I enroll?',
        answer:
          'Submit an inquiry through our Contact page. We will provide information about the relevant program and enrollment process.',
      },
      {
        question: 'How much do courses cost?',
        answer:
          'Fees depend on the specific program and learning arrangement. Details will be provided during the inquiry process.',
      },
      {
        question: 'Do I need to create an account to access the website?',
        answer: 'No. Our public website does not require registration or login.',
      },
    ],
  },
];
