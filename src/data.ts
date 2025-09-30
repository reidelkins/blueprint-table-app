export const Department = {
  ENGINEERING: 'Engineering',
  MARKETING: 'Marketing',
  SALES: 'Sales',
  HR: 'HR',
  FINANCE: 'Finance',
  OPERATIONS: 'Operations',
  PRODUCT: 'Product',
  DESIGN: 'Design',
  LEGAL: 'Legal',
  CUSTOMER_SUCCESS: 'Customer Success'
} as const;

export type Department = typeof Department[keyof typeof Department];

export const Profession = {
  SOFTWARE_ENGINEER: 'Software Engineer',
  SENIOR_SOFTWARE_ENGINEER: 'Senior Software Engineer',
  PRODUCT_MANAGER: 'Product Manager',
  DESIGNER: 'Designer',
  DATA_ANALYST: 'Data Analyst',
  MARKETING_SPECIALIST: 'Marketing Specialist',
  SALES_REP: 'Sales Representative',
  HR_MANAGER: 'HR Manager',
  ACCOUNTANT: 'Accountant',
  OPERATIONS_MANAGER: 'Operations Manager'
} as const;

export type Profession = typeof Profession[keyof typeof Profession];

// Project type definitions
export const ProjectType = {
  SOFTWARE_DEVELOPMENT: 'Software Development',
  MARKETING_CAMPAIGN: 'Marketing Campaign',
  RESEARCH: 'Research',
  INFRASTRUCTURE: 'Infrastructure',
  DESIGN: 'Design',
  SALES_INITIATIVE: 'Sales Initiative'
} as const;

export type ProjectType = typeof ProjectType[keyof typeof ProjectType];

export const ProjectStatus = {
  PLANNING: 'Planning',
  IN_PROGRESS: 'In Progress',
  ON_HOLD: 'On Hold',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
} as const;

export type ProjectStatus = typeof ProjectStatus[keyof typeof ProjectStatus];

export const Priority = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
  CRITICAL: 'Critical'
} as const;

export type Priority = typeof Priority[keyof typeof Priority];

// Base project interface
interface BaseProject {
  id: string;
  name: string;
  type: ProjectType;
  status: ProjectStatus;
  priority: Priority;
  startDate: string;
  endDate?: string;
  budget: number;
  description: string;
}

// Software Development Project
export interface SoftwareProject extends BaseProject {
  type: typeof ProjectType.SOFTWARE_DEVELOPMENT;
  techStack: string[];
  repository: string;
  linesOfCode: number;
  testCoverage: number;
  deploymentEnvironment: 'Development' | 'Staging' | 'Production';
}

// Marketing Campaign Project
export interface MarketingProject extends BaseProject {
  type: typeof ProjectType.MARKETING_CAMPAIGN;
  targetAudience: string;
  channels: string[];
  impressions: number;
  clickThroughRate: number;
  conversionRate: number;
  roi: number;
}

// Research Project
export interface ResearchProject extends BaseProject {
  type: typeof ProjectType.RESEARCH;
  researchArea: string;
  methodology: string;
  sampleSize: number;
  publications: number;
  findings: string;
  ethicsApproval: boolean;
}

// Infrastructure Project
export interface InfrastructureProject extends BaseProject {
  type: typeof ProjectType.INFRASTRUCTURE;
  systems: string[];
  uptime: number;
  capacity: string;
  securityLevel: 'Basic' | 'Standard' | 'High' | 'Critical';
  maintenanceSchedule: string;
  backupStrategy: string;
}

// Design Project
export interface DesignProject extends BaseProject {
  type: typeof ProjectType.DESIGN;
  designType: 'UI/UX' | 'Graphic' | 'Product' | 'Brand';
  tools: string[];
  revisions: number;
  clientFeedbackScore: number;
  deliverables: string[];
}

// Sales Initiative Project
export interface SalesProject extends BaseProject {
  type: typeof ProjectType.SALES_INITIATIVE;
  targetRevenue: number;
  actualRevenue: number;
  leadsGenerated: number;
  conversionRate: number;
  territory: string;
  salesCycle: number;
}

export type Project = 
  | SoftwareProject 
  | MarketingProject 
  | ResearchProject 
  | InfrastructureProject 
  | DesignProject 
  | SalesProject;

export interface Person {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  department: Department;
  profession: Profession | string;
  salary: number;
  hireDate: string;
  isActive: boolean;
  projects: Project[];
}

// Project generation helpers
const generateProjectId = () => Math.random().toString(36).substr(2, 9);

const getRandomElement = <T>(array: T[]): T => array[Math.floor(Math.random() * array.length)];

