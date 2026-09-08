import { PortfolioCard, PortfolioCategory, PlayerProfile } from '../types';

export const PROFILE_DATA: PlayerProfile = {
  name: "Shafa Millah Ahmad",
  title: "PPIC Specialist & Data Analyst",
  level: 42,
  exp: 8420,
  expMax: 10000,
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&h=400&fit=crop", // placeholder modern portrait
  roles: [
    "PPIC Specialist",
    "Data Analyst",
    "Supply Chain Professional",
    "Automation Enthusiast"
  ],
  bio: "Highly analytical and detail-oriented professional specializing in Production Planning, Inventory Control, and Data Analytics. Passionate about automating repetitive manual tasks, building interactive reports, and driving process excellence across logistics and manufacturing operations.",
  stats: {
    experienceYears: 6,
    projectsCompleted: 15,
    certificatesCount: 8,
    achievementsCount: 12,
    languageSkills: [
      { name: "Indonesian", level: "Native / Bilingual" },
      { name: "English", level: "Full Professional Proficiency" },
      { name: "Japanese", level: "Basic / Elementary" }
    ]
  }
};

export const CATEGORIES: PortfolioCategory[] = [
  {
    id: "profile",
    title: "Self Background",
    color: "from-amber-100 to-amber-200",
    icon: "User",
    packCode: "A1-00",
    description: "Trainer statistics and overview.",
    imageUrl: "/images/Background.png"
  },
  {
    id: "work",
    title: "Work Experience",
    color: "from-blue-100 to-blue-200",
    icon: "Briefcase",
    packCode: "A1-01",
    description: "Milestones in professional career.",
    imageUrl: "/images/Work Experiences.png"
  },
  {
    id: "certificates",
    title: "Certificates",
    color: "from-purple-100 to-purple-200",
    icon: "Award",
    packCode: "A1-02",
    description: "Academic and professional credentials.",
    imageUrl: "/images/Certifications.png"
  },
  {
    id: "achievements",
    title: "Achievements",
    color: "from-yellow-100 to-yellow-200",
    icon: "Trophy",
    packCode: "A1-03",
    description: "Impactful improvements and awards.",
    imageUrl: "/images/Achievements.png"
  },
  {
    id: "other-exp",
    title: "Other Experience",
    color: "from-green-100 to-green-200",
    icon: "Compass",
    packCode: "A1-04",
    description: "Freelance projects and tutoring.",
    imageUrl: "/images/Other Experiences.png"
  },
  {
    id: "educations",
    title: "Educations",
    color: "from-red-100 to-red-200",
    icon: "GraduationCap",
    packCode: "A1-05",
    description: "Formal academic foundations.",
    imageUrl: "/images/Educations.png"
  },
  {
    id: "socials",
    title: "Social Media",
    color: "from-pink-100 to-pink-200",
    icon: "Share2",
    packCode: "A1-06",
    description: "Connect and trade contact info.",
    imageUrl: "/images/Social Media.png"
  }
];

