export interface SocialLink {
  label: string;
  url: string;
  icon: 'github' | 'linkedin';
}

export interface ExperienceItem {
  period: string;
  title: string;
  organization: string;
  location?: string;
  description: string;
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  image: string;
  highlights: string[];
  tech: string[];
  url?: string;
  category: 'professional' | 'personal';
}

export const PORTFOLIO = {
  profile: {
    name: 'Sarath Chandran',
    title: 'Junior Developer',
    location: 'Chennai, India',
    phone: '7588851848',
    email: 'sarathchandran.dev@gmail.com',
    image: 'IMG_20241003_104039.jpg',
    resumePdf: 'SarathChandranDeveloper_Resume.pdf',
    bio: `I'm a Junior Developer at Orange Office Technologies in Chennai, building web applications with Angular and Node.js. After completing full-stack training at Brototype, I've spent the past year shipping features, collaborating with teams, and growing as a developer. I enjoy clean UI, reliable APIs, and turning ideas into products users love.`,
    heroTagline: "Here's who I am & what I do",
  },
  socials: [
    { label: 'GitHub', url: 'https://github.com/sarath-c-dev', icon: 'github' as const },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/sarath-chandran', icon: 'linkedin' as const },
  ],
  experience: [
    {
      period: 'Nov 2024 – Present',
      title: 'Junior Developer',
      organization: 'Orange Office Technologies',
      location: 'Chennai',
      description:
        'Developing and maintaining web applications, collaborating on feature delivery, code reviews, and production deployments.',
    },
    {
      period: '2023 – 2024',
      title: 'Full Stack Developer (Trainee)',
      organization: 'Brototype',
      location: 'Ernakulam',
      description:
        'Intensive full-stack program covering Angular, Node.js, databases, and real-world capstone projects.',
    },
  ],
  education: [
    {
      period: '2018 – 2022',
      degree: 'B.E. Mechanical Engineering',
      institution: 'St. Joseph College of Engineering and Technology',
    },
    {
      period: '2023 – 2024',
      degree: 'Full Stack Developer',
      institution: 'Brototype, Ernakulam',
    },
  ],
  skills: [
    {
      category: 'Frontend',
      items: ['Angular', 'TypeScript', 'JavaScript', 'RxJS', 'NgRx', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap'],
    },
    {
      category: 'Backend',
      items: ['Node.js', 'Express', 'REST APIs', 'JWT', 'Socket.io', 'EJS'],
    },
    {
      category: 'Database & Tools',
      items: ['MongoDB', 'MySQL', 'Git', 'Postman', 'VS Code', 'Figma', 'AWS EC2', 'Vercel', 'Netlify'],
    },
    {
      category: 'Integrations',
      items: ['Razorpay', 'Cloudinary', 'Zego Cloud', 'Google reCAPTCHA', 'Chart.js'],
    },
  ] as SkillGroup[],
  projects: {
    professional: [
      {
        id: 'enterprise-web',
        name: 'Enterprise Web Application',
        tagline: 'Internal business platform at Orange Office Technologies',
        image: 'ecommerce-4849055_1280.jpg',
        highlights: [
          'Built and maintained Angular modules for core business workflows.',
          'Integrated REST APIs and improved form validation and UX.',
          'Collaborated with team on deployments and bug fixes.',
        ],
        tech: ['Angular', 'TypeScript', 'REST API', 'Node.js'],
        category: 'professional' as const,
      },
      {
        id: 'client-dashboard',
        name: 'Client Dashboard',
        tagline: 'Analytics and management interface for operations team',
        image: 'india-2575354_1280.jpg',
        highlights: [
          'Developed reusable UI components and data tables.',
          'Worked on role-based views and responsive layouts.',
          'Participated in sprint planning and code reviews.',
        ],
        tech: ['Angular', 'JavaScript', 'CSS', 'Chart.js'],
        category: 'professional' as const,
      },
    ],
    personal: [
      {
        id: 'trainiac',
        name: 'Trainiac',
        tagline: 'Online fitness trainer assistance platform',
        image: 'india-2575354_1280.jpg',
        highlights: [
          'Manage client workouts and guidance via video calls.',
          'Razorpay and Google reCAPTCHA integration.',
          'Built with Angular, MongoDB, and Node.js.',
        ],
        tech: ['Angular', 'MongoDB', 'Node.js', 'Razorpay'],
        url: 'https://trainiac-frontend.vercel.app',
        category: 'personal' as const,
      },
      {
        id: 'vrna',
        name: 'Vrna',
        tagline: 'E-commerce platform for clothing',
        image: 'ecommerce-4849055_1280.jpg',
        highlights: [
          'Shopping site for men and women with real-time orders.',
          'Admin analytics and order management.',
          'Built with Node.js, Express, and MongoDB.',
        ],
        tech: ['JavaScript', 'MongoDB', 'Node.js', 'Express'],
        url: 'https://ecommerce.vrna-ecom.store/user/login',
        category: 'personal' as const,
      },
    ],
  },
};

export const NAV_LINKS = [
  { path: '/aboutme', label: 'About' },
  { path: '/resume', label: 'Resume' },
  { path: '/project', label: 'Projects' },
  { path: '/contact', label: 'Contact' },
] as const;
