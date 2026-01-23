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
} from 'react-icons/si';

// Add type for Skill to avoid implicit any errors if needed, but inference usually works for arrays
export const skillsData = [
  { id: 1, name: 'HTML', icon: SiHtml5, color: '#E34F26' },
  { id: 2, name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
  { id: 3, name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  { id: 4, name: 'CSS', icon: SiCss3, color: '#1572B6' },
  { id: 5, name: 'TailwindCSS', icon: SiTailwindcss, color: '#06B6D4' },
  { id: 6, name: 'Chakra UI', icon: SiChakraui, color: '#319795' },
  { id: 7, name: 'React', icon: SiReact, color: '#61DAFB' },
  { id: 8, name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
  { id: 9, name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
  { id: 10, name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
  { id: 11, name: 'Postman', icon: SiPostman, color: '#FF6C37' },
  { id: 12, name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
  { id: 13, name: 'Git', icon: SiGit, color: '#F05032' },
  { id: 14, name: 'Python', icon: SiPython, color: '#3776AB' },
  { id: 15, name: 'FastAPI', icon: SiFastapi, color: '#009688' },
  { id: 16, name: 'Go', icon: SiGo, color: '#00ADD8' },
  { id: 17, name: 'Docker', icon: SiDocker, color: '#2496ED' },
  { id: 18, name: 'Redis', icon: SiRedis, color: '#DC382D' },
  { id: 19, name: 'MQTT', icon: SiMqtt, color: '#660066' },
];

export const ProjectsData = [
  {
    name: 'Home Service',
    imageUrl: 'https://via.placeholder.com/300',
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
    imageUrl: 'https://via.placeholder.com/300',
    type: 'front',
    feature: 'Landing Page, Searching & Filtering',
    tools: ['Next.js', 'Typescript', 'HTML', 'Chakra UI'],
    description:
      "A personal project organizer that makes it easy to keep all my projects in one place. Whether I'm working on personal tasks, The Collection helps me track and sort my projects, keeping everything tidy and easy to find so I can reach my goals.",
    link: 'https://the-collection-co3o.vercel.app/',
  },
  {
    name: 'Leave Request System',
    imageUrl: 'https://via.placeholder.com/300',
    type: 'full',
    feature:
      'Landing Page, Searching & Filtering, Leave Request Management, Form Collection',
    tools: ['Node.js', 'React', 'Javascript', 'HTML', 'TailwindCSS', 'MongoDB'],
    description:
      'This application will give you the opportunity to be lazy and chill.',
    link: 'https://leave-request-system.vercel.app/',
  },
  {
    name: 'Banking Management',
    imageUrl: 'https://via.placeholder.com/300',
    type: 'full',
    feature:
      'Landing Page, Authentication, CRUD, 3rd Party Connection (Bank Connection and Funds Transfer)',
    tools: [
      'Next.js',
      'TypeScript',
      'Appwrite',
      'Plaid',
      'Dwolla',
      'React Hook',
      'Zod',
      'TailwindCSS',
      'Chart.js',
      'ShadCn',
    ],
    description:
      'A banking app that connects multiple accounts, shows real-time transactions, and enables user-to-user money transfers.',
    link: 'https://banking-ytqb.vercel.app/',
  },
  {
    name: 'Tourist Attraction',
    imageUrl: 'https://via.placeholder.com/300',
    type: 'front',
    feature: 'Landing Page, Searching & Filtering',
    tools: ['Node.js', 'React', 'Javascript', 'HTML', 'CSS'],
    description:
      'An application designed to help you discover tourist attractions for your vacation, allowing you to search based on keywords, location, signature features.',
    link: 'https://react-tourist-attraction-mini-project-gravizz-qgxf.vercel.app/',
  },
];
