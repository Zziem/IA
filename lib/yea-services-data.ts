export interface JobListing {
  id: string
  title: string
  company: string
  location: string
  type: "full-time" | "part-time" | "contract" | "apprenticeship"
  category: string
  salary: {
    min: number
    max: number
    currency: string
  }
  description: string
  requirements: string[]
  benefits: string[]
  applicationDeadline: string
  postedDate: string
  isGovernment: boolean
  contactEmail: string
  contactPhone: string
}

export interface Internship {
  id: string
  title: string
  organization: string
  location: string
  duration: string
  category: string
  stipend: number
  description: string
  requirements: string[]
  learningOutcomes: string[]
  applicationDeadline: string
  startDate: string
  isRemote: boolean
  mentorshipIncluded: boolean
  certificateProvided: boolean
}

export interface BusinessProgram {
  id: string
  title: string
  description: string
  duration: string
  category: string
  fundingAmount: {
    min: number
    max: number
    currency: string
  }
  eligibilityRequirements: string[]
  programBenefits: string[]
  applicationProcess: string[]
  successStories: number
  graduationRate: number
  applicationDeadline: string
  nextCohortStart: string
  isOnline: boolean
  mentorshipIncluded: boolean
}

// Job Listings Data
export const jobListings: JobListing[] = [
  {
    id: "job-001",
    title: "Digital Marketing Assistant",
    company: "Ghana Tourism Authority",
    location: "Accra, Greater Accra",
    type: "full-time",
    category: "Marketing & Communications",
    salary: {
      min: 1500,
      max: 2500,
      currency: "GHS",
    },
    description:
      "Join our dynamic team to promote Ghana's tourism industry through digital channels. You'll work on social media campaigns, content creation, and online marketing strategies to showcase Ghana's rich cultural heritage and tourist attractions.",
    requirements: [
      "Bachelor's degree in Marketing, Communications, or related field",
      "2+ years experience in digital marketing",
      "Proficiency in social media platforms and analytics tools",
      "Strong written and verbal communication skills in English",
      "Knowledge of local languages (Twi, Ga, Ewe) is an advantage",
      "Creative thinking and problem-solving skills",
    ],
    benefits: [
      "Competitive salary with annual increments",
      "Health insurance coverage",
      "Professional development opportunities",
      "Flexible working arrangements",
      "Travel opportunities within Ghana",
      "Performance-based bonuses",
    ],
    applicationDeadline: "2024-02-15",
    postedDate: "2024-01-15",
    isGovernment: true,
    contactEmail: "careers@ghanatoursim.gov.gh",
    contactPhone: "+233-302-666314",
  },
  {
    id: "job-002",
    title: "Agricultural Extension Officer",
    company: "Ministry of Food and Agriculture",
    location: "Kumasi, Ashanti Region",
    type: "full-time",
    category: "Agriculture & Environment",
    salary: {
      min: 1800,
      max: 2800,
      currency: "GHS",
    },
    description:
      "Support smallholder farmers in adopting modern agricultural practices and technologies. Provide technical assistance, conduct training programs, and facilitate access to agricultural inputs and markets.",
    requirements: [
      "Bachelor's degree in Agriculture, Agronomy, or related field",
      "3+ years experience in agricultural extension services",
      "Knowledge of local farming practices and crops",
      "Ability to work in rural communities",
      "Valid driver's license",
      "Fluency in local languages",
    ],
    benefits: [
      "Government salary scale with allowances",
      "Housing allowance",
      "Transportation provided",
      "Health and life insurance",
      "Pension scheme",
      "Training and capacity building opportunities",
    ],
    applicationDeadline: "2024-02-20",
    postedDate: "2024-01-10",
    isGovernment: true,
    contactEmail: "recruitment@mofa.gov.gh",
    contactPhone: "+233-302-663396",
  },
  {
    id: "job-003",
    title: "Software Developer",
    company: "Zeepay Ghana Limited",
    location: "Accra, Greater Accra",
    type: "full-time",
    category: "Information Technology",
    salary: {
      min: 3000,
      max: 5500,
      currency: "GHS",
    },
    description:
      "Develop and maintain mobile and web applications for our fintech platform. Work with cutting-edge technologies to build scalable solutions that serve millions of users across Africa.",
    requirements: [
      "Bachelor's degree in Computer Science or related field",
      "3+ years experience in software development",
      "Proficiency in JavaScript, React, Node.js",
      "Experience with mobile app development (React Native/Flutter)",
      "Knowledge of database systems (MongoDB, PostgreSQL)",
      "Understanding of API development and integration",
    ],
    benefits: [
      "Competitive salary package",
      "Stock options",
      "Health insurance for employee and family",
      "Flexible working hours",
      "Remote work options",
      "Professional development budget",
      "Modern office facilities",
    ],
    applicationDeadline: "2024-02-25",
    postedDate: "2024-01-20",
    isGovernment: false,
    contactEmail: "careers@zeepay.com",
    contactPhone: "+233-302-123456",
  },
  {
    id: "job-004",
    title: "Renewable Energy Technician",
    company: "Energy Commission of Ghana",
    location: "Tamale, Northern Region",
    type: "apprenticeship",
    category: "Energy & Environment",
    salary: {
      min: 800,
      max: 1200,
      currency: "GHS",
    },
    description:
      "Learn to install, maintain, and repair solar panels and other renewable energy systems. This apprenticeship program combines classroom learning with hands-on field experience.",
    requirements: [
      "Senior High School certificate or equivalent",
      "Basic understanding of electrical systems",
      "Physical fitness for outdoor work",
      "Willingness to learn and work in teams",
      "Age between 18-35 years",
      "No prior experience required",
    ],
    benefits: [
      "Monthly stipend during training",
      "Certification upon completion",
      "Job placement assistance",
      "Tools and equipment provided",
      "Health insurance coverage",
      "Career advancement opportunities",
    ],
    applicationDeadline: "2024-03-01",
    postedDate: "2024-01-25",
    isGovernment: true,
    contactEmail: "apprenticeship@energycom.gov.gh",
    contactPhone: "+233-302-813755",
  },
  {
    id: "job-005",
    title: "Fashion Design Assistant",
    company: "Kente Weavers Association",
    location: "Bonwire, Ashanti Region",
    type: "apprenticeship",
    category: "Arts & Crafts",
    salary: {
      min: 500,
      max: 800,
      currency: "GHS",
    },
    description:
      "Learn traditional Kente weaving techniques while incorporating modern fashion design principles. Preserve cultural heritage while creating contemporary fashion pieces.",
    requirements: [
      "Interest in fashion and traditional crafts",
      "Basic sewing skills preferred",
      "Creativity and attention to detail",
      "Respect for cultural traditions",
      "Age between 16-30 years",
      "Commitment to 2-year program",
    ],
    benefits: [
      "Learn from master weavers",
      "Monthly allowance",
      "Materials and tools provided",
      "Market access for finished products",
      "Cultural preservation certificate",
      "Business development training",
    ],
    applicationDeadline: "2024-02-28",
    postedDate: "2024-01-18",
    isGovernment: false,
    contactEmail: "info@kenteweavers.org",
    contactPhone: "+233-322-022345",
  },
  {
    id: "job-006",
    title: "Banking Operations Apprentice",
    company: "Ghana Commercial Bank",
    location: "Cape Coast, Central Region",
    type: "apprenticeship",
    category: "Finance & Banking",
    salary: {
      min: 1000,
      max: 1500,
      currency: "GHS",
    },
    description:
      "Learn banking operations, customer service, and financial services in Ghana's leading commercial bank. Gain practical experience in various banking departments.",
    requirements: [
      "Senior High School certificate with good grades",
      "Basic mathematics and English proficiency",
      "Customer service orientation",
      "Integrity and trustworthiness",
      "Age between 18-25 years",
      "Interest in banking and finance",
    ],
    benefits: [
      "Comprehensive banking training",
      "Monthly stipend with increments",
      "Health insurance coverage",
      "Career progression opportunities",
      "Professional banking certification",
      "Mentorship from experienced bankers",
    ],
    applicationDeadline: "2024-03-05",
    postedDate: "2024-01-22",
    isGovernment: false,
    contactEmail: "careers@gcb.com.gh",
    contactPhone: "+233-302-664910",
  },
  {
    id: "job-007",
    title: "Healthcare Assistant",
    company: "Korle-Bu Teaching Hospital",
    location: "Accra, Greater Accra",
    type: "apprenticeship",
    category: "Healthcare",
    salary: {
      min: 900,
      max: 1400,
      currency: "GHS",
    },
    description:
      "Support healthcare delivery in Ghana's premier teaching hospital. Learn patient care, medical administration, and healthcare support services.",
    requirements: [
      "Senior High School certificate",
      "Basic science background preferred",
      "Compassionate and caring nature",
      "Physical and emotional resilience",
      "Age between 18-30 years",
      "Commitment to healthcare service",
    ],
    benefits: [
      "Healthcare training certification",
      "Monthly allowance",
      "Medical insurance coverage",
      "Career advancement in healthcare",
      "Exposure to modern medical practices",
      "Continuing education opportunities",
    ],
    applicationDeadline: "2024-03-10",
    postedDate: "2024-01-28",
    isGovernment: true,
    contactEmail: "hr@kbth.gov.gh",
    contactPhone: "+233-302-665401",
  },
  {
    id: "job-008",
    title: "Automotive Technician Apprentice",
    company: "Toyota Ghana Company Limited",
    location: "Tema, Greater Accra",
    type: "apprenticeship",
    category: "Automotive & Engineering",
    salary: {
      min: 800,
      max: 1300,
      currency: "GHS",
    },
    description:
      "Learn automotive repair, maintenance, and diagnostics with modern Toyota vehicles. Gain hands-on experience with the latest automotive technologies.",
    requirements: [
      "Technical/Vocational school certificate preferred",
      "Basic mechanical aptitude",
      "Physical fitness for manual work",
      "Problem-solving skills",
      "Age between 18-28 years",
      "Willingness to work with tools and machinery",
    ],
    benefits: [
      "Toyota certified training",
      "Monthly stipend with performance bonuses",
      "Tools and equipment provided",
      "Job placement upon completion",
      "International certification opportunities",
      "Career growth in automotive industry",
    ],
    applicationDeadline: "2024-03-15",
    postedDate: "2024-02-01",
    isGovernment: false,
    contactEmail: "apprenticeship@toyota.com.gh",
    contactPhone: "+233-303-211100",
  },
]

