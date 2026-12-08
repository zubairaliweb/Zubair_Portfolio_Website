import { Project } from '../types/portfolio';
import doctorImg from '../assets/images/project_doctor_booking_1791465722538.jpg';
import analyticsImg from '../assets/images/project_data_analytics_1791465732944.jpg';
import ecommerceImg from '../assets/images/project_ecommerce_web_1791465742883.jpg';
import biAnalyticsImg from '../assets/images/project_bi_analytics_1791553745145.jpg';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'doctor-appointment-system',
    title: 'Smart Healthcare Doctor Appointment System',
    category: 'web',
    categories: ['all', 'web', 'react'],
    summary: 'Full-stack healthcare scheduling ecosystem with tri-role access control',
    description: 'A comprehensive healthcare platform featuring patient slot reservation, physician schedule management, and centralized clinic administrative controls. Engineered with reactive state and modular backend services.',
    challenge: 'Manual clinic phone scheduling created double-booking conflicts, high patient wait times, and lacked unified administrative oversight across physician shifts.',
    solution: 'Engineered a role-gated full-stack architecture with atomic booking time-slots, instant status synchronization, and an intuitive responsive clinic interface.',
    architecture: 'React.js SPA with modular component hierarchy, custom appointment reservation hooks, Express.js REST API with JWT role validation, and MongoDB indexing.',
    image: doctorImg,
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'REST API'],
    features: [
      'User Panel: Real-time physician search, specialty filtering, and slot reservation',
      'Doctor Panel: Daily consultation queue, slot availability, and patient history',
      'Admin Console: Department analytics, staff onboarding, and system audit logs',
      'Responsive layout across mobile devices, tablets, and high-res desktops'
    ],
    githubUrl: 'https://github.com/zubairali',
    liveUrl: '#',
    metrics: '3 Role Panels · Zero Latency Sync · 100% Responsive',
    demoType: 'doctor-booking'
  },
  {
    id: 'data-analytics-dashboard',
    title: 'Executive Business Intelligence Dashboard',
    category: 'data',
    categories: ['all', 'data', 'dashboards'],
    summary: 'Multi-source business performance studio with sub-50ms SQL querying',
    description: 'An executive analytics solution integrating sales transactions, operational latency, and marketing funnels. Raw records were cleaned, normalized, and transformed into high-impact interactive visualizations and DAX KPI tracking.',
    challenge: 'Fragmented data records spread across disparate transaction logs hindered leadership from tracking revenue attribution, CAC efficiency, and cohort retention in real time.',
    solution: 'Developed an automated data ingestion and cleaning pipeline in Python & SQL that feeds normalized star-schema datasets into high-fidelity DAX measures and interactive visualizations.',
    architecture: 'Python pandas ETL preprocessing, PostgreSQL/MySQL relational queries with index optimization, and Power BI interactive reporting models with automated refresh.',
    image: analyticsImg,
    tags: ['Power BI', 'Microsoft Excel', 'SQL', 'Python', 'DAX', 'Data Cleaning'],
    features: [
      'Automated data transformation and missing-value imputation pipeline',
      'Cross-filtered visual charts for revenue, gross margin, and cohort retention',
      'Structured SQL query engine with sub-50ms relational retrieval benchmarks',
      'Exportable executive summaries for business decision-makers'
    ],
    githubUrl: 'https://github.com/zubairali',
    liveUrl: '#analytics',
    metrics: '18K+ Data Records Cleaned · Sub-50ms SQL Querying',
    demoType: 'bi-dashboard'
  },
  {
    id: 'ecommerce-platform',
    title: 'Modern E-Commerce Web Platform',
    category: 'web',
    categories: ['all', 'web', 'react'],
    summary: 'High-conversion retail storefront with stateful cart & instant filtering',
    description: 'A fast, client-rendered e-commerce experience designed for optimal buyer conversion. Includes real-time catalog filtering, responsive gallery views, coupon engine, and frictionless checkout simulation.',
    challenge: 'Legacy e-commerce sites suffered from heavy bundle weights, page reloads during catalog filtering, and clunky mobile cart transitions causing high drop-off.',
    solution: 'Constructed an ultra-fast client-rendered React application featuring atomic cart state, instant zero-latency multi-attribute filtering, and fluid transitions.',
    architecture: 'Vite-powered React.js SPA, custom React Context cart provider with persistent localStorage synchronization, and responsive Tailwind layout.',
    image: ecommerceImg,
    tags: ['React.js', 'JavaScript', 'Tailwind CSS', 'Vite', 'REST APIs', 'UI/UX'],
    features: [
      'Instantaneous category, price range, and in-stock multi-attribute filtering',
      'Persistent interactive shopping cart with dynamic item quantity calculation',
      'Live promotional coupon engine with instant cart total deduction',
      'Lightweight bundle footprint achieving top Lighthouse web performance scores'
    ],
    githubUrl: 'https://github.com/zubairali',
    liveUrl: '#',
    metrics: 'Lighthouse 98 Performance · Instant Multi-Filter',
    demoType: 'ecommerce'
  },
  {
    id: 'sales-financial-analytics',
    title: 'Enterprise Sales & Financial Performance Analytics',
    category: 'data',
    categories: ['all', 'data', 'dashboards'],
    summary: 'Automated financial reconciliation model & multi-branch sales tracking',
    description: 'An enterprise-grade business intelligence dashboard bridging Microsoft Excel Power Query and Power BI. Tracks regional division sales, quota attainment, profit margins, and inventory turnover across multiple business units.',
    challenge: 'Manual spreadsheet consolidation across four regional branches consumed 14+ hours per reporting cycle with recurring calculation discrepancies.',
    solution: 'Engineered an automated data integration pipeline that normalizes branch records, computes real-time quota variances using DAX measures, and outputs executive reports.',
    architecture: 'Excel Power Query automated M-code transformation, Power BI Tabular Data Model, optimized DAX calculation formulas, and SQL backend integration.',
    image: biAnalyticsImg,
    tags: ['Microsoft Excel', 'Power BI', 'SQL', 'Financial Modeling', 'DAX', 'Business Analytics'],
    features: [
      'Multi-channel revenue breakdown across B2B, direct retail, and marketplace hubs',
      'Real-time quota attainment gauges and quarterly variance analysis',
      'Automated reconciliation engine reducing report preparation time by 85%',
      'One-click executive report generator and CSV data export capabilities'
    ],
    githubUrl: 'https://github.com/zubairali',
    liveUrl: '#analytics',
    metrics: '85% Time Saved · 99.9% Formula Precision · 4 Branches',
    demoType: 'sales-analytics'
  }
];
