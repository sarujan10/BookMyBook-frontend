// Comprehensive Category Taxonomy for All Readers & Campus Learners
export const CATEGORIES = [
  {
    id: 'all',
    name: 'All Categories & Genres',
    icon: 'Sparkles',
    count: 36,
    color: 'bg-white',
    description: 'Bestselling novels, children books, manga, non-fiction, college textbooks & notes.'
  },
  {
    id: 'fiction',
    name: 'Fiction & Literature',
    icon: 'Bookmark',
    count: 8,
    color: 'bg-[#DDD6FE]', // soft purple
    accent: '#7C3AED',
    description: 'Award-winning novels, page-turners, psychological thrillers, and contemporary drama.'
  },
  {
    id: 'fantasy-scifi',
    name: 'Fantasy & Sci-Fi',
    icon: 'Sparkles',
    count: 5,
    color: 'bg-[#BAE6FD]', // sky blue
    accent: '#0284C7',
    description: 'Epic world-building, space exploration, magical realism, and dystopian futures.'
  },
  {
    id: 'mystery-thriller',
    name: 'Mystery & Thrillers',
    icon: 'HelpCircle',
    count: 6,
    color: 'bg-[#FCA5A5]', // coral
    accent: '#DC2626',
    description: 'Whodunits, detective crime, dark secrets, and edge-of-your-seat suspense.'
  },
  {
    id: 'romance',
    name: 'Romance & Contemporary',
    icon: 'Heart',
    count: 4,
    color: 'bg-[#FBCFE8]', // pink
    accent: '#DB2777',
    description: 'Heartfelt love stories, emotional memoirs, and popular BookTok favorites.'
  },
  {
    id: 'comics-manga',
    name: 'Comics & Manga',
    icon: 'Zap',
    count: 6,
    color: 'bg-[#FDE047]', // yellow
    accent: '#CA8A04',
    description: 'Japanese Manga (Shonen/Seinen), Amar Chitra Katha, Marvel, DC, and graphic novels.'
  },
  {
    id: 'children-books',
    name: "Children's Books & Stories",
    icon: 'Smile',
    count: 5,
    color: 'bg-[#FED7AA]', // warm orange
    accent: '#EA580C',
    description: 'Illustrated bedtime tales, Ruskin Bond stories, Panchatantra, and early readers.'
  },
  {
    id: 'biographies',
    name: 'Biographies & Memoirs',
    icon: 'User',
    count: 4,
    color: 'bg-[#BBF7D0]', // light mint
    accent: '#16A34A',
    description: 'Inspiring life journeys of scientists, leaders, athletes, and visionaries.'
  },
  {
    id: 'history-politics',
    name: 'History & Non-Fiction',
    icon: 'Globe',
    count: 5,
    color: 'bg-[#E2E8F0]', // slate
    accent: '#475569',
    description: 'Indian history, world civilization, international affairs, and deep dive journalism.'
  },
  {
    id: 'self-help',
    name: 'Self-Help & Personal Growth',
    icon: 'TrendingUp',
    count: 7,
    color: 'bg-[#C4B5FD]', // lavender
    accent: '#7C3AED',
    description: 'Habit mastery, financial freedom, productivity hacks, and psychological mindset.'
  },
  {
    id: 'spirituality',
    name: 'Spirituality & Philosophy',
    icon: 'Compass',
    count: 4,
    color: 'bg-[#FEF08A]', // light yellow
    accent: '#D97706',
    description: 'Mindfulness, Eastern philosophy, Bhagavad Gita reflections, and inner peace.'
  },
  {
    id: 'poetry',
    name: 'Poetry & Classics',
    icon: 'Feather',
    count: 3,
    color: 'bg-[#F5D0FE]', // violet
    accent: '#A21CAF',
    description: 'Classic verse, Rabindranath Tagore, Urdu Ghazals, and timeless world literature.'
  },
  {
    id: 'engineering-textbooks',
    name: 'Engineering Textbooks',
    icon: 'BookOpen',
    count: 8,
    color: 'bg-[#C4B5FD]', // lavender
    accent: '#7C3AED',
    description: 'Standard syllabus textbooks: Cormen, Korth, Galvin, BS Grewal, Hayt & more.'
  },
  {
    id: 'handwritten-notes',
    name: 'Handwritten Study Notes',
    icon: 'PenTool',
    count: 6,
    color: 'bg-[#FDE047]', // yellow
    accent: '#CA8A04',
    description: 'Batch topper neat handwritten notes, diagram sketches, and formula cheat-sheets.'
  },
  {
    id: 'semester-notes',
    name: 'College Semester Notes',
    icon: 'FileText',
    count: 5,
    color: 'bg-[#93C5FD]', // blue
    accent: '#2563EB',
    description: 'Subject-wise compiled lecture notes, presentation printouts & summaries.'
  },
  {
    id: 'exam-prep',
    name: 'Competitive Exam Prep',
    icon: 'GraduationCap',
    count: 5,
    color: 'bg-[#FCA5A5]', // coral/pink
    accent: '#DC2626',
    description: 'GATE, CAT, UPSC, GRE, Placement Aptitude, coding interview sheets & quick revisions.'
  },
  {
    id: 'lab-manuals',
    name: 'Lab Manuals & Records',
    icon: 'FlaskConical',
    count: 4,
    color: 'bg-[#FED7AA]', // orange
    accent: '#EA580C',
    description: 'Verified practical records, observation notebooks, circuit diagrams & viva prep.'
  },
  {
    id: 'pyq-papers',
    name: 'Previous-Year Question Papers',
    icon: 'HelpCircle',
    count: 4,
    color: 'bg-[#86EFAC]', // mint
    accent: '#059669',
    description: 'Last 5-10 years university exam papers with solved answer keys and model solutions.'
  },
  {
    id: 'free-donations',
    name: 'Free Books & Community Drops',
    icon: 'HeartHandshake',
    count: 6,
    color: 'bg-[#A7F3D0]', // light green
    accent: '#10B981',
    description: 'Passed on by fellow readers and seniors completely FREE (₹0) to spread literacy.'
  }
];

// Backward-compatible alias for existing imports
export const STUDENT_CATEGORIES = CATEGORIES;

export const LANGUAGES = [
  'All Languages',
  'English',
  'Hindi',
  'Tamil',
  'Bengali',
  'Marathi',
  'Telugu',
  'Malayalam',
  'Gujarati',
  'French',
  'Spanish',
  'Sanskrit'
];

export const READER_AUDIENCES = [
  'All Readers',
  'General Fiction & Non-Fiction',
  'College & Students',
  'Kids & Parents',
  'Collectors & Rare'
];

export const DEPARTMENTS = [
  'All Departments',
  'Computer Science & Engg',
  'Information Technology',
  'Electronics & Communication',
  'Electrical & Electronics',
  'Mechanical Engineering',
  'Civil Engineering',
  'AI & Data Science',
  'Basic Sciences (1st Year)',
  'General Literature'
];

export const SEMESTERS = [
  'All Semesters',
  'Semester 1',
  'Semester 2',
  'Semester 3',
  'Semester 4',
  'Semester 5',
  'Semester 6',
  'Semester 7',
  'Semester 8',
  'Not Applicable'
];

export const YEARS = [
  'All Years',
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  'General Reading'
];

export const CONDITIONS = [
  'All Conditions',
  'Brand New',
  'Like New',
  'Good Condition',
  'Gently Used',
  'Marked / Annotated',
  'Photocopy / Spiral Bound'
];

