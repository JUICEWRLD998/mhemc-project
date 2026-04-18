export const schoolData = {
  name: 'MHEMC',
  tagline: 'Empowering Tomorrow\'s Leaders Today',
  description: 'A premier educational institution dedicated to fostering academic excellence, character development, and holistic growth.',
  phone: '+1 (555) 123-4567',
  email: 'info@brightfuture.edu',
  whatsapp: '2348166212274',
  address: '123 Education Lane, Knowledge City, KC 12345',
  motto: 'Excellence, Integrity, Innovation',
};

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Academics', href: '/academics' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'News', href: '/news' },
  { label: 'Staff', href: '/staff' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];

export const aboutSection = {
  mission: 'To provide world-class education that develops critical thinkers and responsible global citizens.',
  vision: 'To be the leading educational institution recognized for academic excellence and character development.',
  values: [
    { title: 'Excellence', description: 'Pursuit of the highest standards in all endeavors' },
    { title: 'Integrity', description: 'Honesty and strong moral principles in all actions' },
    { title: 'Innovation', description: 'Creative thinking and continuous improvement' },
    { title: 'Community', description: 'Collaboration and mutual support among all stakeholders' },
  ],
};

export const academicPrograms = [
  {
    id: 1,
    name: 'Primary School (Grades 1-5)',
    description: 'Foundation building with focus on core academics, creativity, and social development.',
    subjects: ['Mathematics', 'English', 'Science', 'Social Studies', 'Arts', 'Physical Education', 'Computer Science'],
  },
  {
    id: 2,
    name: 'Middle School (Grades 6-8)',
    description: 'Intermediate education emphasizing critical thinking and subject specialization.',
    subjects: ['Mathematics', 'English', 'Science', 'History', 'Geography', 'Languages', 'Arts', 'Technology', 'Sports'],
  },
  {
    id: 3,
    name: 'High School (Grades 9-12)',
    description: 'Advanced curriculum with specialized tracks for science, commerce, and humanities.',
    subjects: ['Advanced Mathematics', 'Physics', 'Chemistry', 'Biology', 'Economics', 'Literature', 'History', 'Philosophy'],
  },
];

export const admissionsInfo = {
  ageRequirements: {
    primary: 'Age 5-6 for Grade 1',
    middle: 'Age 11-12 for Grade 6',
    high: 'Age 14-15 for Grade 9',
  },
  process: [
    { step: 1, title: 'Application', description: 'Submit completed application form online or in person' },
    { step: 2, title: 'Entrance Assessment', description: 'Participate in academic assessment and interview' },
    { step: 3, title: 'Document Verification', description: 'Submit required academic and personal documents' },
    { step: 4, title: 'Admission Decision', description: 'Receive admission decision within 2-3 weeks' },
  ],
  fees: [
    { level: 'Primary School', annual: '$5,000', monthly: '$450' },
    { level: 'Middle School', annual: '$6,500', monthly: '$550' },
    { level: 'High School', annual: '$8,000', monthly: '$700' },
  ],
};

export const staffMembers = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    role: 'Principal',
    image: '/staff/principal.jpg',
    bio: 'Ph.D. in Education with 20+ years of experience in school administration',
  },
  {
    id: 2,
    name: 'Mr. James Wilson',
    role: 'Vice Principal',
    image: '/staff/vp.jpg',
    bio: 'Master\'s degree in Educational Leadership, specialized in curriculum development',
  },
  {
    id: 3,
    name: 'Ms. Emily Davis',
    role: 'Head of Mathematics',
    image: '/staff/math.jpg',
    bio: 'B.Sc. Mathematics, certified educator with passion for problem-solving',
  },
  {
    id: 4,
    name: 'Mr. Robert Brown',
    role: 'Head of Science',
    image: '/staff/science.jpg',
    bio: 'M.Sc. Physics, dedicated to hands-on learning and laboratory excellence',
  },
  {
    id: 5,
    name: 'Ms. Lisa Anderson',
    role: 'Head of Languages',
    image: '/staff/lang.jpg',
    bio: 'M.A. Literature, fluent in 5 languages, promotes cultural exchange',
  },
  {
    id: 6,
    name: 'Mr. David Martinez',
    role: 'Sports Director',
    image: '/staff/sports.jpg',
    bio: 'Professional athlete and certified coach promoting fitness and teamwork',
  },
];

export const news = [
  {
    id: 1,
    title: 'Annual Science Fair Success',
    date: 'March 15, 2024',
    excerpt: 'Our students showcased innovative projects in the annual science fair, winning regional recognition.',
    image: '/news/science-fair.jpg',
  },
  {
    id: 2,
    title: 'New STEM Lab Inauguration',
    date: 'March 10, 2024',
    excerpt: 'MHEMC inaugurated state-of-the-art STEM laboratory with cutting-edge equipment.',
    image: '/news/stem-lab.jpg',
  },
  {
    id: 3,
    title: 'Inter-School Sports Tournament',
    date: 'March 5, 2024',
    excerpt: 'Our athletes secured first place in the regional inter-school sports championship.',
    image: '/news/sports.jpg',
  },
  {
    id: 4,
    title: 'Cultural Exchange Program Launch',
    date: 'February 28, 2024',
    excerpt: 'Students participate in international cultural exchange program with partner schools.',
    image: '/news/culture.jpg',
  },
  {
    id: 5,
    title: 'Merit Scholarship Awards',
    date: 'February 20, 2024',
    excerpt: 'MHEMC awards scholarships to 25 deserving students for academic excellence.',
    image: '/news/awards.jpg',
  },
  {
    id: 6,
    title: 'Environmental Initiative Week',
    date: 'February 15, 2024',
    excerpt: 'Campus-wide initiative promoting sustainability and environmental consciousness.',
    image: '/news/environment.jpg',
  },
];

export const gallery = {
  categories: [
    {
      id: 1,
      name: 'Campus',
      images: [
        { src: '/gallery/campus-1.jpg', alt: 'Main building' },
        { src: '/gallery/campus-2.jpg', alt: 'Sports field' },
        { src: '/gallery/campus-3.jpg', alt: 'Library' },
      ],
    },
    {
      id: 2,
      name: 'Events',
      images: [
        { src: '/gallery/event-1.jpg', alt: 'Annual day celebration' },
        { src: '/gallery/event-2.jpg', alt: 'Science fair' },
        { src: '/gallery/event-3.jpg', alt: 'Sports day' },
      ],
    },
    {
      id: 3,
      name: 'Classrooms',
      images: [
        { src: '/gallery/class-1.jpg', alt: 'Modern classroom' },
        { src: '/gallery/class-2.jpg', alt: 'Laboratory' },
        { src: '/gallery/class-3.jpg', alt: 'Computer lab' },
      ],
    },
  ],
};

export const footerLinks = {
  quick: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Academics', href: '/academics' },
    { label: 'Admissions', href: '/admissions' },
  ],
  resources: [
    { label: 'News & Events', href: '/news' },
    { label: 'Staff Directory', href: '/staff' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact Us', href: '/contact' },
  ],
  social: [
    { name: 'Facebook', url: 'https://facebook.com' },
    { name: 'Twitter', url: 'https://twitter.com' },
    { name: 'Instagram', url: 'https://instagram.com' },
    { name: 'LinkedIn', url: 'https://linkedin.com' },
  ],
};
