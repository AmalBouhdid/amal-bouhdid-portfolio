export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Theater' | 'Cinema' | 'Workshop' | 'Organization';
  year: string;
  location?: string;
  description?: string;
  role?: string;
  // New optional fields for detail page
  gallery?: string[];    // array of image paths (e.g., ['/image1.jpg', '/image2.jpg'])
  videoUrl?: string;     // YouTube embed URL (e.g., 'https://www.youtube.com/embed/...')
}

export const PROJECTS: Project[] = [
  {
    id: 'spring-festival',
    title: 'Spring Festival Tangier',
    subtitle: 'Artistic Relations',
    category: 'Organization',
    year: '2026 ',
    location: 'Tangier',
    description: 'Managed artistic relations, guest coordination, and on-site festival experience management within a multidisciplinary cultural festival.'
  },
  {
    id: 'enigma',
    title: 'Enigma Electronic Music Festival',
    subtitle: 'Organization Team',
    category: 'Organization',
    year: '2026',
    location: 'Tangier',
    description: 'Involved in festival planning and operational coordination, including logistics, ticketing, access control, and audience flow management for a large-scale electronic music event.'
  },
  {
    id: 'chri-dmaghek',
    title: 'Chri Dmaghek',
    subtitle: 'Lead Role',
    category: 'Theater',
    year: '2022',
    location: 'Tangier',
    description: "Performance in a contemporary theatre production exploring social critique and human behavior through a strong investigative character."
  },
  {
    id: 'humans',
    title: 'Humans',
    subtitle: 'Ensemble Performance',
    category: 'Theater',
    year: '2019',
    location: 'Tangier . Rabat . Ourika',
    description: 'Ensemble theatre performance focused on emotional expression, physical acting, and human connection across multiple touring venues.'
  },
  {
    id: 'je-te-vengerai',
    title: 'Je Te Vengerai',
    subtitle: 'Cinematic Drama',
    category: 'Cinema',
    year: '2021',
    location: 'Tangier',
    description: 'Dramatic film performance exploring emotional intensity, character immersion, and screen acting techniques.'
  },
  {
    id: 'haraka',
    title: 'Haraka',
    subtitle: 'Contemporary Movement',
    category: 'Workshop',
    year: '2021',
    location: 'Tangier',
    description: 'An interactive physical workshop bridging electronic art, dance, and expression.'
  },
  {
    id: 'al-hallage',
    title: 'Al Hallage',
    subtitle: 'Classical Drama',
    category: 'Theater',
    year: '2019',
    location: 'Tangier',
    description: 'Deep engagement in traditional costume and classical Arab dramatic playwriting.'
  },
  {
    id: 'bidon',
    title: 'Bidon',
    subtitle: 'Youth Spectacle',
    category: 'Theater',
    year: '2018',
    location: 'Tangier',
    description: 'Collaborative youth theatre project focused on everyday social realities and collective creative expression.'
  },
  {
    id: 'chateau-magique',
    title: 'Château Magique',
    subtitle: 'Experimental Theater',
    category: 'Theater',
    year: '2018',
    location: 'Tangier',
    description: 'Experimental stage production combining strong visual storytelling, immersive set design, and expressive performance.'
  }
];

// ... keep all existing interfaces and PROJECTS, EXPERIENCES, etc.

// --- NEW: Theatre Timeline ---
export interface TheatreWork {
  id: string;
  year: number;
  title: string;
  group: string;
  venue: string;
  description: string;
  projectId?: string; // link to project if exists
}