export const LISTING_TYPES = [
  'All Types',
  'Buy / Sell',
  'Share / Borrow',
  'Free Donation'
];

export const POPULAR_TAGS = [
  'Bestselling Novels',
  'Sci-Fi & Fantasy',
  'Atomic Habits',
  'Manga & Comics',
  'Children Stories',
  'DBMS / Algorithms',
  'GATE & UPSC Prep',
  'Topper Notes',
  'Self-Growth',
  'Free Donations'
];

export const COMMUNITY_CLUBS = [
  {
    id: 'club-1',
    name: 'Fiction & Dystopian Guild',
    membersCount: 142,
    activeBook: '1984 by George Orwell',
    meetingFrequency: 'Weekly on Sundays, 5 PM',
    location: 'Central Library Cafe & Virtual Meet',
    tags: ['Sci-Fi', 'Classics', 'Literary Discussion'],
    color: 'bg-[#C4B5FD]'
  },
  {
    id: 'club-2',
    name: 'Mindset & Non-Fiction Builders',
    membersCount: 198,
    activeBook: 'Atomic Habits by James Clear',
    meetingFrequency: 'Bi-weekly on Saturdays, 6 PM',
    location: 'Community Reading Quad / Online',
    tags: ['Self-Growth', 'Psychology', 'Productivity'],
    color: 'bg-neo-yellow'
  },
  {
    id: 'club-3',
    name: 'Manga & Graphic Storytellers',
    membersCount: 86,
    activeBook: 'Attack on Titan Vol 1-5',
    meetingFrequency: 'Every 2nd Friday, 6 PM',
    location: 'Campus Design Studio Lounge',
    tags: ['Manga', 'Comics', 'Anime Adaptations'],
    color: 'bg-neo-pink text-white'
  },
  {
    id: 'club-4',
    name: 'Campus Engineering & Coding Circle',
    membersCount: 220,
    activeBook: 'CLRS Algorithms & Interview Prep',
    meetingFrequency: 'Wednesday Evenings, 7 PM',
    location: 'Central Library Discussion Room 3',
    tags: ['CS Textbooks', 'Algorithms', 'GATE Prep'],
    color: 'bg-neo-mint'
  },
  {
    id: 'club-5',
    name: "Young Readers & Parents Corner",
    membersCount: 64,
    activeBook: 'The Blue Umbrella by Ruskin Bond',
    meetingFrequency: 'Saturday Mornings, 10 AM',
    location: "Children's Community Park / Library",
    tags: ['Bedtime Stories', 'Children Books', 'Moral Tales'],
    color: 'bg-[#FED7AA]'
  }
];

export const COMMUNITY_SWAPS = [
  {
    id: 'swap-1',
    reader: 'Aarav Mehta',
    offering: 'The Psychology of Money',
    seeking: 'Sapiens by Yuval Noah Harari',
    location: 'Connaught Place / Metro Station',
    time: '2h ago',
    type: 'Permanent Swap'
  },
  {
    id: 'swap-2',
    reader: 'Divya S.',
    offering: 'The Silent Patient',
    seeking: 'Verity or Gone Girl',
    location: 'Central Library Foyer',
    time: '4h ago',
    type: '14-Day Borrow Loan'
  },
  {
    id: 'swap-3',
    reader: 'Kabir Verma',
    offering: 'Attack on Titan Vol 1 & 2',
    seeking: 'Death Note All-in-One Edition',
    location: 'Koramangala Coffee Day',
    time: 'Yesterday',
    type: 'Trade or Sell'
  }
];

