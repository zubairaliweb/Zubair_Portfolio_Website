import { Service } from '../types/portfolio';

export const SERVICES_DATA: Service[] = [
  {
    id: 'web-dev',
    number: '01',
    title: 'Web Development',
    tagline: 'Modern, fast, and responsive user-centric web applications',
    description: 'Engineering responsive, standards-compliant web interfaces that prioritize performance, semantic structure, and cross-device consistency.',
    deliverables: [
      'Fully responsive layouts engineered for mobile, tablet, and desktop',
      'Semantic HTML5 structure optimized for SEO and accessibility',
      'Modern CSS styling with Tailwind CSS design systems',
      'Cross-browser testing and performance optimization'
    ],
    technologies: ['React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5', 'CSS3', 'Vite'],
    iconName: 'web'
  },
  {
    id: 'react-dev',
    number: '02',
    title: 'React.js Development',
    tagline: 'Component-driven dynamic single-page applications',
    description: 'Building interactive client-side user interfaces with React.js, structured state management, reusable component libraries, and clean API integration.',
    deliverables: [
      'Modular, maintainable React component architectures',
      'Custom React hooks for state logic and lifecycle events',
      'Dynamic data rendering and real-time UI filtering',
      'Seamless integration with backend REST endpoints'
    ],
    technologies: ['React.js', 'Hooks & State', 'Context API', 'Axios / Fetch', 'Tailwind CSS'],
    iconName: 'react'
  },
  {
    id: 'data-analytics',
    number: '03',
    title: 'Data Analysis & Dashboards',
    tagline: 'Transforming complex data into actionable decision-making tools',
    description: 'Cleaning raw data, modeling metrics, writing structured SQL queries, and designing executive dashboards in Power BI and Microsoft Excel.',
    deliverables: [
      'Data cleaning, deduplication, and anomaly identification',
      'Interactive dashboards in Power BI and Microsoft Excel',
      'Relational database querying and aggregation using SQL',
      'Automated reporting workflows and business KPI summaries'
    ],
    technologies: ['Power BI', 'Microsoft Excel', 'SQL', 'Python (pandas)', 'Data Modeling'],
    iconName: 'data'
  },
  {
    id: 'fullstack-solutions',
    number: '04',
    title: 'Full-Stack Solutions',
    tagline: 'End-to-end web workflows connecting frontend to backend',
    description: 'Connecting intuitive React frontend clients with secure, modular Node.js and Express.js REST APIs and structured data persistence.',
    deliverables: [
      'RESTful API architecture with Express.js and Node.js',
      'Client-server communication contracts and JSON payloads',
      'CRUD workflows with database integration (SQL / NoSQL)',
      'Cross-origin security, rate limiting, and structured logging'
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'REST APIs', 'SQL / MongoDB', 'Tailwind CSS'],
    iconName: 'fullstack'
  }
];