export const THEATRE_WORKS: TheatreWork[] = [
  {
    id: 'chri-dmaghek',
    year: 2022,
    title: 'Chri Dmaghek',
    group: 'Arts Club',
    venue: 'Tangier American Legation — Trikna Fen Festival (2nd Edition)',
    description: 'Lead role in a socially engaged theatrical piece exploring the contradictions of contemporary society. I played the role of an investigator, a character questioning violence, selfishness, and human relationships within modern social structures. A short but intense performance designed as a confrontation between individual perception and collective reality. Also involved in artistic coordination, workshops, and cultural event organization.',
    projectId: 'chri-dmaghek'
  },
  {
    id: 'humans',
    year: 2019,
    title: 'Humans',
    group: 'Groupe DTPM',
    venue: 'Caza Azul · Mohamed V Middle School· Moulay Slimane High School · Hiba-Lab Rabat · La Clé des Huiles Ourika',
    description: 'A deeply emotional theatrical experience exploring human vulnerability and connection. My role carried strong emotional intensity, focusing on empathy, inner struggle, and the fragility of human relationships. Performed across multiple Moroccan cities as part of a touring production, reaching diverse audiences in both educational and cultural spaces.',
    projectId: 'humans'
  },
  {
    id: 'al-hallage',
    year: 2019,
    title: 'Al Hallage',
    group: 'Groupe DTPM',
    venue: 'Al Hadad Theatre — Tangier',
    description: 'Theatrical adaptation inspired by the mystic Al-Hallaj. A demanding role rooted in classical and spiritual theatre, requiring emotional depth and precise dramatic interpretation.',
    projectId: 'al-hallage'
  },
  {
    id: 'bidon',
    year: 2019,
    title: 'Bidon',
    group: 'Groupe DTPM',
    venue: 'Hasnouna Youth Center — Tangier',
    description: 'A socially grounded performance reflecting everyday Moroccan realities. An intimate piece performed in a community space, focusing on proximity with the audience and social storytelling. ',
    projectId: 'bidon'
  },
  {
    id: 'chateau-magique',
    year: 2018,
    title: 'Château Magique',
    group: 'Spectacle Pour Tous',
    venue: 'Cinémathèque de Tanger — Aji Tfarej Festival (2nd Edition)',
    description: 'A visually rich and ambitious theatrical production staged in an iconic cultural venue. Featured immersive set design, strong visual direction, and a full-house audience experience.',
    projectId: 'chateau-magique'
  }
];

// --- NEW: Cinema Works ---
export interface CinemaWork {
  id: string;
  title: string;
  type: 'Short Film' | 'Film' | 'Long-métrage';
  year: string;
  director: string;
  projectId?: string;
}

export const CINEMA_WORKS: CinemaWork[] = [
  {
    id: 'the-meaning',
    title: 'The Meaning',
    type: 'Short Film',
    year: 'August 2022',
    director: 'Yassine Abouhamid'
  },
  {
    id: 'je-te-vengerai',
    title: 'Je Te Vengerai',
    type: 'Film',
    year: 'December 2021',
    director: 'Jad Harjane',
    projectId: 'je-te-vengerai'
  }
];

// --- NEW: Festivals ---
export interface Festival {
  id: string;
  name: string;
  edition: string;
  venues: string;
  description?: string;
}

export const FESTIVALS: Festival[] = [
  {
    id: 'spring-festival',
    name: 'Spring Festival Tangier',
    edition: '3rd Edition 2026 · Tangier',
    venues: 'Participated to the coordination and organization of one of Tangier’s largest cultural festivals, bringing together music, visual arts, creative workshops, and international artistic collaborations. Worked on artist relations, festival logistics, and audience experience alongside local and international talents in a multidisciplinary cultural environment.',
    description: 'Gestion des relations artistiques, coordination des artistes et organisation générale.'
  },
  {
    id: 'enigma',
    name: 'Enigma Electronic Music Festival',
    edition: '1st, 3rd & 4th Editions · Tangier',
    venues: 'Contributed to the planning and organization of one of Northern Morocco’s largest electronic music festivals, bringing together hundreds of electronic music enthusiasts and renowned DJs across multiple days and outdoor stages. Involved in event coordination, box office operations, ticketing management, access control, and audience data organization within a large-scale live entertainment environment.',
    description: 'Planification générale, logistique et organisation du circuit de musique électroniqlocal spring fistivalue.'
  },
  {
    id: 'trikna-fen',
    name: 'Festival Trikna Fen',
    edition: '1st, 2nd & 3rd Editions · Tangier',
    venues: 'Contributed as part of the artistic and organizational team, supporting both the creative direction and operational execution of the festival. Involved in social media communication, logistical coordination, and collaboration with partners and sponsors, ensuring the smooth delivery of festival activities across multiple editions.'
  },
  {
    id: 'aji-tfarej',
    name: 'Festival Aji Tfarej',
    edition: '2nd & 3rd Editions · Tangier · Rabat · Ourika',
    venues: 'Participated in touring artistic and theatrical performances presented across multiple cultural and educational venues in Morocco. Contributed to live stage presentations within a traveling festival format, engaging with diverse audiences across different cities.'
  },
  {
    id: 'danse-contemporaine',
    name: 'Festival International de Danse Contemporaine',
    edition: '3rd & 4th Editions · Tangier',
    venues: 'Participated in an intensive contemporary dance workshop combining movement, body expression, and stage performance. And also performed in the festival’s final showcase, integrating contemporary dance with visual mapping elements, creating an immersive performance experience blending movement and digital art.'
  }
];