// Rich Sample Catalog: Novels, Manga, Kids Books, Biographies, and College Materials
export const INITIAL_STUDENT_ITEMS = [
  // --- GENERAL READERS: NOVELS & FICTION ---
  {
    id: 'bmb-nov-01',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    category: 'fiction',
    categoryName: 'Fiction & Literature',
    genre: 'Contemporary Fiction & Fantasy',
    language: 'English',
    audience: 'General Fiction & Non-Fiction',
    department: 'General Literature',
    semester: 'All Readers',
    subject: 'Fiction',
    price: 180,
    originalPrice: 499,
    condition: 'Like New',
    listingType: 'Buy / Sell',
    badge: 'Bestseller',
    badgeColor: 'bg-neo-yellow',
    coverImage: '/covers/the-midnight-library.svg',
    synopsis: 'Between life and death there is a library where shelves go on forever. Nora Seed finds herself with a chance to undo her regrets and try all the other lives she could have lived.',
    pages: 304,
    publisher: 'Canongate Books',
    publishedYear: 2020,
    isbn: '978-1786892737',
    pickupLocation: 'Connaught Place Coffee House / Central Library',
    rating: 4.9,
    reviewsCount: 42,
    reviews: [
      { reader: 'Ananya S.', rating: 5, comment: 'One of the most comforting books I have read this year. Beautiful storytelling.', date: '3 days ago' },
      { reader: 'Vikram M.', rating: 5, comment: 'Finished it in two sittings! Clean copy with crisp pages.', date: '1 week ago' }
    ],
    recommendations: ['The Alchemist', 'Before the Coffee Gets Cold', 'Klara and the Sun'],
    seller: {
      name: 'Priya Kapoor',
      college: 'South Delhi Readers Circle',
      department: 'Literature Club',
      rating: 4.95,
      completedTrades: 16,
      verifiedReader: true
    }
  },
  {
    id: 'bmb-nov-02',
    title: 'Atomic Habits: Tiny Changes, Remarkable Results',
    author: 'James Clear',
    category: 'self-help',
    categoryName: 'Self-Help & Personal Growth',
    genre: 'Habits & Productivity',
    language: 'English',
    audience: 'General Fiction & Non-Fiction',
    department: 'General Literature',
    semester: 'All Readers',
    subject: 'Psychology',
    price: 195,
    originalPrice: 599,
    condition: 'Good Condition',
    listingType: 'Buy / Sell',
    badge: '#1 NYT Bestseller',
    badgeColor: 'bg-neo-mint',
    coverImage: '/covers/atomic-habits.svg',
    synopsis: 'No matter your goals, Atomic Habits offers a proven framework for improving every day. James Clear reveals practical strategies on small changes that deliver huge lifelong results.',
    pages: 320,
    publisher: 'Random House Business',
    publishedYear: 2018,
    isbn: '978-1847941831',
    pickupLocation: 'Indiranagar Book Drop / Metro Lounge',
    rating: 5.0,
    reviewsCount: 88,
    reviews: [
      { reader: 'Rohit K.', rating: 5, comment: 'Completely transformed how I organize my study schedule. Actionable and zero fluff.', date: 'Yesterday' }
    ],
    recommendations: ['The Psychology of Money', 'Deep Work', "Can't Hurt Me"],
    seller: {
      name: 'Siddharth Rao',
      college: 'Bangalore Book Club',
      department: 'Tech & Non-Fiction Guild',
      rating: 5.0,
      completedTrades: 34,
      verifiedReader: true
    }
  },
  {
    id: 'bmb-nov-03',
    title: 'The Psychology of Money: Timeless Lessons',
    author: 'Morgan Housel',
    category: 'self-help',
    categoryName: 'Self-Help & Personal Growth',
    genre: 'Personal Finance & Mindset',
    language: 'English',
    audience: 'General Fiction & Non-Fiction',
    department: 'General Literature',
    semester: 'All Readers',
    subject: 'Economics & Behavior',
    price: 160,
    originalPrice: 399,
    condition: 'Like New',
    listingType: 'Buy / Sell',
    badge: 'Reader Pick',
    badgeColor: 'bg-neo-yellow',
    coverImage: '/covers/psychology-of-money.svg',
    synopsis: 'Doing well with money isn’t necessarily about what you know. It’s about how you behave. Morgan Housel shares 19 short stories exploring the strange ways people think about money.',
    pages: 256,
    publisher: 'Jaico Publishing House',
    publishedYear: 2020,
    isbn: '978-9390166268',
    pickupLocation: 'Central Library Quadrangle / Canteen Steps',
    rating: 4.95,
    reviewsCount: 65,
    reviews: [
      { reader: 'Meera P.', rating: 5, comment: 'Easy read with profound wisdom. A must-read for every 20-something.', date: '4 days ago' }
    ],
    recommendations: ['Atomic Habits', 'Rich Dad Poor Dad', 'Richer, Wiser, Happier'],
    seller: {
      name: 'Aman Verma',
      college: 'Delhi Technological University (DTU)',
      department: 'CSE - 3rd Year',
      rating: 4.9,
      completedTrades: 14,
      verifiedReader: true
    }
  },
  {
    id: 'bmb-nov-04',
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    category: 'mystery-thriller',
    categoryName: 'Mystery & Thrillers',
    genre: 'Psychological Thriller',
    language: 'English',
    audience: 'General Fiction & Non-Fiction',
    department: 'General Literature',
    semester: 'All Readers',
    subject: 'Thriller',
    price: 170,
    originalPrice: 499,
    condition: 'Like New',
    listingType: 'Buy / Sell',
    badge: 'Plot Twist',
    badgeColor: 'bg-[#FCA5A5]',
    coverImage: '/covers/the-silent-patient.svg',
    synopsis: 'Alicia Berenson’s life is seemingly perfect. One evening she shoots her husband five times in the face and never speaks another word. Criminal psychotherapist Theo Faber is obsessed with uncovering her motive.',
    pages: 336,
    publisher: 'Orion Publishing',
    publishedYear: 2019,
    isbn: '978-1409181637',
    pickupLocation: 'Hostel Gate 2 / Campus Cafe',
    rating: 4.85,
    reviewsCount: 51,
    reviews: [
      { reader: 'Tanvi J.', rating: 5, comment: 'That ending left my jaw on the floor. Kept guessing until the final 10 pages.', date: '5 days ago' }
    ],
    recommendations: ['Verity', 'Gone Girl', 'The Guest List'],
    seller: {
      name: 'Sneha Patel',
      college: 'Anna University Readers Society',
      department: 'Fiction Guild',
      rating: 5.0,
      completedTrades: 28,
      verifiedReader: true
    }
  },
  {
    id: 'bmb-nov-05',
    title: 'Project Hail Mary (Community Loan)',
    author: 'Andy Weir',
    category: 'fantasy-scifi',
    categoryName: 'Fantasy & Sci-Fi',
    genre: 'Hard Sci-Fi & Space Adventure',
    language: 'English',
    audience: 'General Fiction & Non-Fiction',
    department: 'General Literature',
    semester: 'All Readers',
    subject: 'Science Fiction',
    price: 0,
    originalPrice: 599,
    condition: 'Brand New',
    listingType: 'Share / Borrow',
    badge: '14-Day Borrow',
    badgeColor: 'bg-blue-300 text-black',
    coverImage: '/covers/project-hail-mary.svg',
    synopsis: 'Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and the earth itself will perish. Except that right now, he doesn’t remember his own name.',
    pages: 496,
    publisher: 'Ballantine Books',
    publishedYear: 2021,
    isbn: '978-0593135204',
    pickupLocation: 'Central Library Steps / Study Hall',
    rating: 5.0,
    reviewsCount: 39,
    reviews: [
      { reader: 'Karthik N.', rating: 5, comment: 'Better than The Martian! Rocky is the best sci-fi character ever created.', date: '1 week ago' }
    ],
    recommendations: ['The Martian', 'Dune', 'Dark Matter'],
    seller: {
      name: 'Arjun Nambiar',
      college: 'NIT Calicut Sci-Fi Club',
      department: 'Space Enthusiasts',
      rating: 4.95,
      completedTrades: 19,
      verifiedReader: true
    }
  },
  {
    id: 'bmb-nov-06',
    title: 'Attack on Titan (Vol. 1 - Illustrated Manga)',
    author: 'Hajime Isayama',
    category: 'comics-manga',
    categoryName: 'Comics & Manga',
    genre: 'Manga / Dark Fantasy / Shonen',
    language: 'English',
    audience: 'General Fiction & Non-Fiction',
    department: 'General Literature',
    semester: 'All Readers',
    subject: 'Graphic Novels',
    price: 230,
    originalPrice: 699,
    condition: 'Like New',
    listingType: 'Buy / Sell',
    badge: 'Manga Hit',
    badgeColor: 'bg-neo-pink text-white',
    coverImage: '/covers/attack-on-titan-vol1.svg',
    synopsis: 'For over a century, humans have lived enclosed in giant concentric walls, protected from monstrous Titans. But one day, a Colossal Titan breaches the outermost wall, changing Eren Yeager’s life forever.',
    pages: 192,
    publisher: 'Kodansha Comics',
    publishedYear: 2012,
    isbn: '978-1612620244',
    pickupLocation: 'Design Studio Lounge / City Comic Store',
    rating: 4.9,
    reviewsCount: 72,
    reviews: [
      { reader: 'Devansh T.', rating: 5, comment: 'Pristine volume! No bent pages. Essential manga for any collector.', date: '2 days ago' }
    ],
    recommendations: ['Death Note', 'Demon Slayer Vol 1', 'Jujutsu Kaisen Vol 1'],
    seller: {
      name: 'Kabir Verma',
      college: 'Koramangala Manga Circle',
      department: 'Anime & Manga Guild',
      rating: 4.9,
      completedTrades: 23,
      verifiedReader: true
    }
  },
  {
    id: 'bmb-nov-07',
    title: 'The Blue Umbrella',
    author: 'Ruskin Bond',
    category: 'children-books',
    categoryName: "Children's Books & Stories",
    genre: 'Children Classic & Himalayan Tale',
    language: 'English',
    audience: 'Kids & Parents',
    department: 'General Literature',
    semester: 'All Readers',
    subject: "Children's Fiction",
    price: 95,
    originalPrice: 195,
    condition: 'Good Condition',
    listingType: 'Buy / Sell',
    badge: 'Kids Classic',
    badgeColor: 'bg-neo-mint',
    coverImage: '/covers/the-blue-umbrella.svg',
    synopsis: 'In a small village in Himachal Pradesh, ten-year-old Binya exchanges her lucky leopard-claw pendant for a dazzling blue silk umbrella. A heartwarming story of innocence, envy, and generosity.',
    pages: 64,
    publisher: 'Rupa Publications India',
    publishedYear: 2019,
    isbn: '978-8171673407',
    pickupLocation: 'Local Community Park / Library Desk',
    rating: 4.9,
    reviewsCount: 46,
    reviews: [
      { reader: 'Geeta Sharma', rating: 5, comment: 'Read this to my 8-year-old daughter. She fell in love with Binya and the Himalayas.', date: '3 days ago' }
    ],
    recommendations: ['Rusty the Boy from the Hills', 'Grandma’s Bag of Stories', 'Malgudi Days'],
    seller: {
      name: 'Shalini Sengupta',
      college: 'Parents Reading Collective',
      department: 'Kids Book Corner',
      rating: 4.95,
      completedTrades: 12,
      verifiedReader: true
    }
  },
  {
    id: 'bmb-nov-08',
    title: 'Amar Chitra Katha: Mahabharata Special Collector Set',
    author: 'Anant Pai & Editorial Team',
    category: 'comics-manga',
    categoryName: 'Comics & Manga',
    genre: 'Indian Mythology & Illustrated Stories',
    language: 'Hindi',
    audience: 'Kids & Parents',
    department: 'General Literature',
    semester: 'All Readers',
    subject: 'Illustrated History',
    price: 340,
    originalPrice: 850,
    condition: 'Like New',
    listingType: 'Buy / Sell',
    badge: 'Collector Edition',
    badgeColor: 'bg-neo-yellow',
    coverImage: '/covers/amar-chitra-katha-mahabharata.svg',
    synopsis: 'A timeless illustrated retelling of the great epic Mahabharata in rich color panels. Follow the heroic journeys of Arjuna, Karna, Krishna, Bhishma, and Draupadi across 3 volumes.',
    pages: 240,
    publisher: 'Amar Chitra Katha Pvt. Ltd.',
    publishedYear: 2022,
    isbn: '978-8184820287',
    pickupLocation: 'City Cultural Centre / Central Library foyer',
    rating: 5.0,
    reviewsCount: 84,
    reviews: [
      { reader: 'Aditya V.', rating: 5, comment: 'Pure nostalgia and top quality illustration. Both my kids and I adore it.', date: '6 days ago' }
    ],
    recommendations: ['Panchatantra Illustrated', 'Tales of Birbal', 'Tenali Raman'],
    seller: {
      name: 'Rohan Mehra',
      college: 'Delhi Heritage Book Club',
      department: 'History & Comics',
      rating: 4.92,
      completedTrades: 18,
      verifiedReader: true
    }
  },
  {
    id: 'bmb-nov-09',
    title: 'Wings of Fire: An Autobiography',
    author: 'Dr. A.P.J. Abdul Kalam & Arun Tiwari',
    category: 'biographies',
    categoryName: 'Biographies & Memoirs',
    genre: 'Inspirational Autobiography',
    language: 'English',
    audience: 'General Fiction & Non-Fiction',
    department: 'General Literature',
    semester: 'All Readers',
    subject: 'Biography',
    price: 125,
    originalPrice: 350,
    condition: 'Good Condition',
    listingType: 'Buy / Sell',
    badge: 'National Treasure',
    badgeColor: 'bg-neo-yellow',
    coverImage: '/covers/wings-of-fire.svg',
    synopsis: 'The inspiring story of a boy from Rameswaram who rose to lead India’s space and missile development and became the President of India. A story of humble grit, passion, and scientific vision.',
    pages: 180,
    publisher: 'Universities Press',
    publishedYear: 2020,
    isbn: '978-8173711466',
    pickupLocation: 'Central Library Lawn / Canteen Steps',
    rating: 5.0,
    reviewsCount: 95,
    reviews: [
      { reader: 'Kunal R.', rating: 5, comment: 'Filled me with immense energy and motivation. Every student must read it.', date: '1 week ago' }
    ],
    recommendations: ['Ignited Minds', 'My Experiments with Truth', 'Steve Jobs by Walter Isaacson'],
    seller: {
      name: 'Nikhil R.',
      college: 'Delhi Technological University (DTU)',
      department: 'CSE - Final Year',
      rating: 4.9,
      completedTrades: 22,
      verifiedReader: true
    }
  },
  {
    id: 'bmb-nov-10',
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    category: 'history-politics',
    categoryName: 'History & Non-Fiction',
    genre: 'Anthropology & World History',
    language: 'English',
    audience: 'General Fiction & Non-Fiction',
    department: 'General Literature',
    semester: 'All Readers',
    subject: 'World History',
    price: 230,
    originalPrice: 599,
    condition: 'Good Condition',
    listingType: 'Buy / Sell',
    badge: 'Global Hit',
    badgeColor: 'bg-[#C4B5FD]',
    coverImage: '/covers/sapiens.svg',
    synopsis: 'From the Cognitive Revolution to biotechnology, Sapiens spans the whole of human history, exploring how an insignificant ape became the ruler of planet Earth.',
    pages: 464,
    publisher: 'Vintage Books / Harper',
    publishedYear: 2015,
    isbn: '978-0099590088',
    pickupLocation: 'South Campus Quad / Metro Station Cafe',
    rating: 4.88,
    reviewsCount: 61,
    reviews: [
      { reader: 'Suman Ghosh', rating: 5, comment: 'Changes how you view religion, money, and empires forever.', date: '3 days ago' }
    ],
    recommendations: ['Homo Deus', 'Guns, Germs, and Steel', 'Thinking, Fast and Slow'],
    seller: {
      name: 'Ananya Gupta',
      college: 'Thapar Book Lovers Forum',
      department: 'Non-Fiction Circle',
      rating: 4.95,
      completedTrades: 32,
      verifiedReader: true
    }
  },
  {
    id: 'bmb-nov-11',
    title: 'Panchatantra: Illustrated Moral Fables (Free Community Drop)',
    author: 'Pandit Vishnu Sharma',
    category: 'free-donations',
    categoryName: 'Free Books & Community Drops',
    genre: 'Bedtime Stories & Moral Tales',
    language: 'Hindi',
    audience: 'Kids & Parents',
    department: 'General Literature',
    semester: 'All Readers',
    subject: 'Children Fables',
    price: 0,
    originalPrice: 220,
    condition: 'Good Condition',
    listingType: 'Free Donation',
    badge: 'Free Book Drop',
    badgeColor: 'bg-green-400 text-black',
    coverImage: '/covers/panchatantra.svg',
    synopsis: 'Giving away this classic illustrated storybook completely free to any parent or teacher for young readers. Beautifully printed tales of the Monkey & Crocodile, Tortoise & Birds, and Wise Jackal.',
    pages: 112,
    publisher: 'Children Book Trust',
    publishedYear: 2021,
    isbn: 'FREE-PANCH-2021',
    pickupLocation: 'Children Library Drop Desk / Community Park Gate',
    rating: 4.95,
    reviewsCount: 29,
    reviews: [
      { reader: 'Sunita Mehra', rating: 5, comment: 'Thank you for giving this away! My 6-year-old grandson loves listening to these stories.', date: 'Yesterday' }
    ],
    recommendations: ['Hitopadesha Tales', 'Jataka Tales', 'The Blue Umbrella'],
    seller: {
      name: 'Karthik Subramanian',
      college: 'Community Book Share Foundation',
      department: 'Literacy Drive',
      rating: 5.0,
      completedTrades: 45,
      verifiedReader: true
    }
  },
  {
    id: 'bmb-nov-12',
    title: 'Gitanjali: Song Offerings (Bilingual Edition)',
    author: 'Rabindranath Tagore',
    category: 'poetry',
    categoryName: 'Poetry & Classics',
    genre: 'Classic Poetry & Mysticism',
    language: 'Bengali',
    audience: 'Collectors & Rare',
    department: 'General Literature',
    semester: 'All Readers',
    subject: 'Poetry',
    price: 90,
    originalPrice: 250,
    condition: 'Good Condition',
    listingType: 'Buy / Sell',
    badge: 'Nobel Classic',
    badgeColor: 'bg-[#FED7AA]',
    coverImage: '/covers/gitanjali.svg',
    synopsis: 'The celebrated collection of 103 prose poems for which Tagore was awarded the Nobel Prize in Literature in 1913. Contains original Bengali verse with English translations.',
    pages: 144,
    publisher: 'Sahitya Akademi India',
    publishedYear: 2018,
    isbn: '978-8126046522',
    pickupLocation: 'College Street Book Market / Central Library Steps',
    rating: 5.0,
    reviewsCount: 38,
    reviews: [
      { reader: 'Sourav B.', rating: 5, comment: 'Soulful lines. A treasure to keep by your bedside.', date: '4 days ago' }
    ],
    recommendations: ['The Crescent Moon', 'Sadhana', 'Selected Poems of Rumi'],
    seller: {
      name: 'Tanmay Das',
      college: 'Jadavpur University Literary Guild',
      department: 'Poetry Circle',
      rating: 4.95,
      completedTrades: 40,
      verifiedReader: true
    }
  },
  {
    id: 'bmb-nov-13',
    title: 'Ikigai: The Japanese Secret to a Long Life',
    author: 'Héctor García & Francesc Miralles',
    category: 'spirituality',
    categoryName: 'Spirituality & Philosophy',
    genre: 'Mindfulness & Philosophy',
    language: 'English',
    audience: 'General Fiction & Non-Fiction',
    department: 'General Literature',
    semester: 'All Readers',
    subject: 'Philosophy',
    price: 0,
    originalPrice: 450,
    condition: 'Like New',
    listingType: 'Share / Borrow',
    badge: '30-Day Loan',
    badgeColor: 'bg-blue-300 text-black',
    coverImage: '/covers/ikigai.svg',
    synopsis: 'Available for a 30-day community loan! Discover the Japanese concept of Ikigai (a reason for being) based on the longevity and happiness secrets of the people of Okinawa.',
    pages: 208,
    publisher: 'Hutchinson / Penguin',
    publishedYear: 2017,
    isbn: '978-1786330895',
    pickupLocation: 'Central Library Quiet Zone / Canteen Bench',
    rating: 4.85,
    reviewsCount: 52,
    reviews: [
      { reader: 'Shruti V.', rating: 5, comment: 'Gentle, soothing, and packed with practical wisdom on longevity and purposeful living.', date: '5 days ago' }
    ],
    recommendations: ['The Courage to Be Disliked', 'Wabi Sabi', 'Flow by Mihaly Csikszentmihalyi'],
    seller: {
      name: 'Aditi Sharma',
      college: 'Community Book Lending Club',
      department: 'Mindfulness Readers',
      rating: 4.95,
      completedTrades: 21,
      verifiedReader: true
    }
  },
  {
    id: 'bmb-nov-14',
    title: 'Verity (Thriller & Romance)',
    author: 'Colleen Hoover',
    category: 'romance',
    categoryName: 'Romance & Contemporary',
    genre: 'Romantic Suspense & Thriller',
    language: 'English',
    audience: 'General Fiction & Non-Fiction',
    department: 'General Literature',
    semester: 'All Readers',
    subject: 'Fiction',
    price: 165,
    originalPrice: 499,
    condition: 'Like New',
    listingType: 'Buy / Sell',
    badge: 'BookTok Trend',
    badgeColor: 'bg-[#FCA5A5]',
    coverImage: '/covers/verity.svg',
    synopsis: 'Lowen Ashleigh is a struggling writer on the brink of financial ruin when she accepts the job offer of a lifetime: completing the remaining books of a successful series after the author was injured.',
    pages: 336,
    publisher: 'Sphere / Grand Central',
    publishedYear: 2021,
    isbn: '978-1408726600',
    pickupLocation: 'Indiranagar Cafe / Metro Exit 3',
    rating: 4.8,
    reviewsCount: 67,
    reviews: [
      { reader: 'Rhea D.', rating: 5, comment: 'Dark, twisted, and impossible to put down. Team Manuscript or Team Letter?!', date: '2 days ago' }
    ],
    recommendations: ['The Silent Patient', 'It Ends with Us', 'Layla'],
    seller: {
      name: 'Sneha Patel',
      college: 'Anna University Readers Society',
      department: 'Fiction Guild',
      rating: 5.0,
      completedTrades: 28,
      verifiedReader: true
    }
  },
  {
    id: 'bmb-nov-15',
    title: '1984 (Collector’s Hardbound Edition)',
    author: 'George Orwell',
    category: 'fiction',
    categoryName: 'Fiction & Literature',
    genre: 'Dystopian Classic',
    language: 'English',
    audience: 'General Fiction & Non-Fiction',
    department: 'General Literature',
    semester: 'All Readers',
    subject: 'Classics',
    price: 110,
    originalPrice: 350,
    condition: 'Good Condition',
    listingType: 'Buy / Sell',
    badge: 'Literary Classic',
    badgeColor: 'bg-zinc-200 text-black',
    coverImage: '/covers/nineteen-eighty-four.svg',
    synopsis: 'Winston Smith toes the Party line, rewriting history to satisfy the Ministry of Truth. With every lie he writes, he grows to hate the Party that yearns for power for its own sake.',
    pages: 328,
    publisher: 'Secker & Warburg / Penguin',
    publishedYear: 2019,
    isbn: '978-0141036144',
    pickupLocation: 'Central Library Steps / Table 8',
    rating: 4.95,
    reviewsCount: 89,
    reviews: [
      { reader: 'Pranav M.', rating: 5, comment: 'More relevant today than ever. A masterpiece of political fiction.', date: '1 week ago' }
    ],
    recommendations: ['Animal Farm', 'Brave New World', 'Fahrenheit 451'],
    seller: {
      name: 'Pooja Nair',
      college: 'VIT Readers Club',
      department: 'Literature Forum',
      rating: 5.0,
      completedTrades: 35,
      verifiedReader: true
    }
  },

  // --- ACADEMIC & COLLEGE TEXTBOOKS & TOPPER NOTES ---
  {
    id: 'bmb-01',
    title: 'Database System Concepts (7th Edition)',
    author: 'Abraham Silberschatz, Henry Korth, S. Sudarshan',
    category: 'engineering-textbooks',
    categoryName: 'Engineering Textbooks',
    genre: 'Computer Science Core',
    language: 'English',
    audience: 'College & Students',
    department: 'Computer Science & Engg',
    semester: 'Semester 4',
    year: '2nd Year',
    subject: 'DBMS',
    price: 320,
    originalPrice: 850,
    condition: 'Good Condition',
    listingType: 'Buy / Sell',
    badge: 'Core Syllabus',
    badgeColor: 'bg-neo-yellow',
    coverImage: '/covers/database-system-concepts.svg',
    synopsis: 'Standard textbook for Relational Model, SQL queries, Normalization (1NF to BCNF), Transaction Processing, and ACID properties. Clean pages with minimal pencil highlights in chapter 3.',
    pages: 1376,
    publisher: 'McGraw Hill Education (India)',
    publishedYear: 2020,
    isbn: '978-9390113187',
    pickupLocation: 'Campus Handover: Central Library / Canteen',
    rating: 4.9,
    reviewsCount: 31,
    reviews: [
      { reader: 'Aditya S.', rating: 5, comment: 'The go-to bible for DBMS concepts. Saved me in my university semester exam!', date: '2 weeks ago' }
    ],
    recommendations: ['Operating System Concepts', 'Introduction to Algorithms (CLRS)', 'Computer Networks (Tanenbaum)'],
    seller: {
      name: 'Aman Verma',
      college: 'Delhi Technological University (DTU)',
      department: 'CSE - 3rd Year',
      rating: 4.9,
      completedTrades: 14,
      verifiedStudent: true
    }
  },
  {
    id: 'bmb-02',
    title: 'Operating Systems: Handwritten Topper Notes (Complete)',
    author: 'Sneha Patel (Batch Rank 2)',
    category: 'handwritten-notes',
    categoryName: 'Handwritten Study Notes',
    genre: 'Topper Notes & Cheatsheet',
    language: 'English',
    audience: 'College & Students',
    department: 'Computer Science & Engg',
    semester: 'Semester 5',
    year: '3rd Year',
    subject: 'Operating Systems',
    price: 120,
    originalPrice: 250,
    condition: 'Photocopy / Spiral Bound',
    listingType: 'Buy / Sell',
    badge: 'Topper Notes',
    badgeColor: 'bg-neo-mint',
    coverImage: '/covers/operating-systems-notes.svg',
    synopsis: 'Neatly organized handwritten lecture notes covering CPU Scheduling algorithms, Semaphore & Mutex problems, Banker algorithm examples, Paging & Segmentation diagrams, and Disk Scheduling.',
    pages: 148,
    publisher: 'Self-Compiled Spiral Bound',
    publishedYear: 2025,
    isbn: 'NOTES-OS-SEM5-2025',
    pickupLocation: 'Hostel Block B / Department Reading Room',
    rating: 5.0,
    reviewsCount: 28,
    reviews: [
      { reader: 'Rahul M.', rating: 5, comment: 'Her diagrams for paging and virtual memory are 10x clearer than textbook explanations.', date: '3 days ago' }
    ],
    recommendations: ['DBMS Handwritten Notes', 'Compiler Design Notes', 'GATE CSE Topicwise'],
    seller: {
      name: 'Sneha Patel',
      college: 'College of Engineering, Guindy (Anna Univ)',
      department: 'CSE - Final Year',
      rating: 5.0,
      completedTrades: 28,
      verifiedStudent: true
    }
  },
  {
    id: 'bmb-03',
    title: 'Higher Engineering Mathematics (44th Ed.)',
    author: 'Dr. B.S. Grewal',
    category: 'engineering-textbooks',
    categoryName: 'Engineering Textbooks',
    genre: 'Mathematics & Calculus',
    language: 'English',
    audience: 'College & Students',
    department: 'Basic Sciences (1st Year)',
    semester: 'Semester 1',
    year: '1st Year',
    subject: 'Engineering Mathematics',
    price: 350,
    originalPrice: 950,
    condition: 'Good Condition',
    listingType: 'Buy / Sell',
    badge: 'Essential 1st Year',
    badgeColor: 'bg-neo-yellow',
    coverImage: '/covers/higher-engineering-mathematics.svg',
    synopsis: 'The bible for Indian engineering mathematics. Covers Matrices, Differential Calculus, Fourier Series, Laplace Transforms, and Complex Variables. Binding intact, zero missing pages.',
    pages: 1315,
    publisher: 'Khanna Publishers',
    publishedYear: 2021,
    isbn: '978-8193328491',
    pickupLocation: 'Main Gate Canteen / 1st Year Academic Block',
    rating: 4.8,
    reviewsCount: 19,
    reviews: [
      { reader: 'Devika P.', rating: 5, comment: 'Crucial for clearing Sem 1 and Sem 2 maths with distinction.', date: '1 month ago' }
    ],
    recommendations: ['Thomas Calculus', 'Advanced Engg Maths (Kreyszig)', 'Basic Electrical Engineering'],
    seller: {
      name: 'Rohan Mehra',
      college: 'IIT Roorkee',
      department: 'Mechanical - 2nd Year',
      rating: 4.8,
      completedTrades: 8,
      verifiedStudent: true
    }
  },
  {
    id: 'bmb-04',
    title: 'Data Structures & Algorithms in C++ Lab Manual',
    author: 'Department Lab Faculty & Student Committee',
    category: 'lab-manuals',
    categoryName: 'Lab Manuals & Records',
    genre: 'Practical Lab Manual',
    language: 'English',
    audience: 'College & Students',
    department: 'Computer Science & Engg',
    semester: 'Semester 3',
    year: '2nd Year',
    subject: 'Data Structures Lab',
    price: 80,
    originalPrice: 180,
    condition: 'Photocopy / Spiral Bound',
    listingType: 'Buy / Sell',
    badge: 'Verified Code',
    badgeColor: 'bg-neo-pink text-white',
    coverImage: '/covers/dsa-cpp-lab-manual.svg',
    synopsis: 'Contains 24 verified practical experiments with C++ source codes, sample output screenshots, time complexity analysis, and Viva-Voce questions with model answers.',
    pages: 92,
    publisher: 'Campus Academic Print Cell',
    publishedYear: 2024,
    isbn: 'LAB-CS303-2024',
    pickupLocation: 'CS Department Computing Lab 2',
    rating: 4.9,
    reviewsCount: 22,
    reviews: [
      { reader: 'Chirag S.', rating: 5, comment: 'Exact viva questions that the external examiner asked!', date: '2 weeks ago' }
    ],
    recommendations: ['CLRS Algorithms', 'Python for Data Science Lab', 'Object Oriented Programming Lab'],
    seller: {
      name: 'Vikram Iyer',
      college: 'RV College of Engineering (RVCE)',
      department: 'CSE - 3rd Year',
      rating: 4.9,
      completedTrades: 19,
      verifiedStudent: true
    }
  },
  {
    id: 'bmb-05',
    title: 'University Solved Previous-Year Papers (2018 - 2024)',
    author: 'Exam Prep Forum',
    category: 'pyq-papers',
    categoryName: 'Previous-Year Question Papers',
    genre: 'University Exam PYQs',
    language: 'English',
    audience: 'College & Students',
    department: 'Information Technology',
    semester: 'Semester 6',
    year: '3rd Year',
    subject: 'Computer Networks',
    price: 150,
    originalPrice: 350,
    condition: 'Good Condition',
    listingType: 'Buy / Sell',
    badge: 'Solved Answers',
    badgeColor: 'bg-neo-mint',
    coverImage: '/covers/university-pyq-papers.svg',
    synopsis: 'Compilation of last 7 years semester question papers with step-by-step solved numericals on Subnetting, Dijkstra Routing, CRC Checksum, and TCP congestion control diagrams.',
    pages: 180,
    publisher: 'Student Union Reprints',
    publishedYear: 2024,
    isbn: 'PYQ-CN-2024',
    pickupLocation: 'Central Library Photocopy Counter',
    rating: 4.95,
    reviewsCount: 32,
    reviews: [
      { reader: 'Pratik B.', rating: 5, comment: 'Over 65% of questions in yesterday’s exam were identical to this set!', date: '3 days ago' }
    ],
    recommendations: ['Operating Systems Notes', 'Web Tech Lab Manual', 'Cloud Computing Solved Papers'],
    seller: {
      name: 'Ananya Gupta',
      college: 'Thapar Institute of Engg & Tech',
      department: 'IT - Final Year',
      rating: 4.95,
      completedTrades: 32,
      verifiedStudent: true
    }
  },
  {
    id: 'bmb-06',
    title: 'Signals and Systems (Free Senior Donation)',
    author: 'Alan V. Oppenheim & Alan S. Willsky',
    category: 'free-donations',
    categoryName: 'Free Books & Community Drops',
    genre: 'Electronics Core',
    language: 'English',
    audience: 'College & Students',
    department: 'Electronics & Communication',
    semester: 'Semester 4',
    year: '2nd Year',
    subject: 'Signals & Systems',
    price: 0,
    originalPrice: 799,
    condition: 'Good Condition',
    listingType: 'Free Donation',
    badge: '100% FREE',
    badgeColor: 'bg-green-400 text-black',
    coverImage: '/covers/signals-and-systems.svg',
    synopsis: 'Senior passing it down for free to any junior who needs it! Indian economy print. Softcover has some tape on spine but all pages, formulas, and Z-transform chapters are completely intact.',
    pages: 944,
    publisher: 'Pearson Education India',
    publishedYear: 2019,
    isbn: '978-9332550230',
    pickupLocation: 'ECE Department Corridor / Student Common Area',
    rating: 5.0,
    reviewsCount: 45,
    reviews: [
      { reader: 'Rajesh G.', rating: 5, comment: 'Thank you Karthik bro for saving me ₹800!', date: '5 days ago' }
    ],
    recommendations: ['Digital Signal Processing (Proakis)', 'Microprocessors 8086 Notes', 'Basic Electrical Engg'],
    seller: {
      name: 'Karthik Subramanian',
      college: 'PSG College of Technology',
      department: 'ECE - Alumnus / Final Year',
      rating: 5.0,
      completedTrades: 45,
      verifiedStudent: true
    }
  },
  {
    id: 'bmb-07',
    title: 'GATE 2026: Computer Science & IT Chapter-Wise Solved',
    author: 'Made Easy Publications Editorial Board',
    category: 'exam-prep',
    categoryName: 'Competitive Exam Prep',
    genre: 'GATE & Competitive Exams',
    language: 'English',
    audience: 'College & Students',
    department: 'Computer Science & Engg',
    semester: 'Semester 7',
    year: '4th Year',
    subject: 'GATE CSE Prep',
    price: 450,
    originalPrice: 1100,
    condition: 'Like New',
    listingType: 'Buy / Sell',
    badge: 'GATE Prep',
    badgeColor: 'bg-neo-yellow',
    coverImage: '/covers/gate-cse-solved.svg',
    synopsis: 'Includes 34 years topic-wise solved questions (1992 to 2025) with detailed explanations for Theory of Computation, Algorithms, Compiler, COA, and Aptitude. Clean pages, no scribbling.',
    pages: 1120,
    publisher: 'Made Easy Publications',
    publishedYear: 2025,
    isbn: '978-9391067891',
    pickupLocation: 'Hostel 7 Study Room / Tech Gate',
    rating: 4.9,
    reviewsCount: 25,
    reviews: [
      { reader: 'Saurabh T.', rating: 5, comment: 'Best compilation for GATE aspirants. Crisp solutions.', date: '1 week ago' }
    ],
    recommendations: ['CLRS Algorithms', 'Korth DBMS', 'Galvin Operating Systems'],
    seller: {
      name: 'Deepak Joshi',
      college: 'NIT Trichy',
      department: 'CSE - Final Year',
      rating: 4.9,
      completedTrades: 12,
      verifiedStudent: true
    }
  },
  {
    id: 'bmb-08',
    title: 'Digital Logic and Computer Design (Exam Borrow)',
    author: 'M. Morris Mano',
    category: 'engineering-textbooks',
    categoryName: 'Engineering Textbooks',
    genre: 'Digital Circuits',
    language: 'English',
    audience: 'College & Students',
    department: 'Electronics & Communication',
    semester: 'Semester 3',
    year: '2nd Year',
    subject: 'Digital Electronics',
    price: 0,
    originalPrice: 650,
    condition: 'Good Condition',
    listingType: 'Share / Borrow',
    badge: '14-Day Borrow',
    badgeColor: 'bg-blue-300 text-black',
    coverImage: '/covers/digital-logic-morris-mano.svg',
    synopsis: 'Available for peer sharing! Ideal for midterm exam prep. You can borrow this book for up to 14 days and return it after your exams. Covers Boolean algebra, K-maps, Flip-flops, and counters.',
    pages: 544,
    publisher: 'Pearson India',
    publishedYear: 2018,
    isbn: '978-9332542525',
    pickupLocation: 'Central Library Reading Hall (Table 14)',
    rating: 4.95,
    reviewsCount: 21,
    reviews: [
      { reader: 'Varun K.', rating: 5, comment: 'Generous senior! Borrowed it for 10 days and passed my lab exam.', date: '2 weeks ago' }
    ],
    recommendations: ['Microprocessors 8086 Notes', 'Computer Organization (Stallings)', 'Signals & Systems'],
    seller: {
      name: 'Aditi Sharma',
      college: 'Jadavpur University',
      department: 'ETCE - 3rd Year',
      rating: 4.95,
      completedTrades: 21,
      verifiedStudent: true
    }
  },
  {
    id: 'bmb-13',
    title: 'Introduction to Algorithms (CLRS 3rd Edition)',
    author: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein',
    category: 'engineering-textbooks',
    categoryName: 'Engineering Textbooks',
    genre: 'Algorithms & Data Structures',
    language: 'English',
    audience: 'College & Students',
    department: 'Computer Science & Engg',
    semester: 'Semester 3',
    year: '2nd Year',
    subject: 'Data Structures & Algorithms',
    price: 420,
    originalPrice: 1250,
    condition: 'Good Condition',
    listingType: 'Buy / Sell',
    badge: 'Core Reference',
    badgeColor: 'bg-neo-yellow',
    coverImage: '/covers/clrs-algorithms.svg',
    synopsis: 'The fundamental textbook for algorithms, dynamic programming, greedy methods, graph algorithms (BFS/DFS, Dijkstra, Kruskal), and NP-completeness proofs. Very clean copy.',
    pages: 1312,
    publisher: 'PHI Learning / MIT Press',
    publishedYear: 2021,
    isbn: '978-8120340077',
    pickupLocation: 'CS Department Computing Lab / Canteen',
    rating: 4.92,
    reviewsCount: 38,
    reviews: [
      { reader: 'Ashwin S.', rating: 5, comment: 'The gold standard. Hardcover in great condition.', date: '3 days ago' }
    ],
    recommendations: ['Algorithm Design (Kleinberg)', 'Database System Concepts', 'Operating Systems Notes'],
    seller: {
      name: 'Nikhil R.',
      college: 'Delhi Technological University (DTU)',
      department: 'CSE - 4th Year',
      rating: 4.92,
      completedTrades: 22,
      verifiedStudent: true
    }
  },
  {
    id: 'bmb-17',
    title: 'Compiler Design & Lex/Yacc Topper Notebook',
    author: 'Divya Krishnan (Semester Rank 1)',
    category: 'handwritten-notes',
    categoryName: 'Handwritten Study Notes',
    genre: 'Compiler & Parsing Notes',
    language: 'English',
    audience: 'College & Students',
    department: 'Computer Science & Engg',
    semester: 'Semester 6',
    year: '3rd Year',
    subject: 'Compiler Design',
    price: 95,
    originalPrice: 200,
    condition: 'Photocopy / Spiral Bound',
    listingType: 'Buy / Sell',
    badge: 'Topper Notes',
    badgeColor: 'bg-neo-yellow',
    coverImage: '/covers/compiler-design-notes.svg',
    synopsis: 'Neat handwritten notes on Lexical analysis, Top-Down & Bottom-Up parsing (LL(1), SLR, CLR, LALR tables), Syntax Directed Definitions, and Three Address Code generation.',
    pages: 122,
    publisher: 'Self-Compiled Spiral Bound',
    publishedYear: 2025,
    isbn: 'NOTES-CD-SEM6',
    pickupLocation: 'Hostel 3 Reading Room / Library Steps',
    rating: 4.97,
    reviewsCount: 30,
    reviews: [
      { reader: 'Aakash M.', rating: 5, comment: 'Clear step-by-step LALR parsing table derivations. Helped me ace my midterms!', date: '1 week ago' }
    ],
    recommendations: ['Theory of Computation Notes', 'Operating Systems Notes', 'GATE Solved Papers'],
    seller: {
      name: 'Divya Krishnan',
      college: 'College of Engineering, Guindy',
      department: 'CSE - Final Year',
      rating: 4.97,
      completedTrades: 30,
      verifiedStudent: true
    }
  }
];

