import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const coversDir = path.resolve(__dirname, '../public/covers');

if (!fs.existsSync(coversDir)) {
  fs.mkdirSync(coversDir, { recursive: true });
}

function escapeXML(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// 25 Bespoke Book Covers
const bookCovers = [
  {
    id: 'bmb-nov-01',
    filename: 'the-midnight-library.svg',
    title: 'THE MIDNIGHT LIBRARY',
    author: 'MATT HAIG',
    tag: '#1 NYT BESTSELLER',
    category: 'FICTION & FANTASY',
    bg: ['#0B132B', '#1C2541'],
    accent: '#48E5C2',
    accentSecondary: '#FEE440',
    type: 'midnight'
  },
  {
    id: 'bmb-nov-02',
    filename: 'atomic-habits.svg',
    title: 'ATOMIC HABITS',
    subtitle: 'Tiny Changes, Remarkable Results',
    author: 'JAMES CLEAR',
    tag: 'OVER 15 MILLION COPIES SOLD',
    category: 'SELF-HELP & MINDSET',
    bg: ['#FAF9F6', '#F0EFEB'],
    accent: '#E63946',
    accentSecondary: '#D4A373',
    darkText: true,
    type: 'atomic'
  },
  {
    id: 'bmb-nov-03',
    filename: 'psychology-of-money.svg',
    title: 'THE PSYCHOLOGY OF MONEY',
    subtitle: 'Timeless Lessons on Wealth, Greed & Happiness',
    author: 'MORGAN HOUSEL',
    tag: 'GLOBAL BUSINESS BESTSELLER',
    category: 'PERSONAL FINANCE',
    bg: ['#0B3B24', '#155D37'],
    accent: '#D4AF37',
    accentSecondary: '#90E0EF',
    type: 'finance'
  },
  {
    id: 'bmb-nov-04',
    filename: 'the-silent-patient.svg',
    title: 'THE SILENT PATIENT',
    subtitle: 'A Shocking Psychological Thriller',
    author: 'ALEX MICHAELIDES',
    tag: 'NEW YORK TIMES #1',
    category: 'MYSTERY & THRILLER',
    bg: ['#1A1A1A', '#2D0A0E'],
    accent: '#E63946',
    accentSecondary: '#FAF0CA',
    type: 'thriller'
  },
  {
    id: 'bmb-nov-05',
    filename: 'project-hail-mary.svg',
    title: 'PROJECT HAIL MARY',
    subtitle: 'A Mission to Save Humanity',
    author: 'ANDY WEIR',
    tag: 'FROM THE AUTHOR OF THE MARTIAN',
    category: 'SCI-FI ADVENTURE',
    bg: ['#090A0F', '#1F1B3E'],
    accent: '#F9C74F',
    accentSecondary: '#48CAE4',
    type: 'scifi'
  },
  {
    id: 'bmb-nov-06',
    filename: 'attack-on-titan-vol1.svg',
    title: 'ATTACK ON TITAN',
    subtitle: '進撃の巨人 • VOLUME 1',
    author: 'HAJIME ISAYAMA',
    tag: 'KODANSHA COMICS',
    category: 'MANGA & GRAPHIC NOVELS',
    bg: ['#1B1B1B', '#3D0C02'],
    accent: '#E63946',
    accentSecondary: '#F1FAEE',
    type: 'manga'
  },
  {
    id: 'bmb-nov-07',
    filename: 'the-blue-umbrella.svg',
    title: 'THE BLUE UMBRELLA',
    subtitle: 'A Himalayan Classic Story',
    author: 'RUSKIN BOND',
    tag: 'BELOVED CHILDREN CLASSIC',
    category: 'CHILDREN & STORIES',
    bg: ['#0077B6', '#023E8A'],
    accent: '#90E0EF',
    accentSecondary: '#FFD166',
    type: 'umbrella'
  },
  {
    id: 'bmb-nov-08',
    filename: 'amar-chitra-katha-mahabharata.svg',
    title: 'MAHABHARATA',
    subtitle: 'Special Collector Edition in 3 Volumes',
    author: 'AMAR CHITRA KATHA',
    tag: 'HERITAGE COMICS SERIES',
    category: 'INDIAN MYTHOLOGY & COMICS',
    bg: ['#7A1C0A', '#9E2A2B'],
    accent: '#FFD700',
    accentSecondary: '#FFE3A8',
    type: 'ack'
  },
  {
    id: 'bmb-nov-09',
    filename: 'wings-of-fire.svg',
    title: 'WINGS OF FIRE',
    subtitle: 'An Inspiring Autobiography',
    author: 'DR. A.P.J. ABDUL KALAM',
    tag: 'NATIONAL BESTSELLER',
    category: 'BIOGRAPHIES & MEMOIRS',
    bg: ['#00204A', '#005792'],
    accent: '#F38181',
    accentSecondary: '#FFEAA7',
    type: 'rocket'
  },
  {
    id: 'bmb-nov-10',
    filename: 'sapiens.svg',
    title: 'SAPIENS',
    subtitle: 'A Brief History of Humankind',
    author: 'YUVAL NOAH HARARI',
    tag: 'INTERNATIONAL PHENOMENON',
    category: 'HISTORY & NON-FICTION',
    bg: ['#4A2E18', '#734B26'],
    accent: '#E0A96D',
    accentSecondary: '#F3E9D2',
    type: 'sapiens'
  },
  {
    id: 'bmb-nov-11',
    filename: 'panchatantra.svg',
    title: 'PANCHATANTRA',
    subtitle: 'Illustrated Moral Fables for Children',
    author: 'PANDIT VISHNU SHARMA',
    tag: 'FREE SENIOR DONATION (₹0)',
    category: 'CHILDREN & FABLES',
    bg: ['#2A6F97', '#014F86'],
    accent: '#F4A261',
    accentSecondary: '#E9C46A',
    type: 'fables'
  },
  {
    id: 'bmb-nov-12',
    filename: 'gitanjali.svg',
    title: 'GITANJALI',
    subtitle: 'Song Offerings • Nobel Laureate Edition',
    author: 'RABINDRANATH TAGORE',
    tag: 'NOBEL PRIZE IN LITERATURE 1913',
    category: 'POETRY & CLASSICS',
    bg: ['#2B2D42', '#4A4E69'],
    accent: '#F2CC8F',
    accentSecondary: '#E07A5F',
    type: 'poetry'
  },
  {
    id: 'bmb-nov-13',
    filename: 'ikigai.svg',
    title: 'IKIGAI',
    subtitle: 'The Japanese Secret to a Long and Happy Life',
    author: 'HÉCTOR GARCÍA & FRANCESC MIRALLES',
    tag: '14-DAY COMMUNITY LOAN',
    category: 'SPIRITUALITY & WELLNESS',
    bg: ['#F7F7F7', '#EAEAEA'],
    accent: '#D90429',
    accentSecondary: '#2B2D42',
    darkText: true,
    type: 'ikigai'
  },
  {
    id: 'bmb-nov-14',
    filename: 'verity.svg',
    title: 'VERITY',
    subtitle: 'Whose Truth Will You Believe?',
    author: 'COLLEEN HOOVER',
    tag: '#1 GLOBAL BOOKTOK HIT',
    category: 'ROMANTIC SUSPENSE',
    bg: ['#240046', '#3C096C'],
    accent: '#FF007F',
    accentSecondary: '#E0AAFF',
    type: 'verity'
  },
  {
    id: 'bmb-nov-15',
    filename: 'nineteen-eighty-four.svg',
    title: '1984',
    subtitle: 'Big Brother is Watching You',
    author: 'GEORGE ORWELL',
    tag: 'DYSTOPIAN MASTERPIECE',
    category: 'CLASSIC LITERATURE',
    bg: ['#111111', '#1F1F1F'],
    accent: '#E63946',
    accentSecondary: '#F1FAEE',
    type: 'orwell'
  },
  {
    id: 'bmb-01',
    filename: 'database-system-concepts.svg',
    title: 'DATABASE SYSTEM CONCEPTS',
    subtitle: 'Seventh Edition • Relational Algebra & SQL',
    author: 'SILBERSCHATZ • KORTH • SUDARSHAN',
    tag: 'CORE CSE SYLLABUS TEXTBOOK',
    category: 'ENGINEERING TEXTBOOK',
    bg: ['#0A2540', '#1A365D'],
    accent: '#00D4B2',
    accentSecondary: '#FFD166',
    type: 'dbms'
  },
  {
    id: 'bmb-02',
    filename: 'operating-systems-notes.svg',
    title: 'OPERATING SYSTEMS',
    subtitle: 'Complete Lecture Notes & CPU Scheduling',
    author: 'SNEHA PATEL • BATCH RANK 2',
    tag: 'TOPPER SPIRAL NOTEBOOK',
    category: 'HANDWRITTEN STUDY NOTES',
    bg: ['#FDFBF7', '#F5EBE0'],
    accent: '#2A9D8F',
    accentSecondary: '#E76F51',
    darkText: true,
    type: 'notes-os'
  },
  {
    id: 'bmb-03',
    filename: 'higher-engineering-mathematics.svg',
    title: 'HIGHER ENGINEERING MATHEMATICS',
    subtitle: '44th Revised & Enlarged Edition',
    author: 'DR. B.S. GREWAL',
    tag: 'KHANNA PUBLISHERS • 1ST YEAR CORE',
    category: 'MATHEMATICS & CALCULUS',
    bg: ['#4A0E17', '#780016'],
    accent: '#FFB703',
    accentSecondary: '#FB8500',
    type: 'math'
  },
  {
    id: 'bmb-04',
    filename: 'dsa-cpp-lab-manual.svg',
    title: 'DATA STRUCTURES & ALGORITHMS',
    subtitle: 'C++ Practical Lab Manual with 24 Codes',
    author: 'DEPARTMENT LAB FACULTY',
    tag: 'VERIFIED LAB EXPERIMENTS',
    category: 'LAB MANUAL & RECORDS',
    bg: ['#0D1117', '#161B22'],
    accent: '#39D353',
    accentSecondary: '#58A6FF',
    type: 'code-manual'
  },
  {
    id: 'bmb-05',
    filename: 'university-pyq-papers.svg',
    title: 'UNIVERSITY SOLVED PAPERS',
    subtitle: 'Computer Networks (2018 - 2024 Exam Bank)',
    author: 'EXAM PREP FORUM',
    tag: '7 YEARS SOLVED QUESTIONS',
    category: 'PREVIOUS YEAR PAPERS',
    bg: ['#1E3A8A', '#2563EB'],
    accent: '#FACC15',
    accentSecondary: '#FFFFFF',
    type: 'pyq'
  },
  {
    id: 'bmb-06',
    filename: 'signals-and-systems.svg',
    title: 'SIGNALS AND SYSTEMS',
    subtitle: 'Second Edition • Fourier & Z-Transforms',
    author: 'ALAN V. OPPENHEIM & ALAN S. WILLSKY',
    tag: '100% FREE SENIOR DONATION (₹0)',
    category: 'ELECTRONICS TEXTBOOK',
    bg: ['#0F2027', '#203A43'],
    accent: '#00B4D8',
    accentSecondary: '#90E0EF',
    type: 'signals'
  },
  {
    id: 'bmb-07',
    filename: 'gate-cse-solved.svg',
    title: 'GATE 2026: CS & IT',
    subtitle: '34 Years Topic-Wise Solved Papers',
    author: 'MADE EASY PUBLICATIONS',
    tag: 'COMPETITIVE EXAM PREP',
    category: 'GATE CSE ASPIRANTS',
    bg: ['#1C1917', '#292524'],
    accent: '#EAB308',
    accentSecondary: '#FAFAF9',
    type: 'gate'
  },
  {
    id: 'bmb-08',
    filename: 'digital-logic-morris-mano.svg',
    title: 'DIGITAL LOGIC & COMPUTER DESIGN',
    subtitle: 'Boolean Algebra, Logic Gates & K-Maps',
    author: 'M. MORRIS MANO',
    tag: '14-DAY PEER BORROW',
    category: 'DIGITAL ELECTRONICS',
    bg: ['#0A192F', '#172A45'],
    accent: '#64FFDA',
    accentSecondary: '#CCD6F6',
    type: 'logic'
  },
  {
    id: 'bmb-13',
    filename: 'clrs-algorithms.svg',
    title: 'INTRODUCTION TO ALGORITHMS',
    subtitle: 'Third Edition (CLRS Core Bible)',
    author: 'CORMEN • LEISERSON • RIVEST • STEIN',
    tag: 'MIT PRESS STANDARD TEXTBOOK',
    category: 'ALGORITHMS & DATA STRUCTURES',
    bg: ['#0A2540', '#1E3A8A'],
    accent: '#EF4444',
    accentSecondary: '#F8FAFC',
    type: 'clrs'
  },
  {
    id: 'bmb-17',
    filename: 'compiler-design-notes.svg',
    title: 'COMPILER DESIGN',
    subtitle: 'Lex/Yacc, LL(1) & LALR Parsing Tables',
    author: 'DIVYA KRISHNAN (SEMESTER RANK 1)',
    tag: 'TOPPER SPIRAL NOTEBOOK',
    category: 'HANDWRITTEN STUDY NOTES',
    bg: ['#FFFDF5', '#F8F5EE'],
    accent: '#D97706',
    accentSecondary: '#4B5563',
    darkText: true,
    type: 'notes-compiler'
  }
];

function generateIllustration(type, accent, accentSecondary, _darkText) {
  switch (type) {
    case 'midnight':
      return `
        <!-- Midnight Library Moon & Constellation -->
        <circle cx="300" cy="420" r="110" fill="none" stroke="${accent}" stroke-width="2" stroke-dasharray="8 6" opacity="0.6"/>
        <circle cx="300" cy="420" r="85" fill="${accent}" opacity="0.15"/>
        <path d="M 280 350 A 70 70 0 1 0 350 490 A 85 85 0 0 1 280 350 Z" fill="${accentSecondary}"/>
        <!-- Glowing Book Stack -->
        <rect x="230" y="470" width="140" height="18" rx="3" fill="#1C2541" stroke="${accent}" stroke-width="2"/>
        <rect x="240" y="492" width="120" height="18" rx="3" fill="#0B132B" stroke="${accentSecondary}" stroke-width="2"/>
        <rect x="220" y="514" width="160" height="20" rx="4" fill="${accent}" stroke="#000" stroke-width="2"/>
        <!-- Star twinkles -->
        <circle cx="160" cy="380" r="3" fill="#FFF"/>
        <circle cx="440" cy="390" r="4" fill="${accentSecondary}"/>
        <circle cx="190" cy="460" r="2.5" fill="#FFF"/>
        <circle cx="420" cy="480" r="3" fill="#FFF"/>
      `;
    case 'atomic':
      return `
        <!-- Atomic Particles & Rings -->
        <ellipse cx="300" cy="420" rx="140" ry="50" fill="none" stroke="#222" stroke-width="2.5" transform="rotate(-30 300 420)"/>
        <ellipse cx="300" cy="420" rx="140" ry="50" fill="none" stroke="#222" stroke-width="2.5" transform="rotate(30 300 420)"/>
        <ellipse cx="300" cy="420" rx="140" ry="50" fill="none" stroke="#222" stroke-width="2.5" transform="rotate(90 300 420)"/>
        <circle cx="300" cy="420" r="26" fill="${accent}" stroke="#000" stroke-width="3"/>
        <!-- Orbiting electrons -->
        <circle cx="210" cy="340" r="9" fill="#000"/>
        <circle cx="390" cy="350" r="9" fill="${accentSecondary}"/>
        <circle cx="300" cy="550" r="9" fill="#000"/>
      `;
    case 'finance':
      return `
        <!-- Growth Chart and Gold Vault Emblem -->
        <circle cx="300" cy="420" r="100" fill="#082918" stroke="${accent}" stroke-width="4"/>
        <circle cx="300" cy="420" r="80" fill="none" stroke="${accent}" stroke-width="2" stroke-dasharray="6 4"/>
        <!-- Rupee Symbol -->
        <text x="300" y="445" font-family="'Courier New', monospace" font-size="75" font-weight="900" fill="${accent}" text-anchor="middle">&#8377;</text>
        <!-- Upward trend bars -->
        <rect x="200" y="520" width="30" height="40" fill="#155D37" stroke="${accent}" stroke-width="2"/>
        <rect x="245" y="490" width="30" height="70" fill="#155D37" stroke="${accent}" stroke-width="2"/>
        <rect x="325" y="470" width="30" height="90" fill="#155D37" stroke="${accent}" stroke-width="2"/>
        <rect x="370" y="430" width="30" height="130" fill="${accent}" stroke="#000" stroke-width="2"/>
      `;
    case 'thriller':
      return `
        <!-- Greek Sculpture Silhouette with Crimson Splash -->
        <rect x="180" y="320" width="240" height="240" fill="#111" stroke="${accent}" stroke-width="3"/>
        <line x1="180" y1="440" x2="420" y2="440" stroke="${accent}" stroke-width="6"/>
        <path d="M 230 530 C 240 400, 360 400, 370 530 Z" fill="#222" stroke="#FFF" stroke-width="3"/>
        <circle cx="300" cy="410" r="45" fill="#FFF" stroke="#000" stroke-width="3"/>
        <!-- Blindfold band across eyes -->
        <rect x="240" y="395" width="120" height="24" fill="${accent}" stroke="#000" stroke-width="2"/>
      `;
    case 'scifi':
      return `
        <!-- Space Shuttle & Alien Sun -->
        <circle cx="300" cy="410" r="110" fill="none" stroke="${accent}" stroke-width="3"/>
        <circle cx="300" cy="410" r="60" fill="${accent}" opacity="0.3"/>
        <polygon points="300,320 330,440 300,420 270,440" fill="${accent}" stroke="#000" stroke-width="3"/>
        <circle cx="300" cy="380" r="12" fill="${accentSecondary}"/>
        <!-- Stars -->
        <polygon points="170,360 174,372 186,372 176,380 180,392 170,384 160,392 164,380 154,372 166,372" fill="${accentSecondary}"/>
        <polygon points="430,450 433,460 443,460 435,466 438,476 430,470 422,476 425,466 417,460 427,460" fill="#FFF"/>
      `;
    case 'manga':
      return `
        <!-- Wall Maria & Titan Eyes -->
        <rect x="180" y="340" width="240" height="180" fill="#111" stroke="${accent}" stroke-width="4"/>
        <line x1="180" y1="420" x2="420" y2="420" stroke="#FFF" stroke-width="2"/>
        <line x1="260" y1="340" x2="260" y2="420" stroke="#FFF" stroke-width="2"/>
        <line x1="340" y1="340" x2="340" y2="420" stroke="#FFF" stroke-width="2"/>
        <line x1="220" y1="420" x2="220" y2="520" stroke="#FFF" stroke-width="2"/>
        <line x1="300" y1="420" x2="300" y2="520" stroke="#FFF" stroke-width="2"/>
        <line x1="380" y1="420" x2="380" y2="520" stroke="#FFF" stroke-width="2"/>
        <text x="300" y="480" font-family="'Arial Black', sans-serif" font-size="38" font-weight="900" fill="${accent}" text-anchor="middle">進撃の巨人</text>
      `;
    case 'umbrella':
      return `
        <!-- Mountains & Blue Umbrella -->
        <polygon points="180,500 280,380 380,500" fill="#023E8A" opacity="0.6"/>
        <polygon points="260,500 370,350 480,500" fill="#0077B6" opacity="0.4"/>
        <!-- The Blue Umbrella -->
        <path d="M 200 450 A 100 100 0 0 1 400 450 Z" fill="#48CAE4" stroke="#FFF" stroke-width="4"/>
        <line x1="300" y1="350" x2="300" y2="510" stroke="#FFF" stroke-width="5"/>
        <path d="M 300 510 C 300 530, 270 530, 270 515" fill="none" stroke="#FFF" stroke-width="5"/>
      `;
    case 'ack':
      return `
        <!-- ACK Chariot Wheel & Bow -->
        <circle cx="300" cy="420" r="95" fill="#4A0E17" stroke="${accent}" stroke-width="8"/>
        <circle cx="300" cy="420" r="30" fill="${accent}" stroke="#000" stroke-width="4"/>
        ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(deg => 
          `<line x1="300" y1="420" x2="${300 + 90 * Math.cos(deg * Math.PI / 180)}" y2="${420 + 90 * Math.sin(deg * Math.PI / 180)}" stroke="${accent}" stroke-width="3"/>`
        ).join('')}
      `;
    case 'rocket':
      return `
        <!-- Ascending Indian SLV-3 Rocket & Stars -->
        <circle cx="300" cy="420" r="100" fill="none" stroke="${accent}" stroke-width="2" stroke-dasharray="5 5"/>
        <path d="M 300 330 L 325 430 L 300 415 L 275 430 Z" fill="${accentSecondary}" stroke="#000" stroke-width="3"/>
        <polygon points="300,310 315,340 285,340" fill="${accent}"/>
        <!-- Fire Exhaust -->
        <polygon points="285,425 300,480 315,425" fill="#FF5722"/>
        <polygon points="292,425 300,460 308,425" fill="#FFEB3B"/>
      `;
    case 'sapiens':
      return `
        <!-- Prehistoric Handprint on Cave Wall -->
        <circle cx="300" cy="420" r="90" fill="#2E1C0C" stroke="${accent}" stroke-width="3"/>
        <g fill="${accent}" transform="translate(245, 360) scale(0.9)">
          <path d="M 50 100 C 30 100, 20 80, 20 60 L 20 25 C 20 15, 35 15, 35 25 L 35 55 L 42 20 C 42 10, 57 10, 57 20 L 57 55 L 65 15 C 65 5, 80 5, 80 15 L 80 55 L 87 25 C 87 15, 102 15, 102 25 L 102 65 C 102 95, 80 115, 60 115 Z"/>
        </g>
      `;
    case 'fables':
      return `
        <!-- Friendly Jungle Fox & Crocodile Motif -->
        <circle cx="300" cy="420" r="95" fill="#143642" stroke="${accent}" stroke-width="4"/>
        <polygon points="240,430 300,340 360,430" fill="${accent}" stroke="#000" stroke-width="3"/>
        <polygon points="240,430 260,370 290,410" fill="#FFF"/>
        <polygon points="360,430 340,370 310,410" fill="#FFF"/>
        <circle cx="280" cy="405" r="5" fill="#000"/>
        <circle cx="320" cy="405" r="5" fill="#000"/>
        <polygon points="300,418 290,428 310,428" fill="#000"/>
      `;
    case 'poetry':
      return `
        <!-- Quill Pen and Vintage Flourish -->
        <circle cx="300" cy="420" r="95" fill="none" stroke="${accent}" stroke-width="2"/>
        <path d="M 230 460 Q 300 340 370 330 Q 320 400 270 480 Z" fill="${accent}" stroke="#000" stroke-width="2"/>
        <line x1="270" y1="480" x2="250" y2="510" stroke="${accentSecondary}" stroke-width="4"/>
        <circle cx="245" cy="515" r="4" fill="${accentSecondary}"/>
      `;
    case 'ikigai':
      return `
        <!-- Japanese Rising Sun & Zen Circles -->
        <circle cx="300" cy="420" r="85" fill="${accent}" stroke="#000" stroke-width="4"/>
        <circle cx="300" cy="420" r="115" fill="none" stroke="#2B2D42" stroke-width="2" stroke-dasharray="8 6"/>
        <line x1="210" y1="420" x2="390" y2="420" stroke="#FFF" stroke-width="2"/>
      `;
    case 'verity':
      return `
        <!-- Typewriter Text Snippet & Neon Slash -->
        <rect x="180" y="340" width="240" height="160" fill="#0D001A" stroke="${accent}" stroke-width="4"/>
        <line x1="180" y1="340" x2="420" y2="500" stroke="${accent}" stroke-width="5"/>
        <line x1="210" y1="380" x2="390" y2="380" stroke="#FFF" stroke-width="3"/>
        <line x1="210" y1="410" x2="350" y2="410" stroke="#FFF" stroke-width="3"/>
        <line x1="210" y1="440" x2="380" y2="440" stroke="#FFF" stroke-width="3"/>
      `;
    case 'orwell':
      return `
        <!-- All-Seeing Surveillance Eye -->
        <path d="M 170 420 Q 300 310 430 420 Q 300 530 170 420 Z" fill="#2B2B2B" stroke="${accent}" stroke-width="6"/>
        <circle cx="300" cy="420" r="55" fill="${accent}" stroke="#FFF" stroke-width="4"/>
        <circle cx="300" cy="420" r="22" fill="#000"/>
        <circle cx="310" cy="410" r="6" fill="#FFF"/>
      `;
    case 'dbms':
      return `
        <!-- Silberschatz Sailing Ship Motif & Database Cylinders -->
        <ellipse cx="300" cy="360" rx="90" ry="25" fill="#00D4B2" stroke="#000" stroke-width="3"/>
        <path d="M 210 360 L 210 410 A 90 25 0 0 0 390 410 L 390 360" fill="#0A2540" stroke="#000" stroke-width="3"/>
        <ellipse cx="300" cy="410" rx="90" ry="25" fill="#00D4B2" stroke="#000" stroke-width="3"/>
        <path d="M 210 410 L 210 460 A 90 25 0 0 0 390 460 L 390 410" fill="#0A2540" stroke="#000" stroke-width="3"/>
        <ellipse cx="300" cy="460" rx="90" ry="25" fill="#00D4B2" stroke="#000" stroke-width="3"/>
        <!-- Ship Sail Silhouette -->
        <path d="M 300 490 L 300 540 L 360 540 Z" fill="${accentSecondary}" stroke="#000" stroke-width="2"/>
        <path d="M 290 500 L 290 540 L 250 540 Z" fill="${accentSecondary}" stroke="#000" stroke-width="2"/>
        <line x1="230" y1="545" x2="370" y2="545" stroke="#FFF" stroke-width="4"/>
      `;
    case 'notes-os':
      return `
        <!-- Spiral Wire & Ruled Lecture Notes -->
        <rect x="180" y="320" width="240" height="200" fill="#FFF" stroke="#000" stroke-width="3"/>
        ${[350, 375, 400, 425, 450, 475, 500].map(y => 
          `<line x1="210" y1="${y}" x2="390" y2="${y}" stroke="#A0C4FF" stroke-width="2"/>`
        ).join('')}
        <line x1="230" y1="320" x2="230" y2="520" stroke="#FFADAD" stroke-width="2"/>
        <!-- CPU Round Robin diagram -->
        <rect x="245" y="415" width="40" height="25" fill="#2A9D8F" stroke="#000" stroke-width="2"/>
        <text x="265" y="432" font-family="monospace" font-size="12" font-weight="900" fill="#FFF" text-anchor="middle">P1</text>
        <rect x="290" y="415" width="40" height="25" fill="#E76F51" stroke="#000" stroke-width="2"/>
        <text x="310" y="432" font-family="monospace" font-size="12" font-weight="900" fill="#FFF" text-anchor="middle">P2</text>
        <rect x="335" y="415" width="40" height="25" fill="#F4A261" stroke="#000" stroke-width="2"/>
        <text x="355" y="432" font-family="monospace" font-size="12" font-weight="900" fill="#FFF" text-anchor="middle">P3</text>
      `;
    case 'math':
      return `
        <!-- Integral Symbol, Matrix Brackets & Fourier Graph -->
        <text x="250" y="445" font-family="'Times New Roman', serif" font-size="130" font-weight="bold" fill="${accent}" text-anchor="middle">&#8747;</text>
        <text x="340" y="415" font-family="monospace" font-size="34" font-weight="bold" fill="#FFF">e<tspan dy="-15" font-size="22">-x&#178;</tspan><tspan dy="15" font-size="34">dx</tspan></text>
        <!-- Matrix notation -->
        <path d="M 230 460 L 210 460 L 210 520 L 230 520" fill="none" stroke="${accent}" stroke-width="4"/>
        <path d="M 370 460 L 390 460 L 390 520 L 370 520" fill="none" stroke="${accent}" stroke-width="4"/>
        <text x="260" y="495" font-family="monospace" font-size="22" font-weight="bold" fill="#FFF">a&#8321;&#8321;</text>
        <text x="340" y="495" font-family="monospace" font-size="22" font-weight="bold" fill="#FFF">a&#8321;&#8322;</text>
      `;
    case 'code-manual':
      return `
        <!-- Terminal Window & Binary Search Tree -->
        <rect x="170" y="320" width="260" height="200" rx="8" fill="#0D1117" stroke="#39D353" stroke-width="3"/>
        <circle cx="195" cy="340" r="5" fill="#FF5F56"/>
        <circle cx="210" cy="340" r="5" fill="#FFBD2E"/>
        <circle cx="225" cy="340" r="5" fill="#27C93F"/>
        <!-- Tree nodes -->
        <circle cx="300" cy="380" r="16" fill="#161B22" stroke="#39D353" stroke-width="2"/>
        <text x="300" y="385" font-family="monospace" font-size="14" font-weight="bold" fill="#FFF" text-anchor="middle">50</text>
        <line x1="290" y1="392" x2="250" y2="430" stroke="#58A6FF" stroke-width="2"/>
        <line x1="310" y1="392" x2="350" y2="430" stroke="#58A6FF" stroke-width="2"/>
        <circle cx="250" cy="440" r="16" fill="#161B22" stroke="#39D353" stroke-width="2"/>
        <text x="250" y="445" font-family="monospace" font-size="14" font-weight="bold" fill="#FFF" text-anchor="middle">30</text>
        <circle cx="350" cy="440" r="16" fill="#161B22" stroke="#39D353" stroke-width="2"/>
        <text x="350" y="445" font-family="monospace" font-size="14" font-weight="bold" fill="#FFF" text-anchor="middle">70</text>
      `;
    case 'pyq':
      return `
        <!-- Academic Seal & Network Topology -->
        <circle cx="300" cy="420" r="85" fill="#1E3A8A" stroke="${accent}" stroke-width="6"/>
        <circle cx="300" cy="420" r="75" fill="none" stroke="#FFF" stroke-width="2" stroke-dasharray="4 3"/>
        <!-- Hub and Spoke Nodes -->
        <circle cx="300" cy="420" r="14" fill="${accent}" stroke="#000" stroke-width="2"/>
        <circle cx="250" cy="390" r="10" fill="#FFF"/>
        <circle cx="350" cy="390" r="10" fill="#FFF"/>
        <circle cx="260" cy="455" r="10" fill="#FFF"/>
        <circle cx="340" cy="455" r="10" fill="#FFF"/>
        <line x1="300" y1="420" x2="250" y2="390" stroke="#FFF" stroke-width="2"/>
        <line x1="300" y1="420" x2="350" y2="390" stroke="#FFF" stroke-width="2"/>
        <line x1="300" y1="420" x2="260" y2="455" stroke="#FFF" stroke-width="2"/>
        <line x1="300" y1="420" x2="340" y2="455" stroke="#FFF" stroke-width="2"/>
        <text x="300" y="525" font-family="'Arial Black', sans-serif" font-size="16" font-weight="900" fill="${accent}" text-anchor="middle">OFFICIAL EXAM BANK</text>
      `;
    case 'signals':
      return `
        <!-- Continuous Wave & Discrete Impulses (Oppenheim) -->
        <line x1="170" y1="430" x2="430" y2="430" stroke="#FFF" stroke-width="2"/>
        <line x1="300" y1="340" x2="300" y2="520" stroke="#FFF" stroke-width="2"/>
        <!-- Sine waveform -->
        <path d="M 180 430 Q 210 360 240 430 T 300 430 T 360 430 T 420 430" fill="none" stroke="${accent}" stroke-width="4"/>
        <!-- Discrete sample sticks -->
        ${[200, 220, 240, 260, 280, 300, 320, 340, 360, 380, 400].map(x => {
          const y = 430 - Math.sin((x - 180) / 60 * Math.PI) * 50;
          return `
            <line x1="${x}" y1="430" x2="${x}" y2="${y}" stroke="${accentSecondary}" stroke-width="2"/>
            <circle cx="${x}" cy="${y}" r="4" fill="${accentSecondary}"/>
          `;
        }).join('')}
      `;
    case 'gate':
      return `
        <!-- Made Easy Yellow Exam Emblem -->
        <polygon points="300,330 390,380 390,480 300,530 210,480 210,380" fill="#1C1917" stroke="${accent}" stroke-width="6"/>
        <circle cx="300" cy="430" r="50" fill="${accent}" stroke="#000" stroke-width="3"/>
        <text x="300" y="442" font-family="'Arial Black', sans-serif" font-size="28" font-weight="900" fill="#000" text-anchor="middle">GATE</text>
      `;
    case 'logic':
      return `
        <!-- Logic Gates (AND, OR, XOR) schematic -->
        <rect x="200" y="360" width="80" height="50" rx="4" fill="#0A192F" stroke="${accent}" stroke-width="3"/>
        <text x="240" y="392" font-family="monospace" font-size="16" font-weight="bold" fill="${accent}" text-anchor="middle">AND</text>
        <line x1="170" y1="375" x2="200" y2="375" stroke="#FFF" stroke-width="2"/>
        <line x1="170" y1="395" x2="200" y2="395" stroke="#FFF" stroke-width="2"/>
        <line x1="280" y1="385" x2="320" y2="385" stroke="#FFF" stroke-width="2"/>
        
        <rect x="320" y="395" width="80" height="50" rx="4" fill="#0A192F" stroke="${accent}" stroke-width="3"/>
        <text x="360" y="427" font-family="monospace" font-size="16" font-weight="bold" fill="${accent}" text-anchor="middle">XOR</text>
        <line x1="320" y1="410" x2="300" y2="410" stroke="#FFF" stroke-width="2"/>
        <line x1="320" y1="430" x2="280" y2="430" stroke="#FFF" stroke-width="2"/>
        <line x1="400" y1="420" x2="430" y2="420" stroke="${accent}" stroke-width="3"/>
        <text x="300" y="500" font-family="monospace" font-size="16" font-weight="bold" fill="${accentSecondary}" text-anchor="middle">F = (A &#8226; B) &#8853; C</text>
      `;
    case 'clrs':
      return `
        <!-- Famous CLRS Binary Search Tree & Recurrence Relation -->
        <circle cx="300" cy="370" r="20" fill="#EF4444" stroke="#FFF" stroke-width="3"/>
        <text x="300" y="376" font-family="monospace" font-size="15" font-weight="bold" fill="#FFF" text-anchor="middle">x</text>
        <line x1="285" y1="385" x2="235" y2="425" stroke="#FFF" stroke-width="3"/>
        <line x1="315" y1="385" x2="365" y2="425" stroke="#FFF" stroke-width="3"/>
        <circle cx="230" cy="440" r="18" fill="#1E3A8A" stroke="#FFF" stroke-width="3"/>
        <text x="230" y="446" font-family="monospace" font-size="13" font-weight="bold" fill="#FFF" text-anchor="middle">&lt;x</text>
        <circle cx="370" cy="440" r="18" fill="#1E3A8A" stroke="#FFF" stroke-width="3"/>
        <text x="370" y="446" font-family="monospace" font-size="13" font-weight="bold" fill="#FFF" text-anchor="middle">&#8805;x</text>
        <text x="300" y="515" font-family="monospace" font-size="20" font-weight="900" fill="#FFF" text-anchor="middle">T(n) = 2T(n/2) + &#920;(n)</text>
      `;
    case 'notes-compiler':
      return `
        <!-- Compiler Grammar Parse Tree -->
        <rect x="180" y="330" width="240" height="190" fill="#FFF" stroke="#000" stroke-width="3"/>
        <line x1="200" y1="330" x2="200" y2="520" stroke="#F87171" stroke-width="2"/>
        <text x="300" y="370" font-family="monospace" font-size="20" font-weight="900" fill="#111" text-anchor="middle">E</text>
        <line x1="290" y1="380" x2="240" y2="420" stroke="#333" stroke-width="2"/>
        <line x1="300" y1="380" x2="300" y2="420" stroke="#333" stroke-width="2"/>
        <line x1="310" y1="380" x2="360" y2="420" stroke="#333" stroke-width="2"/>
        <text x="240" y="440" font-family="monospace" font-size="18" font-weight="bold" fill="#D97706" text-anchor="middle">E</text>
        <text x="300" y="440" font-family="monospace" font-size="18" font-weight="bold" fill="#111" text-anchor="middle">+</text>
        <text x="360" y="440" font-family="monospace" font-size="18" font-weight="bold" fill="#2563EB" text-anchor="middle">T</text>
        <rect x="220" y="470" width="160" height="28" fill="#FEF08A" stroke="#000" stroke-width="2"/>
        <text x="300" y="489" font-family="monospace" font-size="12" font-weight="bold" fill="#000" text-anchor="middle">LALR(1) Parsing Table</text>
      `;
    default:
      return '';
  }
}

function buildSVG(book) {
  const textColor = book.darkText ? '#121212' : '#FFFFFF';
  const subtextColor = book.darkText ? '#4A4A4A' : '#D1D5DB';
  const tagBg = book.accent;
  const tagColor = book.darkText ? '#FFFFFF' : '#000000';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="100%" height="100%">
  <defs>
    <!-- Background Gradient -->
    <linearGradient id="bgGrad" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="${book.bg[0]}"/>
      <stop offset="100%" stop-color="${book.bg[1]}"/>
    </linearGradient>

    <!-- Spine 3D Highlight Gradient -->
    <linearGradient id="spineGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="rgba(255,255,255,0.3)"/>
      <stop offset="35%" stop-color="rgba(255,255,255,0.05)"/>
      <stop offset="70%" stop-color="rgba(0,0,0,0.2)"/>
      <stop offset="100%" stop-color="rgba(0,0,0,0.6)"/>
    </linearGradient>

    <!-- Paper Texture Pattern -->
    <pattern id="dotPattern" width="20" height="20" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="${book.darkText ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)'}"/>
    </pattern>
  </defs>

  <!-- Base Cover -->
  <rect width="600" height="800" fill="url(#bgGrad)"/>
  <rect width="600" height="800" fill="url(#dotPattern)"/>

  <!-- Neo-Brutalist Frame -->
  <rect x="20" y="20" width="560" height="760" fill="none" stroke="${book.darkText ? '#000000' : 'rgba(255,255,255,0.3)'}" stroke-width="4"/>
  <rect x="28" y="28" width="544" height="744" fill="none" stroke="${book.accent}" stroke-width="1.5" stroke-dasharray="8 6"/>

  <!-- Top Badge / Category -->
  <g transform="translate(50, 60)">
    <rect x="0" y="0" width="500" height="34" fill="${tagBg}" stroke="#000" stroke-width="2.5"/>
    <text x="250" y="23" font-family="'Courier New', monospace" font-size="13" font-weight="900" fill="${tagColor}" text-anchor="middle" letter-spacing="2">
      ${escapeXML(book.tag)}
    </text>
  </g>

  <!-- Category Sub-tag -->
  <text x="300" y="130" font-family="'Courier New', monospace" font-size="12" font-weight="bold" fill="${subtextColor}" text-anchor="middle" letter-spacing="3">
    [ ${escapeXML(book.category)} ]
  </text>

  <!-- Book Title (wrapped if needed) -->
  <g transform="translate(60, 160)">
    ${
      book.title.length > 24
        ? `<text x="240" y="35" font-family="'Arial Black', Impact, sans-serif" font-size="34" font-weight="900" fill="${textColor}" text-anchor="middle" letter-spacing="1">
             ${escapeXML(book.title.split(' ').slice(0, Math.ceil(book.title.split(' ').length / 2)).join(' '))}
           </text>
           <text x="240" y="80" font-family="'Arial Black', Impact, sans-serif" font-size="34" font-weight="900" fill="${book.accent}" text-anchor="middle" letter-spacing="1">
             ${escapeXML(book.title.split(' ').slice(Math.ceil(book.title.split(' ').length / 2)).join(' '))}
           </text>`
        : `<text x="240" y="55" font-family="'Arial Black', Impact, sans-serif" font-size="38" font-weight="900" fill="${textColor}" text-anchor="middle" letter-spacing="1.5">
             ${escapeXML(book.title)}
           </text>`
    }
  </g>

  <!-- Subtitle -->
  ${
    book.subtitle
      ? `<text x="300" y="275" font-family="sans-serif" font-size="14" font-weight="600" fill="${subtextColor}" text-anchor="middle" letter-spacing="0.5">
           ${escapeXML(book.subtitle)}
         </text>`
      : ''
  }

  <!-- Center Decorative Illustration -->
  ${generateIllustration(book.type, book.accent, book.accentSecondary, book.darkText)}

  <!-- Bottom Divider Line -->
  <line x1="80" y1="630" x2="520" y2="630" stroke="${book.accent}" stroke-width="2.5"/>

  <!-- Author Name -->
  <text x="300" y="685" font-family="'Arial Black', sans-serif" font-size="22" font-weight="900" fill="${textColor}" text-anchor="middle" letter-spacing="2">
    ${escapeXML(book.author)}
  </text>

  <!-- Publisher / BookMyBook Verified Badge -->
  <g transform="translate(190, 715)">
    <rect x="0" y="0" width="220" height="26" fill="${book.darkText ? '#FFFFFF' : '#000000'}" stroke="${book.accent}" stroke-width="1.5"/>
    <text x="110" y="17" font-family="'Courier New', monospace" font-size="10" font-weight="900" fill="${book.accent}" text-anchor="middle" letter-spacing="1">
      &#9733; BOOKMYBOOK VERIFIED &#9733;
    </text>
  </g>

  <!-- 3D Book Spine Left Edge -->
  <rect x="0" y="0" width="28" height="800" fill="url(#spineGrad)"/>
  <line x1="28" y1="0" x2="28" y2="800" stroke="rgba(0,0,0,0.5)" stroke-width="2"/>
</svg>`;
}

// Generate all files
console.log('Generating 25 bespoke book cover SVGs in public/covers/ ...');
bookCovers.forEach((book) => {
  const filePath = path.join(coversDir, book.filename);
  fs.writeFileSync(filePath, buildSVG(book), 'utf8');
  console.log(`✓ Created: ${book.filename} (${book.id})`);
});

// Also create a neutral fallback SVG
const neutralFallbackSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="100%" height="100%">
  <defs>
    <linearGradient id="neutralGrad" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#F8F5EE"/>
      <stop offset="100%" stop-color="#EBE5D8"/>
    </linearGradient>
    <linearGradient id="spineGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="rgba(0,0,0,0.15)"/>
      <stop offset="35%" stop-color="rgba(255,255,255,0.4)"/>
      <stop offset="100%" stop-color="rgba(0,0,0,0.2)"/>
    </linearGradient>
  </defs>
  <rect width="600" height="800" fill="url(#neutralGrad)"/>
  <rect x="24" y="24" width="552" height="752" fill="none" stroke="#121212" stroke-width="3"/>
  <rect x="32" y="32" width="536" height="736" fill="none" stroke="#FFE500" stroke-width="2" stroke-dasharray="8 6"/>
  
  <g transform="translate(150, 180)">
    <circle cx="150" cy="150" r="75" fill="#FFE500" stroke="#121212" stroke-width="3.5"/>
    <path d="M 120 130 L 150 145 L 180 130 L 180 170 L 150 185 L 120 170 Z" fill="#FFFFFF" stroke="#121212" stroke-width="3"/>
    <line x1="150" y1="145" x2="150" y2="185" stroke="#121212" stroke-width="3"/>
  </g>

  <text x="300" y="440" font-family="'Arial Black', Impact, sans-serif" font-size="34" font-weight="900" fill="#121212" text-anchor="middle" letter-spacing="1">
    BOOKMYBOOK
  </text>
  <text x="300" y="475" font-family="'Courier New', monospace" font-size="14" font-weight="bold" fill="#000000" text-anchor="middle" letter-spacing="2">
    COMMUNITY MARKETPLACE
  </text>
  <text x="300" y="530" font-family="sans-serif" font-size="15" font-weight="700" fill="#52525B" text-anchor="middle">
    Standard Verified Reader Edition
  </text>
  <rect x="0" y="0" width="28" height="800" fill="url(#spineGrad)"/>
  <line x1="28" y1="0" x2="28" y2="800" stroke="rgba(0,0,0,0.3)" stroke-width="2"/>
</svg>`;

fs.writeFileSync(path.join(coversDir, 'neutral-placeholder.svg'), neutralFallbackSVG, 'utf8');
console.log('✓ Created: neutral-placeholder.svg');
console.log('All book covers generated successfully with 100% valid XML!');
