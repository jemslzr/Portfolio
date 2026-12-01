export const GITHUB_USERNAME = 'jemslzr';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certs' },
  { id: 'blogs', label: 'Blogs' },
  { id: 'volunteering', label: 'Volunteering' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_STATS = [
  { num: '4th', label: 'Year BS CS' },
  { num: 'Top 100', label: 'StellarPH Awardee' },
];

export const HOBBIES = [
  'Events & Portrait Photography',
  'Music — Band Member (Drummer)',
  'Cybersecurity CTF Competitions',
  'Automation & AI',
];

export const ROLES = [
  {
    title: 'Microsoft Student Ambassador',
    badge: 'roles/beta.png',
    alt: 'Microsoft Student Ambassador Associate badge',
    description:
      'Beta/Associate Milestone — represents Microsoft within the campus tech community, leading sessions on Azure and the wider Microsoft ecosystem.',
  },
  {
    title: 'UiPath Student Developer Champion',
    badge: 'roles/sdc.png',
    alt: 'UiPath Student Developer Champion badge',
    description:
      "RPA & AI/Agentic Workflow — builds and showcases automation solutions using UiPath's RPA and agentic AI tooling.",
  },
];

export const EDUCATION = [
  {
    degree: 'BS Computer Science (4th Year)',
    school: 'Polytechnic University of the Philippines',
    year: '2023 – Present',
  },
  {
    degree: 'Senior High School — STEM Strand',
    school: 'San Pablo City Science Integrated High School',
    year: '2020 – 2023',
  },
];

export const SKILL_CLUSTERS = [
  {
    icon: 'shield',
    title: 'Cybersecurity & Telemetry',
    subtitle: 'Threat analysis, SIEM & packet inspection',
    items: [
      'Cybersecurity Concepts',
      'Wazuh (SIEM)',
      'Burpsuite',
      'Wireshark',
      'Linux',
      'Quality Assurance',
    ],
  },
  {
    icon: 'cloud',
    title: 'Cloud, Infra & Automation',
    subtitle: 'Multi-cloud deployments & agentic workflows',
    items: [
      'Azure',
      'AWS',
      'n8n Automation',
      'UiPath (RPA & Agentic AI)',
    ],
  },
  {
    icon: 'code',
    title: 'Engineering & Web Stack',
    subtitle: 'Full-stack apps, systems & databases',
    items: [
      'React',
      'Python',
      'Java',
      'C',
      'HTML',
      'CSS',
      'TypeScript',
      'Tailwind',
      'SQL',
    ],
  },
  {
    icon: 'briefcase',
    title: 'Analytics, Delivery & Soft Skills',
    subtitle: 'Leadership, collaboration & creative tools',
    items: [
      'Power BI',
      'Microsoft Office',
      'Agile',
      'Trello',
      'Figma UI/UX',
      'Leadership & Community Building',
      'Event & Portrait Photography',
      'Filipino & English',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'agristream',
    title: 'AgriStream',
    tag: 'Blockchain · FinTech',
    image: 'projects/agristream.png',
    alt: 'AgriStream disaster relief platform screenshot',
    previewTitle: 'AgriStream — Disaster Relief on Stellar',
    description:
      'Immediate disaster relief disbursement for Filipino farmers, built on Stellar Soroban blockchain — enabling transparent, fast, and verifiable aid distribution for agricultural communities.',
    tech: ['Stellar Soroban', 'TypeScript', 'Vercel'],
    githubUrl: 'https://github.com/jemslzr/AgriStream',
    liveUrl: 'https://agri-stream.vercel.app',
  },
  {
    id: 'lumina',
    title: 'LUMINA Agency',
    tag: 'Cloud · AI Automation',
    image: 'projects/lumina.png',
    alt: 'LUMINA Agency website and n8n automation screenshot',
    previewTitle: 'LUMINA Agency — AI-Responsive Web & Automation',
    description:
      'AI-responsive agency website built with Next.js 14, TypeScript, Tailwind CSS, AWS Amplify, n8n automation, Cohere AI, and AWS SES for intelligent client communication workflows.',
    tech: ['Next.js 14', 'TypeScript', 'AWS Amplify', 'n8n & Cohere AI'],
    githubUrl: 'https://github.com/jemslzr/Lumina-Agency',
  },
  {
    id: 'stm',
    title: 'Student Task Master',
    tag: 'Gamified Productivity · Web App',
    image: 'projects/stm.png',
    alt: 'Student Task Master gamified productivity app screenshot',
    previewTitle: 'Student Task Master — Gamified Productivity',
    description:
      'A gamified productivity application for students — track assignments, manage deadlines, and stay motivated through RPG-style leveling mechanics and smart priority suggestions.',
    tech: ['Web App', 'RPG Mechanics', 'Heuristics'],
    githubUrl: 'https://github.com/jemslzr/student-task-master',
  },
  {
    id: 'deliverithm',
    title: 'DELIVERITHM Logistics',
    tag: 'Design & Analysis of Algorithms',
    image: 'projects/deliverithm.png',
    alt: 'DELIVERITHM Logistics web interface screenshot',
    previewTitle: 'DELIVERITHM Logistics — Routing & Scheduling',
    description:
      'A logistics routing system applying algorithm design principles — shortest path, scheduling, and optimization — built as the final project for Design and Analysis of Algorithms.',
    tech: ['Algorithms', 'Shortest Path', 'Frontend UI'],
    githubUrl: 'https://github.com/jemslzr/delivery-system-frontend',
  },
  {
    id: 'easyfly',
    title: 'EASYFLY Air Ticket Booking System',
    tag: 'Information Management · Final Project',
    image: 'projects/easyfly.png',
    alt: 'EASYFLY Air Ticket Booking System screenshot',
    previewTitle: 'EASYFLY Air Ticket Booking System',
    description:
      'A full-featured airline ticket booking system developed as the final project for Information Management. Handles flight search, seat selection, booking management, and passenger records.',
    tech: ['Information Mgmt', 'Booking Flow', 'Database'],
    githubUrl: 'https://github.com/jemslzr/EasyFly',
  },
];

export const WORK_EXPERIENCE = [
  {
    date: 'January 2026 – Present',
    role: 'Cloud Engineer',
    org: 'Arterion Philippines',
    location: 'Metro Manila',
    url: 'https://www.arterionph.com/',
    bullets: [
      'Provisioned and secured Microsoft Azure infrastructure (VMs, VNet, NSG) for scalable multi-environment deployments.',
      'Configured Docker and Nginx reverse proxy for Dev, Testing, and Staging environments with PERN stack containerization.',
      'Resolved reverse proxy and networking issues; authored technical documentation for reproducible team setups.',
    ],
  },
  {
    date: 'July 2026 – September 2026',
    role: 'Technology Consulting Intern - Cybersecurity and Data Privacy',
    org: 'R.G. Manabat & Co. (KPMG in the Philippines)',
    location: 'Quezon City, Metro Manila',
    url: 'https://kpmg.com/ph/en/home.html',
    bullets: [
      'Conducted Privacy Impact Assessments (PIA), Technical, Physical, and Organizational Security Assessments, analyzing risks, evidence, vulnerabilities, and controls aligned with NIST, ISO/IEC, CIS Controls, and NPC.',
      'Contributed to the development of an internal Data Privacy application, implementing modular routing, database queries, UI/UX improvements, system development plans, programming, and bug fixes.',
    ],
  },
  {
    date: 'January 2026 – March 2026',
    role: 'Lead Java Developer Intern',
    org: 'Incub8 Space',
    location: 'Metro Manila',
    url: 'https://incub8space.com/',
    bullets: [
      'Led backend enhancements for the Virtual Office Registration System, implementing secure server-side error handling and user feedback for invalid login attempts.',
    ],
  },
  {
    date: 'September 2025 – March 2026',
    role: 'Front-End Lead Intern',
    org: 'Start Up Podcast PH',
    location: 'Metro Manila',
    url: 'https://web.facebook.com/StartUpPodcastPH',
    bullets: [
      'Led UI/UX and development of a startup social-media database using Figma, React, Vite, TypeScript, and Tailwind CSS — covering Startups, Communities, Jobs, and Marketplace modules.',
    ],
  },
  {
    date: 'April 2025 – May 2025',
    role: 'IT Associate Intern',
    org: 'Oikos Technologies',
    location: 'Metro Manila',
    url: 'https://web.facebook.com/OikosTechnologies/',
    bullets: [
      'Designed an ECCD Checklist with Google Forms and automated Google Sheets formulas across 7 developmental domains.',
      'Created test script cases and user manual for alpha testing.',
    ],
  },
];

export const LEADERSHIP_EXPERIENCE = [
  {
    date: 'July 2026 – Present',
    role: 'Vice President for Strategic Affairs',
    org: 'CyberPH',
    location: 'Manila City, Metro Manila',
    url: 'https://www.facebook.com/cyberph.org',
    bullets: [
      'Event Head of Packet Capture: Beneath the Network for Cybersecurity Month in collaboration with Macquarie University Australia, AWS, and Huawei Cloud.',
      'Organized the first-ever Network x Security Capture the Flag (CTF) challenge in the country.',
    ],
  },
  {
    date: 'April 2026 – Present',
    role: 'Deputy Country Lead',
    org: 'Microsoft Student Community Philippines',
    location: 'Manila City, Metro Manila',
    url: 'https://web.facebook.com/PUPMSC',
    bullets: [
      'Internationally-recognized Microsoft Student Ambassador and co-founded the Philippine network of university-affiliated Microsoft Clubs.',
    ],
  },
  {
    date: 'January 2026 – Present',
    role: 'Community Lead and Founder',
    org: 'WorkFlow PH',
    location: 'Manila City, Metro Manila',
    url: 'https://web.facebook.com/WorkFlowPH',
    bullets: [
      'Founded and leads WorkFlow PH, a volunteer-driven AI and automation community focused on building practical automation skills operating under AWS Student User Group Philippines.',
    ],
  },
  {
    date: 'October 2025 – August 2026',
    role: 'Cybersecurity Lead',
    org: 'Google Developer Groups on Campus – PUP',
    location: 'Manila City, Metro Manila',
    url: 'https://gdgpup.org/',
    bullets: [
      'Delivers security services and infrastructure; leads penetration testing and trains members in digital security.',
    ],
  },
  {
    date: 'October 2025 – August 2026',
    role: 'Cybersecurity Lead',
    org: 'PUP Microsoft Student Community',
    location: 'Manila City, Metro Manila',
    url: 'https://web.facebook.com/PUPMSC',
    bullets: [
      'Delivered talks on Azure Security Ecosystem at university and internationally; previously Mid-level Data Scientist in Machine Learning in 2024.',
    ],
  },
  {
    date: 'November 2025 – Present',
    role: 'Cybersecurity SME',
    org: 'Cisco NetConnect PUP',
    location: 'Manila City, Metro Manila',
    url: 'https://web.facebook.com/cisconetconnectpup',
    bullets: [
      'Technical talks and hands-on demos during study sessions; organized skill-building initiatives for cybersecurity-focused community.',
    ],
  },
  {
    date: 'April 2025 – Present',
    role: 'Associate Relations Director',
    org: 'AWS User Group e:Novators Philippines',
    location: 'Manila City, Metro Manila',
    url: 'https://web.facebook.com/awsugenovatorsph/',
    bullets: [
      'Drafted MOAs with prospective partners; secured strategic partnership with NexHire for Philippine Tech Career Fest 2025.',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    icon: 'cloud',
    issuer: 'Microsoft',
    title: 'Microsoft 365 Certified: Microsoft 365 and AI Services Administrator Associate',
    modalTitle: 'Microsoft 365 Certified: Microsoft 365 and AI Services Administrator Associate',
    image: 'certs/m365.png',
    description:
      'Passed the exam qualifications in securing and governing Microsoft 365 tenants, Microsoft 365 Copilot, Microsoft Entra ID, Defender XDR capabilities, and Microsoft Graph PowerShell.',
  },
  {
    icon: 'shield',
    issuer: 'TESDA',
    title: 'TESDA Cyber Threat Intelligence Analysis Level III',
    modalTitle: 'TESDA Cyber Threat Intelligence Analysis Level III',
    image: 'certs/ctia.jpg',
    description:
      'Applied CTI methodologies to collect, analyze, and report cybersecurity threats using industry-standard tools in simulated SOC environments.',
  },
  {
    icon: 'lock',
    issuer: 'Proofpoint',
    title: 'Proofpoint Certified AI Data Security Specialist',
    modalTitle: 'Proofpoint Certified AI Data Security Specialist',
    image: 'certs/proofpoint.png',
    description:
      'GenAI security risks, compliance frameworks, and secure AI adoption strategies for enterprise environments.',
  },
  {
    icon: 'code',
    issuer: 'TESDA',
    title: 'TESDA Java Programming NC III',
    modalTitle: 'TESDA Java Programming NC III Training',
    image: 'certs/java.png',
    description:
      'Capstone in Java MVC architecture, JDBC, MySQL, and phpMyAdmin — structured programming and backend development.',
  },
  {
    icon: 'chart',
    issuer: 'Google',
    title: 'Google Business Intelligence Professional Certificate',
    modalTitle: 'Google Business Intelligence Professional Certificate',
    image: 'certs/bi.png',
    description:
      'Data pipelines, dashboard development, and reporting workflows for data-driven operational monitoring.',
  },
  {
    icon: 'monitor',
    issuer: 'Google',
    title: 'Google IT Support Professional Certificate',
    modalTitle: 'Google IT Support Professional Certificate',
    image: 'certs/it.png',
    description:
      'Linux and Windows administration, system troubleshooting, networking, security fundamentals, and technical support.',
  },
  {
    icon: 'pie',
    issuer: 'BPI Bayan Academy',
    title: 'BPI Bayan Academy Data Analytics 101',
    modalTitle: 'BPI Bayan Academy Data Analytics 101',
    image: 'certs/bpi.png',
    description:
      'Excel and Power BI projects using Pivot Tables, Power Query, Power Pivot, and DAX for reporting and decision-making.',
  },
  {
    icon: 'search',
    issuer: 'Virtuals Protocol',
    title: 'Virtuals Protocol Data Scraping Bootcamp',
    modalTitle: 'Virtuals Protocol Data Scraping Bootcamp',
    image: 'certs/scrape.png',
    description:
      'Web scraping with BeautifulSoup, Selenium, and HuggingFace — pagination, restriction bypass, ASR with speaker diarization, OSINT.',
  },
];

export const BLOGS = [
  {
    publisher: 'Tutorials Dojo',
    topic: 'Cloud & Technopreneurship',
    title: 'Shaping the Future of Student Technopreneurs in the Philippines through AWS Cloud Club PUP e:Novators',
    excerpt:
      'Exploring how campus cloud communities empower Filipino student builders to bridge technical skills with startup execution.',
    url: 'https://tutorialsdojo.com/shaping-the-future-of-student-technopreneurs-in-the-philippines-through-aws-cloud-club-pup-enovators/',
  },
  {
    publisher: 'Tutorials Dojo',
    topic: 'Community Leadership',
    title: 'Building the Next Chapter of Microsoft Student Community in the Philippines',
    excerpt:
      'Scaling a national network of university-affiliated Microsoft Student Clubs across the Philippines.',
    url: 'https://tutorialsdojo.com/building-the-next-chapter-of-microsoft-student-community-in-the-philippines/',
  },
  {
    publisher: 'AWS Builder Center',
    topic: 'Networking & CTF',
    title: 'Beyond the Philippines’ First International Networking & Cybersecurity CTF with AWS and Macquarie University Australia',
    excerpt:
      'Behind the scenes of organizing Packet Capture: Beneath the Network — an international Network x Security CTF.',
    url: 'https://builder.aws.com/content/3LupiiaKlfIxCfxNajsQYsp18Ub/beyond-the-philippines-first-international-networking-and-cybersecurity-ctf-with-aws-and-macquarie-university-australia',
  },
  {
    publisher: 'AWS Builder Center',
    topic: 'AI & Agentic Automation',
    title: 'From AWS AI to Agentic Automation: Bridging AWS and UiPath Through Build Nights Philippines',
    excerpt:
      'Connecting cloud AI services with practical RPA and agentic automation workflows during hands-on Build Nights.',
    url: 'https://builder.aws.com/content/3MDbPrJFBB43cB10qqMaFbx2xgY/from-aws-ai-to-agentic-automation-bridging-aws-and-uipath-through-build-nights-philippines',
  },
  {
    publisher: 'AWS Builder Center',
    topic: 'Community & Media',
    title: 'The Visual Storyteller: Capturing the Growth of AWS Community Leadership in the Philippines',
    excerpt:
      'Documenting the milestones and people driving AWS user group leadership initiatives across the country.',
    url: 'https://builder.aws.com/content/3MY7HGrL4qKAO0WsO0oJHck2NDy/the-visual-storyteller-capturing-the-growth-of-aws-community-leadership-in-the-philippines',
  },
  {
    publisher: 'AWS Builder Center',
    topic: 'AI Community',
    title: 'The Global Synthesizer: Building a Student-Led AI Community',
    excerpt:
      'Lessons from founding WorkFlow PH and cultivating practical automation and AI engineering skills with students.',
    url: 'https://builder.aws.com/content/3MsLDSG3wHRf6bbogjaPtSzr7wF/the-global-synthesizer-building-a-student-led-ai-community',
  },
];

export const VOLUNTEERING = [
  {
    icon: 'mic',
    title: 'Quantum Computing x Cybersecurity Lecture Series',
    date: 'April–May 2026',
    org: 'ISC2 Philippines & Quantum Computing Society of the Philippines',
    venue: 'Manila, Metro Manila (ISC2 PH & QCSP)',
    lat: 14.5995,
    lng: 120.9842,
    description: 'Delivered a 2-hour workshop on Access Control Concepts and Incident Response.',
    url: 'https://web.facebook.com/share/p/17SShNti47/',
    ctaLabel: 'View Post ↗',
  },
  {
    icon: 'camera',
    title: 'Huawei Cloud Developer Group Philippines Pre-Kickoff',
    date: 'May 2026',
    org: 'WhiteCloak Technologies, Ortigas',
    venue: 'WhiteCloak Technologies, Ortigas Center, Pasig',
    lat: 14.5875,
    lng: 121.0615,
    description: 'Creatives and Documentation',
    url: 'https://web.facebook.com/share/p/17kbKCVivh/',
    ctaLabel: 'View Post ↗',
  },
  {
    icon: 'camera',
    title: 'Python Asia',
    date: 'March 2026',
    org: 'De La Salle University, Manila',
    venue: 'De La Salle University, Taft Ave, Manila',
    lat: 14.5648,
    lng: 120.9932,
    description: 'Photographer',
    url: 'https://2026.pythonasia.org/',
    ctaLabel: 'View Event ↗',
  },
  {
    icon: 'zap',
    title: 'Arduino Day Philippines 2026',
    date: 'March 2026',
    org: 'STI College Cubao',
    venue: 'STI Academic Center Cubao, Quezon City',
    lat: 14.6227,
    lng: 121.0537,
    description: 'Infrastructure and Website Team',
    url: 'https://www.arduinodayphilippines.cc/',
    ctaLabel: 'View Event ↗',
  },
  {
    icon: 'cloud',
    title: 'AWS Community Day Philippines (Manila)',
    date: 'October 2025',
    org: 'Arthaland Tower, BGC',
    venue: 'Arthaland Century Pacific Tower, BGC, Taguig',
    lat: 14.5506,
    lng: 121.0459,
    description: 'Media and Creatives Team',
    url: 'https://web.facebook.com/share/p/1DJJyXBqVZ/',
    ctaLabel: 'View Post ↗',
  },
  {
    icon: 'file',
    title: 'AWS User Group Leadership Summit 2025',
    date: 'June 2025',
    org: 'Arthaland Tower, BGC',
    venue: 'Arthaland Century Pacific Tower, BGC, Taguig',
    lat: 14.5506,
    lng: 121.0459,
    description:
      'Chief Documentation — Co-authored the post-event report on the 1st Leadership Summit in AWS User Groups globally.',
    url: 'https://www.facebook.com/share/p/19xW6SfWvH/',
    ctaLabel: 'View Post ↗',
  },
  {
    icon: 'camera',
    title: 'NexHire Future Forward 2024: Tech Career Fest',
    date: 'October 2024',
    org: 'KMC Podium West Tower, Mandaluyong',
    venue: 'The Podium West Tower, Ortigas, Mandaluyong',
    lat: 14.5853,
    lng: 121.0596,
    description: 'Lead Headshot Photographer',
    url: 'https://bworldonline.com/sparkup/2024/10/07/625922/nexhire-to-hold-future-forward-tech-career-fest-on-oct-10/',
    ctaLabel: 'View Feature ↗',
  },
];

export const LANGUAGE_COLORS = {
  TypeScript: '#9A5B1F',
  JavaScript: '#C07932',
  Python: '#6E3D10',
  Rust: '#B45309',
  HTML: '#A16207',
  CSS: '#78350F',
  Java: '#92400E',
  'Jupyter Notebook': '#D97706',
};