// Alias for general book marketplace
export const INITIAL_BOOKS = INITIAL_STUDENT_ITEMS;

export const INITIAL_USER_ORDERS = [
  {
    id: 'ORD-IN-2026-881',
    bookTitle: 'The Midnight Library',
    author: 'Matt Haig',
    type: 'Purchase Request',
    amount: 180,
    sellerName: 'Priya Kapoor',
    sellerContact: '+91 98765-XXXXX',
    status: 'Meetup Scheduled',
    statusColor: 'bg-neo-yellow text-black',
    requestedOn: 'Today, 10:15 AM',
    meetupLocation: 'Connaught Place Coffee House',
    meetupTime: 'Today at 5:00 PM',
    notes: 'Please bring exact cash (₹180) or UPI on spot after physical inspection of pages.'
  },
  {
    id: 'ORD-IN-2026-742',
    bookTitle: 'Digital Logic & Computer Design (Mano)',
    author: 'M. Morris Mano',
    type: '14-Day Borrow',
    amount: 0,
    sellerName: 'Aditi Sharma',
    sellerContact: '+91 98231-XXXXX',
    status: 'Book Handed Over',
    statusColor: 'bg-neo-mint text-black',
    requestedOn: 'Yesterday, 3:45 PM',
    meetupLocation: 'Central Library Reading Hall',
    meetupTime: 'Collected on 23 Oct',
    notes: 'Due for return in 12 days (05 Nov). Contact Aditi for extension if required.'
  },
  {
    id: 'ORD-IN-2026-619',
    bookTitle: 'Signals & Systems (Oppenheim)',
    author: 'Alan V. Oppenheim',
    type: 'Free Senior Donation',
    amount: 0,
    sellerName: 'Karthik Subramanian',
    sellerContact: '+91 97120-XXXXX',
    status: 'Completed',
    statusColor: 'bg-white text-zinc-800',
    requestedOn: '21 Oct, 11:20 AM',
    meetupLocation: 'ECE Department Corridor',
    meetupTime: 'Collected',
    notes: 'Successfully received from senior. Enjoy your semester prep!'
  }
];