// --- NEW: Workshops ---
export interface Workshop {
  id: string;
  title: string;
  description: string;
}

export const WORKSHOPS: Workshop[] = [
  {
    id: 'jedouani',
    title: 'Theatre Workshop — Rachid Jedouani',
    description: 'Intensive theatre training preparing for the 2nd edition of Festival Aji Tfarej, focused on stage presence, voice control, and character interpretation.'
  },
  {
    id: 'boutakhriz',
    title: 'Contemporary Dance Workshop — Mohammed Boutakhriz',
    description: 'Contemporary dance training focused on movement, rhythm, and physical expression. Developed in collaboration with visual mapping integration, combining dance performance with immersive stage visuals.'
  },
  {
    id: 'lambarki',
    title: 'Body Expression Workshop — Abdelati Lambarki',
    description: 'Exploratory workshop on body language and expressive movement as a dramatic tool. Focused on transforming physical motion into emotional and narrative performance.'
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing & Communication Training',
    description: 'Training in digital communication and marketing applied to cultural projects and artistic promotion. Focused on content strategy, audience engagement, and event visibility.'
  }
];

// Also extend the existing SKILLS and LANGUAGES if needed (already present)


export interface Experience {
  role: string;
  company: string;
  period: string;
  description?: string;
}

export const EXPERIENCES: Experience[] = [
  {
    role: 'Event Production & Operations Intern',
    company: 'Điaz Productions',
    period: '2025 – Present',
    description: 'Supporting the production and operational management of cultural and interactive events, coordinating logistics, artist relations and on-site event execution.'
  },
  {
    role: 'Comédienne & Project Management / Festival Organizer',
    company: 'Triknafen Association',
    period: '2021 – Present',
    description: 'Managing cultural projects and festival operations while performing as an actress in theatrical productions and community-based artistic initiatives.'
  },
  {
    role: 'Actress & Assistant to the Artistic Director',
    company: 'DTPM Association',
    period: '2018 – 2021',
    description: 'Assisted the Artistic Director in creative planning, rehearsal coordination and touring productions while performing in multiple theatre projects.'
  }
];

export const EDUCATION = [
  {
    degree: "Master's Degree in Data Science for Economics and Finance",
    school: "Université Abdelmalek Essaâdi",
    year: "Current/Recent"
  }
];

export const SKILLS = [
  'Theater & Dramatic Arts',
  'Stage Performance',
  'Improvisation & Clowning',
  'Cinema & Dubbing',
  'Event Coordination',
  'Festival Operations',
  'Cultural Project Management',
  'Artist Relations',
  'Time Management & Organization',
  'Social Media & Digital Communication',
  'Creative Production',
  'Multilingual Communication'
];

export const LANGUAGES = [
  { name: 'Arabic', level: 'Native' },
  { name: 'French', level: 'Fluent' },
  { name: 'English', level: 'Fluent' },
  { name: 'Spanish', level: 'Basic' }

];

// Image mapping for project cards (keep here for reuse)
export const PROJECT_IMAGES: Record<string, string> = {
  'spring-festival': '/spp.webp',
  'enigma': '/en1.jpeg',
  'chri-dmaghek': '/TMK_9658.JPG',
  'humans': '/2023_02_02_19_24_IMG_3575.JPG',
  'je-te-vengerai': '/JD.JPG',
  'haraka': '/hrk.JPG',
  'al-hallage': '/2023_02_02_19_35_IMG_3585.JPG',
  'bidon': '/bdn.JPG',
  'chateau-magique': '/2023_02_02_19_16_IMG_3561.JPG'
};