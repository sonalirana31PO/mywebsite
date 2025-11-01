export const resume = {
  person: {
    name: "Sonali Rana",
    role: "Product Manager | SaaS & B2B Platforms | Turning Data-Driven Insight into Scalable Impact",
    phone: "+49 15753301888",
    email: "Sonalirana31@gmail.com",
    location: "Hamburg (Willing to move)",
    linkedin: "https://www.linkedin.com/in/sonalirana31"
  },

  summary:
    "Results-oriented Product Manager with 4+ years of experience managing complex SaaS and B2B product ecosystems. Combines technical fluency with strategic execution to deliver measurable outcomes—improving delivery speed, user satisfaction, and business ROI. Experienced in defining KPIs, shaping product vision, and leading cross-functional teams through iterative discovery, delivery, and optimisation. Certified Product Owner (PMI-ACP) with a strong interest in harnessing AI and AR to transform operational processes into intelligent, user-centric solutions.",

  achievements: [
    {
      title: "Seamless Delivery Improvement",
      detail: "Increased user satisfaction by 25% through seamless delivery of product updates based on feedback analysis."
    },
    {
      title: "Customer Advocacy Impact",
      detail: "Achieved a 45% rise in positive reviews by advocating for customer feedback implementation in product design."
    },
    {
      title: "Seamless Delivery Efficiency",
      detail: "Streamlined product launch processes, reducing time-to-market by 20% via effective team collaboration."
    }
  ],

  training: [
    {
      name: "Product Management Bootcamp",
      provider: "Neue-Fischer",
      start: "2025-09",
      end: "Present"
    }
  ],

  experience: [
    {
      role: "Software Requirement Engineer / Product Manager",
      company: "Alten GmbH (ZF Group)",
      location: "Munich, Germany",
      start: "2022-03",
      end: "2025-05",
      summary:
        "Engineering and IT services provider for automotive, aerospace, and tech industries.",
      bullets: [
        "Managed iterative refinement of major digital platform features with clear value definition and success criteria.",
        "Drove continuous development aligned to B2B operational needs and company goals.",
        "Collaborated across IT, R&D, and Sales to build the roadmap and ensure high-quality implementation.",
        "Led problem definition and risk/dependency management in Scrum/Kanban environments.",
        "Made insight-led decisions by analysing user behaviour and KPIs; demonstrated strong analytical and data-driven thinking."
      ]
    },
    {
      role: "Product Manager",
      company: "Indolux Electronics Private Limited",
      location: "Indore, India",
      start: "2017-06",
      end: "2018-10",
      summary:
        "Manufacturer/distributor of electronic solutions for B2B industrial clients.",
      bullets: [
        "Maintained close cooperation with engineering and suppliers to streamline product integration.",
        "Provided operational support to technical teams; gained exposure to distributed systems concepts in production.",
        "Developed and delivered internal training; simplified complex topics for broader stakeholders.",
        "Balanced engineering feasibility and business impact in sprint planning to improve cadence and satisfaction.",
        "Recorded enterprise workflows and designed backlog-ready CRM user stories for internal platform enhancement.",
        "Translated stakeholder feedback (Sales/business) into structured user stories, reducing rework by 20%."
      ]
    },
    {
      role: "Internship Trainee (Master's Program)",
      company: "IAV GmbH",
      location: "Munich, Germany",
      start: "2020-07",
      end: "2021-07",
      summary:
        "Automotive software and engineering solutions provider.",
      bullets: [
        "Built a Python-based data processing prototype for Active Noise Cancellation (ANC).",
        "Benchmarked market trends; improved strategy by 15% through analytical validation of product decisions.",
        "Resolved software/hardware mismatches; implemented version-based upgrades for reliability.",
        "Studied and published architecture design for in-car communication; documented integration constraints."
      ]
    }
  ],

  education: [
    {
      degree: "Master of Science (MS), Electrical and Electronics Engineering",
      institution: "HSB Hochschule Bremen – City University of Applied Sciences",
      start: "2018-10",
      end: "2021-10"
    },
    {
      degree: "Bachelor of Engineering (BE), Electrical, Electronics and Communications Engineering",
      institution: "University Institute of Technology, RGPV Bhopal",
      start: "2013-08",
      end: "2017-06"
    }
  ],

  languages: [
    { name: "English", level: "Proficient" },
    { name: "German", level: "Intermediate" },
    { name: "Hindi", level: "Native" }
  ],

  skills: [
    "Scrum","CRM","Microsoft Dynamics 365","API Design","B2B SaaS","JIRA","Backbone","Confluence","SAP","Python",
    "UI/UX Collaboration","SQL","Product Strategy","Backlog Grooming","Sprint Planning","QA Testing","A/B Testing",
    "Miro","Figma","Kanban","Excel","Analyzer","Doors","Vector Tools","ISO 26262","UML","Agile","KPI Tracking",
    "Ecommerce","Google Sheets","Spreadsheets","Word Processing","Microsoft Office","Gmail","Cold Calling",
    "Google Analytics","HubSpot","Webex","Instagram","Wireframes","Middleware","PMP","Leadership","Problem-Solving",
    "Microsoft Excel","Microsoft PowerPoint","Creativity","Initiative","Adaptability","Presentation Skills","Negotiation",
    "Continuous Learning","Adobe Photoshop","Interior Design","Ethernet","SuccessFactors","Resilience","Organizational Skills",
    "Liquid Integrity","Cybersecurity","REST","ERP","PLM","Kafka","IIoT","Emotional Intelligence","Xing","Visio","Draw.io",
    "CPQ","Instrumentation","Quantum","Self-Motivation","Conflict Resolution","Coaching","E-Learning","LMS","Blockchain",
    "Sketch","Microservices","Accountability","Attention to Detail","Apple iOS","TeamViewer","Digitalization","Maximizer"
  ],

  certifications: [
    {
      name: "IREB Certified Professional for Requirements Engineering",
      issuer: "International Requirements Engineering Board (IREB)"
    },
    {
      name: "PMI Agile Certified Practitioner (PMI-ACP)",
      issuer: "Offered by: Project Management Institute (PMI)"
    }
  ],

  volunteering: [
    {
      role: "Co-Founder",
      organization: "PAUSAGLACIAR",
      location: "Lisbon, Portugal",
      start: "2024-11",
      end: "Present",
      bullets: [
        "Partnered with design and development; applied UX best practices.",
        "Owned a SaaS lifecycle end-to-end in B2C/B2B contexts; demonstrated entrepreneurial drive.",
        "Balanced feasibility and innovation to deliver valuable, technically sound outcomes.",
        "Championed customer insights; turned interviews into clear requirements and priorities.",
        "Defined product vision and strategy; collaborated cross-functionally in a dynamic (FinTech-like) setting."
      ]
    },
    {
      role: "Community Contributor (Volunteer)",
      organization: "Women in Tech",
      location: "Hamburg, Germany",
      start: "2023",
      end: "Present",
      bullets: [
        "Organised workshops and networking events supporting women entering tech/product roles.",
        "Mentored juniors on product thinking, agile processes, and career development."
      ]
    }
  ],

  assets: {
    pdfUrl: "/SonaliRanaResume_PM.pdf"
  },

  references: [
    {
      name: "Reference Available Upon Request",
      email: "reference@example.com"
    }
  ]
} as const;

export type Resume = typeof resume;
export type Experience = Resume['experience'][number];
export type Education = Resume['education'][number];
export type Language = Resume['languages'][number];
export type Certification = Resume['certifications'][number];
export type Achievement = Resume['achievements'][number];
export type Training = Resume['training'][number];
export type Volunteering = Resume['volunteering'][number];
export type Reference = Resume['references'][number];