export const INITIAL_USER_LISTINGS = [
  {
    id: 'LIST-MY-01',
    title: 'Atomic Habits: Tiny Changes, Remarkable Results',
    author: 'James Clear',
    subject: 'Self-Growth & Habits',
    category: 'self-help',
    department: 'General Literature',
    semester: 'All Readers',
    price: 190,
    type: 'Buy / Sell',
    condition: 'Like New',
    status: 'Active',
    views: 114,
    enquiries: 8
  },
  {
    id: 'LIST-MY-02',
    title: 'Computer Organization and Architecture (10th Ed)',
    author: 'William Stallings',
    subject: 'COA',
    category: 'engineering-textbooks',
    department: 'Computer Science & Engg',
    semester: 'Semester 4',
    price: 280,
    type: 'Buy / Sell',
    condition: 'Good Condition',
    status: 'Active',
    views: 42,
    enquiries: 3
  },
  {
    id: 'LIST-MY-03',
    title: 'Python for Data Science - Handwritten Lab Manual',
    author: 'Self-Prepared',
    subject: 'Python Lab',
    category: 'lab-manuals',
    department: 'AI & Data Science',
    semester: 'Semester 3',
    price: 90,
    type: 'Buy / Sell',
    condition: 'Photocopy / Spiral Bound',
    status: 'Active',
    views: 65,
    enquiries: 5
  },
  {
    id: 'LIST-MY-04',
    title: 'Panchatantra: Illustrated Moral Fables for Kids',
    author: 'Pandit Vishnu Sharma',
    subject: 'Moral Stories',
    category: 'children-books',
    department: 'General Literature',
    semester: 'All Readers',
    price: 0,
    type: 'Free Donation',
    condition: 'Good Condition',
    status: 'Reserved',
    views: 89,
    enquiries: 6
  }
];