// Internship Opportunities Data
export const internshipOpportunities: Internship[] = [
  {
    id: "intern-001",
    title: "Data Analytics Intern",
    organization: "Ghana Statistical Service",
    location: "Accra, Greater Accra",
    duration: "6 months",
    category: "Data Science & Analytics",
    stipend: 800,
    description:
      "Gain hands-on experience in data collection, analysis, and visualization. Work on national surveys and contribute to Ghana's statistical database while learning from experienced statisticians.",
    requirements: [
      "Currently pursuing or recently completed degree in Statistics, Mathematics, or related field",
      "Proficiency in Excel and basic statistical software",
      "Strong analytical and problem-solving skills",
      "Attention to detail and accuracy",
      "Good communication skills",
      "Interest in public service",
    ],
    learningOutcomes: [
      "Statistical data collection methods",
      "Data cleaning and validation techniques",
      "Statistical analysis using SPSS/R",
      "Report writing and presentation skills",
      "Understanding of national statistical systems",
      "Project management basics",
    ],
    applicationDeadline: "2024-02-10",
    startDate: "2024-03-01",
    isRemote: false,
    mentorshipIncluded: true,
    certificateProvided: true,
  },
  {
    id: "intern-002",
    title: "Digital Health Innovation Intern",
    organization: "Ghana Health Service",
    location: "Accra, Greater Accra",
    duration: "4 months",
    category: "Healthcare Technology",
    stipend: 1000,
    description:
      "Support the development and implementation of digital health solutions. Work on telemedicine platforms, health information systems, and mobile health applications.",
    requirements: [
      "Background in Computer Science, Health Informatics, or related field",
      "Basic programming knowledge (Python, JavaScript)",
      "Understanding of healthcare systems",
      "Interest in digital health innovations",
      "Strong research and documentation skills",
      "Ability to work with healthcare professionals",
    ],
    learningOutcomes: [
      "Health information system design",
      "Telemedicine platform development",
      "Healthcare data privacy and security",
      "User experience design for healthcare",
      "Digital health policy understanding",
      "Cross-functional team collaboration",
    ],
    applicationDeadline: "2024-02-18",
    startDate: "2024-03-15",
    isRemote: true,
    mentorshipIncluded: true,
    certificateProvided: true,
  },
  {
    id: "intern-003",
    title: "Sustainable Agriculture Research Intern",
    organization: "Council for Scientific and Industrial Research",
    location: "Legon, Greater Accra",
    duration: "8 months",
    category: "Agricultural Research",
    stipend: 900,
    description:
      "Conduct research on sustainable farming practices, climate-smart agriculture, and crop improvement. Contribute to Ghana's food security initiatives through scientific research.",
    requirements: [
      "Degree in Agriculture, Environmental Science, or related field",
      "Research experience or strong interest in research",
      "Knowledge of agricultural practices in Ghana",
      "Laboratory skills preferred",
      "Ability to work in field conditions",
      "Strong written and verbal communication",
    ],
    learningOutcomes: [
      "Agricultural research methodologies",
      "Climate-smart farming techniques",
      "Laboratory analysis skills",
      "Scientific writing and publication",
      "Field data collection methods",
      "Sustainable agriculture principles",
    ],
    applicationDeadline: "2024-02-22",
    startDate: "2024-04-01",
    isRemote: false,
    mentorshipIncluded: true,
    certificateProvided: true,
  },
  {
    id: "intern-004",
    title: "Fintech Product Development Intern",
    organization: "MTN Mobile Money Ghana",
    location: "Accra, Greater Accra",
    duration: "6 months",
    category: "Financial Technology",
    stipend: 1200,
    description:
      "Join our product team to develop innovative mobile money solutions. Work on user experience design, product testing, and market research for financial inclusion initiatives.",
    requirements: [
      "Background in Business, Computer Science, or related field",
      "Understanding of mobile money and digital payments",
      "User experience design interest",
      "Market research skills",
      "Creative problem-solving abilities",
      "Knowledge of Ghana's financial landscape",
    ],
    learningOutcomes: [
      "Product development lifecycle",
      "User experience research and design",
      "Financial technology regulations",
      "Market analysis and competitive research",
      "Agile development methodologies",
      "Digital financial services",
    ],
    applicationDeadline: "2024-02-12",
    startDate: "2024-03-01",
    isRemote: false,
    mentorshipIncluded: true,
    certificateProvided: true,
  },
  {
    id: "intern-005",
    title: "Environmental Conservation Intern",
    organization: "Environmental Protection Agency",
    location: "Cape Coast, Central Region",
    duration: "5 months",
    category: "Environmental Science",
    stipend: 750,
    description:
      "Support environmental monitoring and conservation efforts along Ghana's coast. Work on marine protection, waste management, and environmental impact assessments.",
    requirements: [
      "Degree in Environmental Science, Biology, or related field",
      "Interest in marine and coastal conservation",
      "Physical fitness for fieldwork",
      "Basic knowledge of environmental regulations",
      "Photography and documentation skills",
      "Ability to work with local communities",
    ],
    learningOutcomes: [
      "Environmental impact assessment methods",
      "Marine conservation techniques",
      "Community engagement strategies",
      "Environmental monitoring tools",
      "Policy development and implementation",
      "Sustainable development practices",
    ],
    applicationDeadline: "2024-02-20",
    startDate: "2024-03-15",
    isRemote: false,
    mentorshipIncluded: true,
    certificateProvided: true,
  },
]