export const PORTFOLIO_CARDS: PortfolioCard[] = [
  // --- WORK EXPERIENCES (A1-01) ---
  {
    id: "work-ppic",
    title: "PPIC Staff",
    subtitle: "PT. Universal Luggage Indonesia",
    category: "work",
    description: "Optimized production plans, managed raw materials, and streamlined multi-stage inventory systems.",
    tag: "Full-time",
    year: "2023 - Present",
    rarity: "crown",
    element: "water",
    hp: 190,
    stage: "Stage 2",
    illustrator: "In-game Production",
    imageUrl: "/images/work_ppic.png", // Replace with your custom PNG if desired! See public/images/README.md for instructions.
    skills: ["Material Requirements Planning", "Safety Stock Optimization", "Vendor Management", "Factory Capacity Analysis"],
    technologies: ["Excel VBA", "ERP System (SAP)", "Power BI", "SQL"],
    responsibilities: [
      "Designed and executed production plans for multiple high-capacity assembly lines, ensuring 98.7% on-time order fulfillment.",
      "Optimized warehouse stock buffer levels, successfully reducing raw material stock-out incidents by 30% without increasing capital holding.",
      "Coordinated directly with procurement and logistics teams to expedite critical high-demand component deliveries.",
      "Automated weekly capacity spreadsheets using Excel VBA, shifting reporting cycles from 4 hours to under 5 minutes."
    ],
    achievements: [
      "Awarded Best Specialist Unit Improver for automating the bill of materials (BOM) comparison logs.",
      "Decreased production idle times by 15% through a responsive priority-scheduling calendar template."
    ],
    attacks: [
      {
        name: "Inventory Sync",
        damage: "130",
        cost: ["water", "water", "colorless"],
        description: "Aligns raw materials with manufacturing line availability perfectly. Prevents idle time and eliminates delivery delays."
      },
      {
        name: "VBA Command",
        damage: "70+",
        cost: ["water", "colorless"],
        description: "Does 50 more damage if manual spreadsheets stand in your way. Solves formatting conflicts instantly."
      }
    ]
  },
  {
    id: "work-supervisor",
    title: "Outlet Supervisor",
    subtitle: "Kedai K-Food Eommacil",
    category: "work",
    description: "Led shift supervisors, managed procurement lists, and audited cash and inventory balances daily.",
    tag: "Leadership",
    year: "2021 - 2023",
    rarity: "ultra-rare",
    element: "metal",
    hp: 150,
    stage: "Stage 1",
    illustrator: "Operations Desk",
    skills: ["Retail Accounting", "Staff Management", "Inventory Audit", "Customer Experience Enhancement"],
    technologies: ["POS Systems", "Inventory Management tools", "Advanced Excel"],
    responsibilities: [
      "Supervised a staff of 15+ associates, scheduling shifts, training new team members, and ensuring health/food standards.",
      "Controlled local store margin leakages by launching a digital inventory scanner sheet for daily ingredient scrap registration.",
      "Pioneered customer loyalty campaigns, increasing weekly average checkouts by 18% in under six months."
    ],
    achievements: [
      "Successfully audited and reconciled a 99.98% financial balance rate across five consecutive quarters."
    ],
    attacks: [
      {
        name: "Lead & Inspect",
        damage: "80",
        cost: ["metal", "colorless"],
        description: "Organizes staff assignments and audits cash balances. Instantly corrects local invoice leakage."
      },
      {
        name: "Efficiency Boost",
        damage: "100",
        cost: ["metal", "metal"],
        description: "Fires up store operation speeds. Enhances positive customer ratings by 20% on the next turn."
      }
    ]
  },
  {
    id: "work-lecturer",
    title: "English Lecturer",
    subtitle: "Higher Education Academy",
    category: "work",
    description: "Designed curriculum, lectured university classes, and administered linguistic and technical syllabus models.",
    tag: "Academic",
    year: "2019 - 2021",
    rarity: "rare",
    element: "psychic",
    hp: 130,
    stage: "Basic",
    illustrator: "Faculty Library",
    skills: ["Curriculum Design", "Public Speaking", "Instructional Systems", "Linguistic Analysis"],
    technologies: ["LMS Platforms", "MS PowerPoint", "Audio Transcribers"],
    responsibilities: [
      "Conducted courses in Professional Communication, Syntax, and Conversational English for over 250+ undergraduate students.",
      "Developed an interactive classroom system utilizing online gamified quizzes, resulting in a 94% average student participation rate.",
      "Collaborated as a senior reviewer for departmental research publications and academic accreditation papers."
    ],
    achievements: [
      "Consistently rated in the top 5% of instructors on internal student feedback reviews."
    ],
    attacks: [
      {
        name: "Mind Transmit",
        damage: "60",
        cost: ["psychic", "colorless"],
        description: "Synthesizes syntax guidelines and delivers technical vocabulary lessons straight into the recipient's neural network."
      }
    ]
  },
  {
    id: "work-teacher",
    title: "English Teacher",
    subtitle: "Language Center & Secondary School",
    category: "work",
    description: "Instructed language structure, delivered persuasive public speaking courses, and mentored teams for speech contests.",
    tag: "Education",
    year: "2017 - 2019",
    rarity: "uncommon",
    element: "grass",
    hp: 110,
    stage: "Basic",
    illustrator: "Classroom",
    skills: ["Secondary Literacy", "Speech Mentorship", "Classroom Engagement", "Grammar Masterwork"],
    technologies: ["Google Workspace", "Kahoot", "Quizlet"],
    responsibilities: [
      "Prepared students for national examinations, resulting in a 100% passing score rate during consecutive academic years.",
      "Mentored the school debate team to a regional thirdplace victory, editing speech structure and correcting rhetoric styles."
    ],
    attacks: [
      {
        name: "Debate Mentor",
        damage: "40+",
        cost: ["grass"],
        description: "Adds 30 damage if your arguments are backed by empirical facts. Silences logical fallacies permanently."
      }
    ]
  },

  // --- CERTIFICATES (A1-02) ---
  {
    id: "cert-excel",
    title: "Microsoft Excel Expert",
    subtitle: "Microsoft Official Associate",
    category: "certificates",
    description: "Certified professional in advanced spreadsheets, macros, data relationships, and dashboard development.",
    tag: "Credential",
    year: "2024",
    rarity: "ultra-rare",
    element: "lightning",
    hp: 100,
    stage: "Expert",
    illustrator: "Redmond HQ",
    skills: ["Advanced Formulas", "VBA & Macro Recording", "Power Query ETL", "Data Modeling in PowerPivot"],
    technologies: ["Microsoft Excel", "Visual Basic Editor", "Office Script"],
    responsibilities: [
      "Mastery in cleaning, joining, and pivoting chaotic manufacturing ledger sheets into clean, relational database tables.",
      "Built cross-sheet automated data pumps using Advanced VBA macros, entirely side-stepping manual daily exports."
    ],
    attacks: [
      {
        name: "Power Query ETL",
        damage: "90",
        cost: ["lightning", "colorless"],
        description: "Extracts, transforms, and loads messy raw lists. Clears all custom debuffs or bad data rows automatically."
      }
    ]
  },
  {
    id: "cert-powerbi",
    title: "Power BI Data Analyst",
    subtitle: "Microsoft PL-300 Certification",
    category: "certificates",
    description: "Certified data modeler and report author skilled in DAX metrics, gateway schedules, and interactive visual story dashboards.",
    tag: "Data Analysis",
    year: "2024",
    rarity: "ultra-rare",
    element: "lightning",
    hp: 110,
    stage: "Expert",
    illustrator: "Business Intelligence",
    skills: ["DAX Query formulation", "Star Schema modeling", "RLS Security", "Power BI Gateway"],
    technologies: ["Power BI Desktop", "DAX Studio", "SQL", "M-Query"],
    responsibilities: [
      "Capable of writing complex, performant DAX equations (e.g., Year-over-Year calculations, moving averages, and cumulative totals).",
      "Configured scheduled online gateway updates to keep business team mobile charts synchronized with internal database lakes."
    ],
    attacks: [
      {
        name: "DAX Execution",
        damage: "110",
        cost: ["lightning", "lightning"],
        description: "Aggregates complex company KPIs in seconds. This attack inflicts massive logic damage to stale reporting tools."
      }
    ]
  },
  {
    id: "cert-erp",
    title: "ERP Systems Specialist",
    subtitle: "Enterprise Resource Trainer",
    category: "certificates",
    description: "Expertise in managing inventory ledgers, bill of materials (BOM), and sales dispatch logs inside standard ERP ecosystems.",
    tag: "Enterprise",
    year: "2023",
    rarity: "rare",
    element: "metal",
    hp: 120,
    stage: "Basic",
    illustrator: "Oracle Desk",
    skills: ["Material Master Records", "Purchase Orders (PO)", "BOM Restructures", "Inventory Cycle Counting"],
    technologies: ["SAP ERP", "Oracle NetSuite", "Odoo Inventory"],
    responsibilities: [
      "Managed thousands of SKU line items, guaranteeing inventory alignment between physical quantities and digital stock cards.",
      "Identified and repaired duplicate invoice entry loops inside enterprise material requisitions."
    ],
    attacks: [
      {
        name: "BOM Reconciliation",
        damage: "50+",
        cost: ["metal"],
        description: "Heals 30 HP to your team by reconciling bills of materials. Deals extra damage if supply matches production demand."
      }
    ]
  },
  {
    id: "cert-english",
    title: "English Professional",
    subtitle: "C2 Proficient Assessment",
    category: "certificates",
    description: "Certified advanced command, allowing seamless professional collaboration, translation, and high-stakes negotiation.",
    tag: "Language",
    year: "2018",
    rarity: "uncommon",
    element: "colorless",
    hp: 90,
    stage: "Basic",
    illustrator: "Linguistic Center",
    skills: ["Advanced Translation", "Simultaneous Interpretation", "Persuasive Presentation", "Technical Academic Editing"],
    technologies: ["Word Press", "CAT translation suites"],
    responsibilities: [
      "Evaluated as Level C2 (highest native-like benchmark) in reading comprehension, grammar structure, and speech synthesis.",
      "Translated academic papers for submission to international Q1 journals, securing successful publications."
    ],
    attacks: [
      {
        name: "Eloquent Speech",
        damage: "40",
        cost: ["colorless"],
        description: "Enchants adversaries with crystalline vocabulary. Prevents them from attacking on their next turn."
      }
    ]
  },

  // --- ACHIEVEMENTS (A1-03) ---
  {
    id: "achieve-material",
    title: "Process Improvement",
    subtitle: "PT. Universal Luggage Indonesia",
    category: "achievements",
    description: "Restructured material buffers and inventory schedules, optimizing manufacturing efficiency and stock stability.",
    tag: "Efficiency Award",
    year: "2024",
    rarity: "crown",
    element: "fire",
    hp: 200,
    stage: "Expert",
    illustrator: "Kaizen Circle",
    skills: ["MRP Schedule Restructures", "Scrap Reduction", "Lean Six Sigma", "Warehouse Traffic Control"],
    technologies: ["Advanced Excel", "SAP Logistics"],
    responsibilities: [
      "Analyzed and redesigned physical material routes in the assembly segment, shortening average preparation times from warehouse to line by 20%.",
      "Co-authored the factory's unified Kaizen guidelines, reducing excessive packaging waste and saving material expenditures."
    ],
    achievements: [
      "Reduced raw stock deviation levels to a record-low under 0.5%."
    ],
    attacks: [
      {
        name: "Kaizen Slash",
        damage: "150",
        cost: ["fire", "fire", "colorless"],
        description: "Eliminates wasteful idle steps immediately. Cuts operational expenses down in a single swipe."
      }
    ]
  },
  {
    id: "achieve-automation",
    title: "Automation Champion",
    subtitle: "Reporting Efficiency Project",
    category: "achievements",
    description: "Built automated data ingestion pipelines that completely transformed old-school operational reports.",
    tag: "VBA & PowerBI",
    year: "2024",
    rarity: "ultra-rare",
    element: "fire",
    hp: 170,
    stage: "Basic",
    illustrator: "Robotics Terminal",
    skills: ["Data Stream Piping", "Dynamic VBA Scripting", "Dashboard Auto-Refresh", "User Interface Customization"],
    technologies: ["VBA", "Power Automate", "Power BI Desktop", "Python"],
    responsibilities: [
      "Conceptualized and developed an operational spreadsheet macro tool that is utilized by three neighboring departments.",
      "Configured scheduled dashboard updates, eliminating the need to physically download and merge 14 CSV attachments daily."
    ],
    achievements: [
      "Saved a cumulative 25+ staff-hours every week across operational planning teams."
    ],
    attacks: [
      {
        name: "Macro Discharge",
        damage: "120",
        cost: ["fire", "lightning"],
        description: "Fires a surge of automated requests. Overpowers lagging manual legacy logs instantly."
      }
    ]
  },
  {
    id: "achieve-awards",
    title: "Academic Honor",
    subtitle: "Outstanding Teacher & Scholar",
    category: "achievements",
    description: "Received high teaching citations and public speaking accolades during professional academic services.",
    tag: "Distinction",
    year: "2020",
    rarity: "rare",
    element: "water",
    hp: 120,
    stage: "Basic",
    illustrator: "Auditorium Stage",
    skills: ["Professional Speech", "Competitive Debate", "Empathetic Mentoring", "Content Structuring"],
    technologies: ["Presentation Software", "Video Systems"],
    responsibilities: [
      "Winner of Outstanding Teacher Mentorship for guidance given to competitive student debate models."
    ],
    attacks: [
      {
        name: "Inspiring Presence",
        damage: "50",
        cost: ["water", "colorless"],
        description: "Shares positive inspiration. Draws 2 extra cards (recharging ideas) directly into active mental inventory."
      }
    ]
  },

  // --- OTHER EXPERIENCE (A1-04) ---
  {
    id: "other-freelance",
    title: "Freelance Analyst",
    subtitle: "Data & Logistics Consultant",
    category: "other-exp",
    description: "Built custom tracking models, dashboards, and cleaning frameworks for boutique retail and ecommerce clients.",
    tag: "Independent",
    year: "2021 - Present",
    rarity: "rare",
    element: "grass",
    hp: 140,
    stage: "Basic",
    illustrator: "Freelance Hub",
    skills: ["Bespoke Analysis", "Client Consulting", "Dynamic Charting", "Database Cleanup"],
    technologies: ["Python", "Pandas", "Power BI", "Google Sheets API"],
    responsibilities: [
      "Created custom dashboard modules tracking monthly sales conversion, logistics expenditure, and order lead times.",
      "Delivered 1-on-1 analytical consultations to small business owners, assisting in identifying unprofitable stock items."
    ],
    attacks: [
      {
        name: "Insight Harvest",
        damage: "70",
        cost: ["grass", "colorless"],
        description: "Discovers hidden variables in target databases. Highlights critical profit loss areas immediately."
      }
    ]
  },
  {
    id: "other-tutor",
    title: "Academic Tutor",
    subtitle: "Independent Language & Tech Tutor",
    category: "other-exp",
    description: "Provided personalized tutoring in conversational fluency, professional writing, and basic statistical spreadsheets.",
    tag: "Coaching",
    year: "2018 - Present",
    rarity: "uncommon",
    element: "grass",
    hp: 110,
    stage: "Basic",
    illustrator: "Coffee Shop Board",
    skills: ["Individualized Learning Path", "Patience", "Interactive Coding Basics", "Goal setting"],
    technologies: ["Zoom", "Notion", "Google Drive"],
    responsibilities: [
      "Instructed 40+ personalized students, customizing curricula specifically around their individual learning speeds and goals.",
      "Assisted professionals in translating resume profiles, netting them recruitment interviews in multinational logistics firms."
    ],
    attacks: [
      {
        name: "Patience Barrier",
        damage: "40",
        cost: ["grass"],
        description: "Protects team by clarifying complex concepts. Blocks 30 damage from incoming confusing terms."
      }
    ]
  },

  // --- EDUCATIONS (A1-05) ---
  {
    id: "edu-unnes",
    title: "Bachelor of English Education",
    subtitle: "Universitas Negeri Semarang",
    category: "educations",
    description: "Rigorous curriculum focused on linguistics, pedagogy, instructional material designs, and logical research.",
    tag: "Degree",
    year: "2013 - 2017",
    rarity: "ultra-rare",
    element: "psychic",
    hp: 160,
    stage: "Basic",
    illustrator: "Sekaran Campus",
    skills: ["Educational Psychology", "Academic Literacy", "Quantitative Research Methods", "Presentation Crafting"],
    technologies: ["SPSS", "Microsoft Office Pro Collection"],
    responsibilities: [
      "Completed undergraduate thesis modeling the quantitative effectiveness of game-based interactive tests on retention.",
      "Active leader in Student Guild council activities, organizing major debate workshops and language festivals."
    ],
    attacks: [
      {
        name: "Academic Surge",
        damage: "90",
        cost: ["psychic", "colorless"],
        description: "Applies statistical analysis using SPSS. Confuses logical errors and overrides biased assumptions."
      }
    ]
  },

  // --- SOCIAL MEDIA (A1-06) ---
  {
    id: "social-linkedin",
    title: "LinkedIn Card",
    subtitle: "Shafa Millah Ahmad",
    category: "socials",
    description: "Let's connect! Direct gateway to professional network, posts about PPIC improvements, dashboards, and operations.",
    tag: "Professional Links",
    year: "Active",
    rarity: "crown",
    element: "water",
    hp: 200,
    stage: "Supporter",
    illustrator: "Social Net",
    skills: ["Professional Networking", "Logistics Discussion", "Insight Sharing", "Career Collaboration"],
    technologies: ["LinkedIn Client"],
    detailsUrl: "https://www.linkedin.com/in/shafamillah", // standard target link
    attacks: [
      {
        name: "Connect Requests",
        cost: ["water"],
        description: "Invites Shafa directly to your professional circle. Activates discussions regarding SCM positions."
      }
    ]
  },
  {
    id: "social-github",
    title: "GitHub Repo Card",
    subtitle: "Repository & Automation Lab",
    category: "socials",
    description: "Visual vault storing coding assets, custom Python spreadsheet scripts, Power BI layouts, and web templates.",
    tag: "Repository Links",
    year: "Active",
    rarity: "ultra-rare",
    element: "metal",
    hp: 180,
    stage: "Supporter",
    illustrator: "Octocat Arena",
    skills: ["Version Control", "Script Sharing", "Open Source Contribution", "TypeScript Portfolio Work"],
    technologies: ["Git", "GitHub"],
    detailsUrl: "https://github.com/shmileahmad", // placeholder standard user link or dynamic URL
    attacks: [
      {
        name: "Git Clone",
        cost: ["metal"],
        description: "Downloads workspace projects to the browser. Instantly launches the active code repositories."
      }
    ]
  },
  {
    id: "social-email",
    title: "Direct Mail Card",
    subtitle: "shmile.ahmad@gmail.com",
    category: "socials",
    description: "The official path for recruiting, scheduling virtual calls, or discussing consulting projects. Responds within 24 hours.",
    tag: "Contact Direct",
    year: "Always On",
    rarity: "ultra-rare",
    element: "fire",
    hp: 150,
    stage: "Supporter",
    illustrator: "SMTP Terminal",
    skills: ["Official Inquiries", "Interview Schedulers", "Project Proposals", "Career Alignment Discussions"],
    technologies: ["Gmail", "Outlook", "SMTP"],
    detailsUrl: "mailto:shmile.ahmad@gmail.com",
    attacks: [
      {
        name: "Send Proposal",
        cost: ["fire"],
        description: "Dispatches a high-priority recruitment proposal message directly to Shafa's mobile device notification stream."
      }
    ]
  },
  {
    id: "social-whatsapp",
    title: "WhatsApp Chat Card",
    subtitle: "Instant Messenger Contact",
    category: "socials",
    description: "Direct instant communication connection. Tap to launch chat and discuss immediate supply-chain freelance support.",
    tag: "Instant Message",
    year: "2026",
    rarity: "rare",
    element: "grass",
    hp: 140,
    stage: "Supporter",
    illustrator: "Message Feed",
    skills: ["Real-time Sync", "Direct Q&A", "Freelance Quick Queries", "Emergency Dispatch Scheduling"],
    technologies: ["WhatsApp Web", "SMS Network"],
    detailsUrl: "https://wa.me/6281234567890", // dummy default wa.me with professional style
    attacks: [
      {
        name: "Broadcast Alert",
        cost: ["grass"],
        description: "Opens an instant live chat room. Starts high-speed messaging regarding logistics consultant audits."
      }
    ]
  }
];