export const INITIAL_PEER_MESSAGES = [
  {
    id: 'conv-01',
    peerName: 'Priya Kapoor',
    peerRole: 'South Delhi Readers Circle',
    peerAvatar: 'PK',
    bookTitle: 'The Midnight Library',
    lastMessage: 'Sure Rahul! I will bring the book to the Coffee House near Exit 2 at 5:00 PM.',
    lastTime: '11:42 AM',
    unread: false,
    messages: [
      {
        id: 'm1',
        sender: 'user',
        text: 'Hi Priya, is The Midnight Library still available? Are the cover and pages in clean condition?',
        time: '10:15 AM'
      },
      {
        id: 'm2',
        sender: 'peer',
        text: 'Hey Rahul! Yes, it is virtually brand new. No marks, bent corners, or missing pages.',
        time: '10:22 AM'
      },
      {
        id: 'm3',
        sender: 'user',
        text: 'Awesome! Can we meet near Connaught Place Coffee House around 5:00 PM today?',
        time: '11:30 AM'
      },
      {
        id: 'm4',
        sender: 'peer',
        text: 'Sure Rahul! I will bring the book to the Coffee House near Exit 2 at 5:00 PM.',
        time: '11:42 AM'
      }
    ]
  },
  {
    id: 'conv-02',
    peerName: 'Sneha Patel',
    peerRole: 'Anna Univ • CSE Rank 2',
    peerAvatar: 'SP',
    bookTitle: 'Operating Systems Handwritten Topper Notes',
    lastMessage: 'Yes, it includes solved numericals for Banker algorithm and Page replacement!',
    lastTime: 'Yesterday',
    unread: true,
    messages: [
      {
        id: 'm21',
        sender: 'user',
        text: 'Hello Sneha, does this spiral copy include the Semaphore synchronization code problems?',
        time: 'Yesterday, 2:10 PM'
      },
      {
        id: 'm22',
        sender: 'peer',
        text: 'Yes, it includes solved numericals for Banker algorithm and Page replacement!',
        time: 'Yesterday, 2:35 PM'
      }
    ]
  },
  {
    id: 'conv-03',
    peerName: 'Kabir Verma',
    peerRole: 'Koramangala Manga & Comics Circle',
    peerAvatar: 'KV',
    bookTitle: 'Attack on Titan Vol. 1',
    lastMessage: 'I also have Volume 2 if you want to bundle both for ₹400!',
    lastTime: '22 Oct',
    unread: false,
    messages: [
      {
        id: 'm31',
        sender: 'peer',
        text: 'I also have Volume 2 if you want to bundle both for ₹400!',
        time: '22 Oct, 5:10 PM'
      }
    ]
  }
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Meetup Confirmed',
    message: 'Priya Kapoor accepted your handover request for "The Midnight Library" today at 5:00 PM.',
    time: '15m ago',
    read: false,
    type: 'order'
  },
  {
    id: 'notif-2',
    title: 'New Enquiry on your Listing',
    message: 'Siddharth sent an enquiry regarding "Atomic Habits".',
    time: '1h ago',
    read: false,
    type: 'message'
  },
  {
    id: 'notif-3',
    title: 'Community Book Drop',
    message: 'Fellow readers just uploaded 14 new Fiction & Manga titles in your area!',
    time: '3h ago',
    read: true,
    type: 'system'
  }
];