// Business Journey Programs Data
export const businessPrograms: BusinessProgram[] = [
  {
    id: "biz-001",
    title: "Youth Agribusiness Accelerator",
    description:
      "Transform your agricultural ideas into profitable businesses. This comprehensive program provides training, mentorship, and funding to young entrepreneurs in the agriculture value chain, from farming to food processing and marketing.",
    duration: "12 months",
    category: "Agriculture & Food Processing",
    fundingAmount: {
      min: 5000,
      max: 50000,
      currency: "GHS",
    },
    eligibilityRequirements: [
      "Age between 18-35 years",
      "Ghanaian citizen or permanent resident",
      "High school certificate or equivalent",
      "Viable agricultural business idea",
      "Commitment to complete the full program",
      "Willingness to mentor other young entrepreneurs",
    ],
    programBenefits: [
      "Seed funding up to GHS 50,000",
      "12 months of intensive business training",
      "One-on-one mentorship with successful entrepreneurs",
      "Access to modern farming equipment and technology",
      "Market linkage and distribution networks",
      "Financial literacy and business management training",
      "Legal and regulatory compliance support",
      "Ongoing technical assistance for 2 years",
    ],
    applicationProcess: [
      "Submit online application with business plan",
      "Attend virtual information session",
      "Complete business assessment test",
      "Participate in panel interview",
      "Present business pitch to selection committee",
      "Complete due diligence and background check",
      "Sign program agreement and receive funding",
    ],
    successStories: 156,
    graduationRate: 78,
    applicationDeadline: "2024-03-15",
    nextCohortStart: "2024-04-15",
    isOnline: false,
    mentorshipIncluded: true,
  },
  {
    id: "biz-002",
    title: "Digital Innovation Hub",
    description:
      "Launch your tech startup with comprehensive support in software development, digital marketing, and business scaling. Focus on creating digital solutions that address local challenges while building globally competitive businesses.",
    duration: "18 months",
    category: "Technology & Innovation",
    fundingAmount: {
      min: 10000,
      max: 100000,
      currency: "GHS",
    },
    eligibilityRequirements: [
      "Age between 20-40 years",
      "Technical background or strong interest in technology",
      "Innovative digital business concept",
      "Basic programming knowledge preferred",
      "Team of 2-4 co-founders",
      "Scalable business model",
    ],
    programBenefits: [
      "Equity-free funding up to GHS 100,000",
      "Access to state-of-the-art co-working space",
      "Technical mentorship from industry experts",
      "Product development and testing support",
      "Investor pitch preparation and connections",
      "Legal and intellectual property guidance",
      "Market validation and customer development",
      "International market expansion support",
    ],
    applicationProcess: [
      "Submit detailed application with prototype/MVP",
      "Technical assessment and code review",
      "Team interview and compatibility assessment",
      "Market validation presentation",
      "Final pitch to investment committee",
      "Legal documentation and equity agreements",
      "Program onboarding and workspace allocation",
    ],
    successStories: 89,
    graduationRate: 85,
    applicationDeadline: "2024-02-28",
    nextCohortStart: "2024-04-01",
    isOnline: true,
    mentorshipIncluded: true,
  },
  {
    id: "biz-003",
    title: "Women in Business Empowerment Program",
    description:
      "Specifically designed for women entrepreneurs, this program addresses unique challenges faced by women in business while providing comprehensive support for business development, leadership skills, and market access.",
    duration: "10 months",
    category: "Women Entrepreneurship",
    fundingAmount: {
      min: 3000,
      max: 30000,
      currency: "GHS",
    },
    eligibilityRequirements: [
      "Female entrepreneur aged 18-50 years",
      "Existing business or viable business idea",
      "Basic literacy and numeracy skills",
      "Commitment to women's economic empowerment",
      "Willingness to participate in peer learning",
      "Community leadership potential",
    ],
    programBenefits: [
      "Micro-loans and grants up to GHS 30,000",
      "Business skills training tailored for women",
      "Leadership development and confidence building",
      "Networking with successful women entrepreneurs",
      "Childcare support during training sessions",
      "Digital literacy and e-commerce training",
      "Access to women-only markets and trade fairs",
      "Savings and financial planning education",
    ],
    applicationProcess: [
      "Community nomination or self-application",
      "Basic business literacy assessment",
      "Group interview and peer evaluation",
      "Business plan development workshop",
      "Final presentation to women's business council",
      "Financial assessment and loan approval",
      "Program enrollment and cohort assignment",
    ],
    successStories: 234,
    graduationRate: 82,
    applicationDeadline: "2024-03-01",
    nextCohortStart: "2024-04-01",
    isOnline: false,
    mentorshipIncluded: true,
  },
  {
    id: "biz-004",
    title: "Creative Arts Enterprise Program",
    description:
      "Turn your creative talents into sustainable businesses. This program supports artists, musicians, filmmakers, and other creative professionals in building profitable enterprises while preserving Ghana's rich cultural heritage.",
    duration: "8 months",
    category: "Creative Arts & Culture",
    fundingAmount: {
      min: 2000,
      max: 25000,
      currency: "GHS",
    },
    eligibilityRequirements: [
      "Demonstrated talent in creative arts",
      "Portfolio of creative work",
      "Age between 16-45 years",
      "Passion for Ghanaian culture and arts",
      "Basic business interest and aptitude",
      "Commitment to cultural preservation",
    ],
    programBenefits: [
      "Creative business grants up to GHS 25,000",
      "Studio space and equipment access",
      "Marketing and brand development support",
      "Intellectual property protection guidance",
      "Exhibition and performance opportunities",
      "Digital platform development for online sales",
      "Cultural tourism integration",
      "International market exposure programs",
    ],
    applicationProcess: [
      "Submit portfolio and creative business concept",
      "Talent showcase and creative presentation",
      "Business potential assessment",
      "Cultural impact evaluation",
      "Peer review by established artists",
      "Final selection by arts council",
      "Program agreement and resource allocation",
    ],
    successStories: 127,
    graduationRate: 75,
    applicationDeadline: "2024-02-25",
    nextCohortStart: "2024-03-25",
    isOnline: false,
    mentorshipIncluded: true,
  },
  {
    id: "biz-005",
    title: "Green Energy Entrepreneurs Initiative",
    description:
      "Build businesses around renewable energy and environmental sustainability. This program focuses on solar energy, waste management, water purification, and other green technologies that address Ghana's environmental challenges.",
    duration: "15 months",
    category: "Renewable Energy & Environment",
    fundingAmount: {
      min: 15000,
      max: 75000,
      currency: "GHS",
    },
    eligibilityRequirements: [
      "Technical background in engineering or environmental science",
      "Age between 22-40 years",
      "Innovative green technology business idea",
      "Understanding of environmental challenges in Ghana",
      "Team with complementary skills",
      "Commitment to environmental sustainability",
    ],
    programBenefits: [
      "Green technology funding up to GHS 75,000",
      "Access to renewable energy testing facilities",
      "Technical mentorship from energy experts",
      "Regulatory compliance and certification support",
      "Government contract opportunities",
      "International green technology partnerships",
      "Carbon credit and environmental impact certification",
      "Ongoing technical and business support",
    ],
    applicationProcess: [
      "Submit technical proposal and business plan",
      "Technology feasibility assessment",
      "Environmental impact evaluation",
      "Team capability and experience review",
      "Prototype development and testing",
      "Final pitch to green energy investment panel",
      "Funding agreement and program commencement",
    ],
    successStories: 67,
    graduationRate: 88,
    applicationDeadline: "2024-03-10",
    nextCohortStart: "2024-04-20",
    isOnline: false,
    mentorshipIncluded: true,
  },
]

