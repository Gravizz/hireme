'use client';

import Script from 'next/script';

export function StructuredData() {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Gravizz',
    url: 'https://gravizz.dev',
    jobTitle: 'Full Stack Developer',
    description: 'Full Stack Developer specializing in Modern Web Technologies, Industrial IoT, and Microservices Architecture.',
    image: 'https://gravizz.dev/images/pic-1.jpg',
    sameAs: [
      'https://github.com/gravizz',
      'https://linkedin.com/in/gravizz',
    ],
    knowsAbout: [
      'React',
      'Next.js',
      'TypeScript',
      'Python',
      'Go',
      'FastAPI',
      'MongoDB',
      'PostgreSQL',
      'Docker',
      'Microservices',
      'Industrial IoT',
      'MQTT',
      'TailwindCSS',
    ],
    worksFor: {
      '@type': 'Organization',
      name: 'Quality Brain',
      url: 'https://qualitybrain.com',
    },
    alumniOf: [
      {
        '@type': 'EducationalOrganization',
        name: 'TechUp Coding Bootcamp',
        url: 'https://techupth.com',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'Ramkhamhaeng University',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'King Mongkut\'s Institute of Technology Ladkrabang',
      },
    ],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Gravizz Portfolio',
    url: 'https://gravizz.dev',
    description: 'Portfolio of Gravizz, a Full Stack Developer specializing in Modern Web Technologies.',
    author: {
      '@type': 'Person',
      name: 'Gravizz',
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://gravizz.dev/?search={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://gravizz.dev',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Projects',
        item: 'https://gravizz.dev/#projects',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Resume',
        item: 'https://gravizz.dev/#resume',
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'Contact',
        item: 'https://gravizz.dev/#contact',
      },
    ],
  };

  return (
    <>
      <Script
        id="schema-person"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Script
        id="schema-website"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <Script
        id="schema-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
