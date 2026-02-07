import {
  SiHtml5,
  SiJavascript,
  SiTypescript,
  SiCss3,
  SiTailwindcss,
  SiChakraui,
  SiReact,
  SiNextdotjs,
  SiMongodb,
  SiPostgresql,
  SiPostman,
  SiNodedotjs,
  SiGit,
  SiPython,
  SiFastapi,
  SiGo,
  SiDocker,
  SiRedis,
  SiMqtt,
  SiCypress,
  SiRedux, // Using as placeholder for Zustand
  SiRabbitmq,
  SiPrisma,
  SiKeycloak,
  SiMariadb,
  SiCloudflare,
  SiSqlalchemy,
  SiJsonwebtokens, // Check this name
  SiAmazonwebservices,
  SiNetlify,
  SiSonarqube,
  SiFirebase,
  SiSocketdotio, // Proxy for WebSocket
} from 'react-icons/si';

import { BiNetworkChart } from 'react-icons/bi'; // Proxy for SSE

// Add type for Skill to avoid implicit any errors if needed, but inference usually works for arrays
export const skillsData = [
  // Frontend
  { id: 1, name: 'HTML', icon: SiHtml5, color: '#E34F26', category: 'Frontend' },
  { id: 2, name: 'CSS', icon: SiCss3, color: '#1572B6', category: 'Frontend' },
  { id: 3, name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E', category: 'Frontend' },
  { id: 4, name: 'TypeScript', icon: SiTypescript, color: '#3178C6', category: 'Frontend' },
  { id: 5, name: 'React', icon: SiReact, color: '#61DAFB', category: 'Frontend' },
  { id: 6, name: 'React Native', icon: SiReact, color: '#61DAFB', category: 'Frontend' }, // Reusing React icon
  { id: 7, name: 'Next.js', icon: SiNextdotjs, color: '#000000', category: 'Frontend' },
  { id: 8, name: 'TailwindCSS', icon: SiTailwindcss, color: '#06B6D4', category: 'Frontend' },
  { id: 9, name: 'Chakra UI', icon: SiChakraui, color: '#319795', category: 'Frontend' },
  { id: 10, name: 'Zustand', icon: SiRedux, color: '#443E38', category: 'Frontend' },
  { id: 11, name: 'Cypress', icon: SiCypress, color: '#17202C', category: 'Frontend' },

  // Backend
  { id: 12, name: 'Node.js', icon: SiNodedotjs, color: '#339933', category: 'Backend' },
  { id: 13, name: 'Python', icon: SiPython, color: '#3776AB', category: 'Backend' },
  { id: 14, name: 'Go', icon: SiGo, color: '#00ADD8', category: 'Backend' },
  { id: 15, name: 'FastAPI', icon: SiFastapi, color: '#009688', category: 'Backend' },
  { id: 16, name: 'JWT', icon: SiJsonwebtokens, color: '#000000', category: 'Backend' },
  { id: 17, name: 'Keycloak', icon: SiKeycloak, color: '#00B4A0', category: 'Backend' },
  { id: 18, name: 'SSE', icon: BiNetworkChart, color: '#333333', category: 'Backend' }, // Generic Network Icon
  { id: 19, name: 'WebSocket', icon: SiSocketdotio, color: '#010101', category: 'Backend' }, // Using Socket.io as proxy
  { id: 20, name: 'MQTT', icon: SiMqtt, color: '#660066', category: 'Backend' },
  { id: 21, name: 'RabbitMQ', icon: SiRabbitmq, color: '#FF6600', category: 'Backend' },

  // Database
  { id: 22, name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1', category: 'Database' },
  { id: 23, name: 'MongoDB', icon: SiMongodb, color: '#47A248', category: 'Database' },
  { id: 24, name: 'MariaDB', icon: SiMariadb, color: '#003545', category: 'Database' },
  { id: 25, name: 'Redis', icon: SiRedis, color: '#DC382D', category: 'Database' },
  { id: 26, name: 'Firebase', icon: SiFirebase, color: '#FFCA28', category: 'Database' },
  { id: 27, name: 'Prisma ORM', icon: SiPrisma, color: '#2D3748', category: 'Database' },
  { id: 28, name: 'SQLAlchemy', icon: SiSqlalchemy, color: '#D71F00', category: 'Database' },

  // DevOps & Tools
  { id: 29, name: 'Git', icon: SiGit, color: '#F05032', category: 'DevOps & Tools' },
  { id: 30, name: 'Docker', icon: SiDocker, color: '#2496ED', category: 'DevOps & Tools' },
  { id: 31, name: 'AWS', icon: SiAmazonwebservices, color: '#232F3E', category: 'DevOps & Tools' },
  { id: 32, name: 'Cloudflare', icon: SiCloudflare, color: '#F38020', category: 'DevOps & Tools' },
  { id: 33, name: 'Netlify', icon: SiNetlify, color: '#00C7B7', category: 'DevOps & Tools' },
  { id: 34, name: 'Sonarqube', icon: SiSonarqube, color: '#4E9BCD', category: 'DevOps & Tools' },
  { id: 35, name: 'Postman', icon: SiPostman, color: '#FF6C37', category: 'DevOps & Tools' },
];

export const ProjectsData = [
  {
    name: 'Home Service',
    type: 'full',
    feature:
      'Landing Page, Authentication, CRUD, Searching & Filtering, Uploading files',
    tools: [
      'Supabase',
      'Stripe',
      'Node.js',
      'React',
      'Javascript',
      'HTML',
      'TailwindCSS',
    ],
    description:
      'An application that calls a technician to perform home repair services. Home repairs will provide many different services (services) according to categories such as general category, bathroom category, etc.',
    link: 'https://home-service-project.vercel.app/',
  },
  {
    name: 'The Collection',
    type: 'front',
    feature: 'Landing Page, Searching & Filtering',
    tools: ['Next.js', 'Typescript', 'HTML', 'Chakra UI'],
    description:
      "A personal project organizer that makes it easy to keep all my projects in one place. Whether I'm working on personal tasks, The Collection helps me track and sort my projects, keeping everything tidy and easy to find so I can reach my goals.",
    link: 'https://the-collection-co3o.vercel.app/',
  },
  {
    name: 'LazyHR',
    type: 'full',
    feature:
      'Authentication & RBAC, Leave Management, Payroll Automation, Overtime Calculation, Multi-tenant Subscription, Reporting & Analytics, Internationalization (i18n)',
    tools: [
      'Go (Fiber)',
      'PostgreSQL',
      'Docker',
      'React (Vite)',
      'TypeScript',
      'TailwindCSS',
      'Zustand',
      'TanStack Query',
      'Omise',
    ],
    description:
      'A comprehensive HR Platform designed to manage employee time, attendance, and compensation. It features a multi-tenant architecture to support a subscription-based model. Key capabilities include automated payroll calculation, dynamic role-based access control (RBAC), complex leave workflows, and interactive analytics dashboards.',
    link: 'https://lazyhr.netlify.app/',
  },
];

export const ExperienceData = [
  {
    id: 1,
    role: 'Full Stack Developer',
    company: 'Quality Brain',
    period: 'Dec 2024 - Present',
    startDate: '2024-12',
    endDate: null, 
    location: 'Thailand',
    type: 'Full-time',
    description: null,
    highlights: [
      'Architected a 150K+ LOC microservices platform (Python/Go) managing 100+ IoT devices.',
      'Implemented MQTT & SSE handling 10,000+ daily messages with sub-second latency.',
      'Built a complex React/TypeScript Dashboard with real-time data visualization.',
      'Orchestrated 5+ production deployments using Docker, MongoDB clusters, and Redis.',
    ],
    skills: ['SQLAlchemy', 'AWS', 'Python', 'Go', 'Docker', 'MQTT', 'Redis'],
    isCurrent: true,
  },
  {
    id: 2,
    role: 'Frontend Developer',
    company: 'Quality Brain',
    period: 'Sep 2024 - Dec 2024',
    startDate: '2024-09',
    endDate: '2024-12',
    location: 'Bangkok, Thailand',
    type: 'Full-time',
    description: null,
    highlights: [
      'Developed responsive and interactive UI components using React and TypeScript, ensuring pixel-perfect implementation of designs.',
      'Integrated RESTful APIs and AWS services to fetch and display dynamic data, optimizing application state management.',
      'Improved frontend performance by reducing load times and implementing efficient code-splitting strategies.',
      'Collaborated closely with backend developers and designers to deliver high-quality features on schedule.',
    ],
    skills: ['Amazon Web Services (AWS)', 'TypeScript', 'React', 'TailwindCSS'],
    isCurrent: false,
  },
  {
    id: 3,
    role: 'Delivery Officer',
    company: 'DEEJING AGRICULTURE 999 CO., LTD.',
    period: '2022 - 2023',
    startDate: null,
    endDate: null,
    location: null,
    type: 'Full-time',
    description: 'Managed logistics for 100+ farms, optimizing routes to reduce delivery time by 15%.',
    highlights: [],
    skills: [],
    isCurrent: false,
  },
  {
    id: 4,
    role: 'Assistant Military Officer',
    company: '29TH MILITARY DISTRICT',
    period: '2019 - 2020',
    startDate: null,
    endDate: null,
    location: null,
    type: 'Full-time',
    description: 'Planned shift allocations for 300+ personnel and maintained readiness records.',
    highlights: [],
    skills: [],
    isCurrent: false,
  },
];

export const EducationData = [
  {
    id: 1,
    degree: 'Full-Stack Software Development',
    school: 'TechUp Coding Bootcamp',
    period: 'Nov 2023 - Mar 2024',
    color: 'text-primary'
  },
  {
    id: 2,
    degree: 'Political Science',
    school: 'Ramkhamhaeng University',
    period: '2020 - 2024',
    color: 'text-foreground'
  },
  {
    id: 3,
    degree: 'Computer Engineering',
    school: 'KMITL',
    period: '2014 - 2019 (Undergraduate)',
    color: 'text-foreground'
  },
];