// Helper functions for filtering and searching
export const filterJobsByCategory = (jobs: JobListing[], category: string): JobListing[] => {
  return jobs.filter((job) => job.category === category)
}

export const filterJobsByType = (jobs: JobListing[], type: string): JobListing[] => {
  return jobs.filter((job) => job.type === type)
}

export const filterJobsByLocation = (jobs: JobListing[], location: string): JobListing[] => {
  return jobs.filter((job) => job.location.toLowerCase().includes(location.toLowerCase()))
}

export const searchJobs = (jobs: JobListing[], searchTerm: string): JobListing[] => {
  const term = searchTerm.toLowerCase()
  return jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(term) ||
      job.company.toLowerCase().includes(term) ||
      job.description.toLowerCase().includes(term) ||
      job.category.toLowerCase().includes(term),
  )
}

export const filterInternshipsByCategory = (internships: Internship[], category: string): Internship[] => {
  return internships.filter((internship) => internship.category === category)
}

export const filterBusinessProgramsByCategory = (programs: BusinessProgram[], category: string): BusinessProgram[] => {
  return programs.filter((program) => program.category === category)
}

// Get unique categories for filtering
export const getJobCategories = (): string[] => {
  return [...new Set(jobListings.map((job) => job.category))]
}

export const getInternshipCategories = (): string[] => {
  return [...new Set(internshipOpportunities.map((internship) => internship.category))]
}

export const getBusinessProgramCategories = (): string[] => {
  return [...new Set(businessPrograms.map((program) => program.category))]
}