const getRandomElements = <T>(array: T[], count: number): T[] => {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

const generateRandomDate = (startYear: number, endYear: number): string => {
  const start = new Date(startYear, 0, 1);
  const end = new Date(endYear, 11, 31);
  const randomTime = start.getTime() + Math.random() * (end.getTime() - start.getTime());
  return new Date(randomTime).toISOString().split('T')[0];
};

const generateSoftwareProject = (): SoftwareProject => {
  const techStacks = [
    ['React', 'TypeScript', 'Node.js'], 
    ['Python', 'Django', 'PostgreSQL'], 
    ['Java', 'Spring', 'MySQL'],
    ['Vue.js', 'Express', 'MongoDB'],
    ['Angular', 'C#', '.NET Core']
  ];
  const repositories = ['github.com/company/project-alpha', 'gitlab.com/team/beta-app', 'bitbucket.org/dev/gamma-system'];
  const environments = ['Development', 'Staging', 'Production'] as const;

  return {
    id: generateProjectId(),
    name: getRandomElement(['E-commerce Platform', 'Mobile App Redesign', 'API Gateway', 'Analytics Dashboard', 'User Management System']),
    type: ProjectType.SOFTWARE_DEVELOPMENT,
    status: getRandomElement(Object.values(ProjectStatus)),
    priority: getRandomElement(Object.values(Priority)),
    startDate: generateRandomDate(2023, 2024),
    endDate: Math.random() > 0.3 ? generateRandomDate(2024, 2025) : undefined,
    budget: Math.floor(Math.random() * 500000) + 50000,
    description: 'A comprehensive software development project to enhance user experience and system performance.',
    techStack: getRandomElement(techStacks),
    repository: getRandomElement(repositories),
    linesOfCode: Math.floor(Math.random() * 100000) + 5000,
    testCoverage: Math.floor(Math.random() * 40) + 60,
    deploymentEnvironment: getRandomElement(environments)
  };
};

const generateMarketingProject = (): MarketingProject => {
  const audiences = ['Millennials', 'Gen Z', 'Small Businesses', 'Enterprise Clients', 'Healthcare Professionals'];
  const channels = ['Social Media', 'Email', 'SEO', 'PPC', 'Content Marketing', 'Influencer Marketing'];

  return {
    id: generateProjectId(),
    name: getRandomElement(['Brand Awareness Campaign', 'Product Launch', 'Customer Acquisition', 'Retention Strategy', 'Digital Transformation']),
    type: ProjectType.MARKETING_CAMPAIGN,
    status: getRandomElement(Object.values(ProjectStatus)),
    priority: getRandomElement(Object.values(Priority)),
    startDate: generateRandomDate(2023, 2024),
    endDate: Math.random() > 0.2 ? generateRandomDate(2024, 2025) : undefined,
    budget: Math.floor(Math.random() * 200000) + 10000,
    description: 'Strategic marketing initiative to increase brand visibility and drive customer engagement.',
    targetAudience: getRandomElement(audiences),
    channels: getRandomElements(channels, Math.floor(Math.random() * 4) + 2),
    impressions: Math.floor(Math.random() * 1000000) + 50000,
    clickThroughRate: Math.random() * 5 + 1,
    conversionRate: Math.random() * 10 + 2,
    roi: Math.random() * 300 + 100
  };
};

const generateResearchProject = (): ResearchProject => {
  const areas = ['Machine Learning', 'User Experience', 'Market Analysis', 'Technology Trends', 'Sustainability'];
  const methodologies = ['Quantitative', 'Qualitative', 'Mixed Methods', 'Experimental', 'Observational'];

  return {
    id: generateProjectId(),
    name: getRandomElement(['AI Impact Study', 'User Behavior Analysis', 'Market Trends Research', 'Technology Assessment', 'Competitive Analysis']),
    type: ProjectType.RESEARCH,
    status: getRandomElement(Object.values(ProjectStatus)),
    priority: getRandomElement(Object.values(Priority)),
    startDate: generateRandomDate(2023, 2024),
    endDate: Math.random() > 0.3 ? generateRandomDate(2024, 2025) : undefined,
    budget: Math.floor(Math.random() * 150000) + 20000,
    description: 'In-depth research project to gather insights and inform strategic decision-making.',
    researchArea: getRandomElement(areas),
    methodology: getRandomElement(methodologies),
    sampleSize: Math.floor(Math.random() * 5000) + 100,
    publications: Math.floor(Math.random() * 5),
    findings: 'Preliminary findings show significant correlations in user engagement patterns.',
    ethicsApproval: Math.random() > 0.3
  };
};

const generateInfrastructureProject = (): InfrastructureProject => {
  const systems = ['AWS Cloud Migration', 'Database Optimization', 'Network Security', 'Load Balancing', 'Monitoring Systems'];
  const securityLevels = ['Basic', 'Standard', 'High', 'Critical'] as const;

  return {
    id: generateProjectId(),
    name: getRandomElement(['Cloud Migration', 'Security Upgrade', 'Performance Optimization', 'Disaster Recovery', 'System Integration']),
    type: ProjectType.INFRASTRUCTURE,
    status: getRandomElement(Object.values(ProjectStatus)),
    priority: getRandomElement(Object.values(Priority)),
    startDate: generateRandomDate(2023, 2024),
    endDate: Math.random() > 0.2 ? generateRandomDate(2024, 2025) : undefined,
    budget: Math.floor(Math.random() * 300000) + 50000,
    description: 'Critical infrastructure project to improve system reliability and performance.',
    systems: getRandomElements(systems, Math.floor(Math.random() * 3) + 2),
    uptime: Math.random() * 5 + 95,
    capacity: `${Math.floor(Math.random() * 1000) + 100}GB`,
    securityLevel: getRandomElement(securityLevels),
    maintenanceSchedule: getRandomElement(['Weekly', 'Bi-weekly', 'Monthly', 'Quarterly']),
    backupStrategy: getRandomElement(['Daily Incremental', 'Weekly Full', 'Real-time Replication'])
  };
};

const generateDesignProject = (): DesignProject => {
  const designTypes = ['UI/UX', 'Graphic', 'Product', 'Brand'] as const;
  const tools = ['Figma', 'Adobe XD', 'Sketch', 'Photoshop', 'Illustrator', 'InVision'];

  return {
    id: generateProjectId(),
    name: getRandomElement(['Website Redesign', 'Mobile App UI', 'Brand Identity', 'Product Packaging', 'Marketing Materials']),
    type: ProjectType.DESIGN,
    status: getRandomElement(Object.values(ProjectStatus)),
    priority: getRandomElement(Object.values(Priority)),
    startDate: generateRandomDate(2023, 2024),
    endDate: Math.random() > 0.3 ? generateRandomDate(2024, 2025) : undefined,
    budget: Math.floor(Math.random() * 100000) + 15000,
    description: 'Creative design project to enhance visual appeal and user experience.',
    designType: getRandomElement(designTypes),
    tools: getRandomElements(tools, Math.floor(Math.random() * 4) + 2),
    revisions: Math.floor(Math.random() * 10) + 1,
    clientFeedbackScore: Math.random() * 3 + 7,
    deliverables: getRandomElements(['Mockups', 'Prototypes', 'Style Guide', 'Assets', 'Documentation'], Math.floor(Math.random() * 3) + 2)
  };
};

const generateSalesProject = (): SalesProject => {
  const territories = ['North America', 'Europe', 'Asia-Pacific', 'Latin America', 'Middle East'];

  return {
    id: generateProjectId(),
    name: getRandomElement(['Q4 Sales Push', 'Enterprise Expansion', 'New Market Entry', 'Customer Retention', 'Product Launch Sales']),
    type: ProjectType.SALES_INITIATIVE,
    status: getRandomElement(Object.values(ProjectStatus)),
    priority: getRandomElement(Object.values(Priority)),
    startDate: generateRandomDate(2023, 2024),
    endDate: Math.random() > 0.2 ? generateRandomDate(2024, 2025) : undefined,
    budget: Math.floor(Math.random() * 250000) + 25000,
    description: 'Strategic sales initiative to drive revenue growth and market expansion.',
    targetRevenue: Math.floor(Math.random() * 2000000) + 500000,
    actualRevenue: Math.floor(Math.random() * 1800000) + 200000,
    leadsGenerated: Math.floor(Math.random() * 1000) + 50,
    conversionRate: Math.random() * 15 + 5,
    territory: getRandomElement(territories),
    salesCycle: Math.floor(Math.random() * 180) + 30
  };
};

const generateRandomProject = (): Project => {
  const projectTypes = Object.values(ProjectType);
  const randomType = getRandomElement(projectTypes);

  switch (randomType) {
    case ProjectType.SOFTWARE_DEVELOPMENT:
      return generateSoftwareProject();
    case ProjectType.MARKETING_CAMPAIGN:
      return generateMarketingProject();
    case ProjectType.RESEARCH:
      return generateResearchProject();
    case ProjectType.INFRASTRUCTURE:
      return generateInfrastructureProject();
    case ProjectType.DESIGN:
      return generateDesignProject();
    case ProjectType.SALES_INITIATIVE:
      return generateSalesProject();
    default:
      return generateSoftwareProject();
  }
};

export const generateFakeData = (count: number): Person[] => {
  const firstNames = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'Robert', 'Lisa', 'James', 'Maria', 'William', 'Jennifer', 'Richard', 'Patricia', 'Charles', 'Linda', 'Joseph', 'Barbara', 'Thomas', 'Elizabeth'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
  const departments = Object.values(Department);
  const professions = Object.values(Profession);

  return Array.from({ length: count }, (_, i) => {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    
    // Generate 1-4 projects per person
    const numProjects = Math.floor(Math.random() * 4) + 1;
    const projects = Array.from({ length: numProjects }, () => generateRandomProject());
    
    return {
      id: i + 1,
      firstName,
      lastName,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@company.com`,
      department: departments[Math.floor(Math.random() * departments.length)],
      profession: professions[Math.floor(Math.random() * professions.length)],
      salary: Math.floor(Math.random() * 150000) + 50000,
      hireDate: new Date(2015 + Math.floor(Math.random() * 9), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
      isActive: Math.random() > 0.1,
      projects
    };
  });
};

export const FAKE_DATA = generateFakeData(500);