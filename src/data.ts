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
}

export const generateFakeData = (count: number): Person[] => {
  const firstNames = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'Robert', 'Lisa', 'James', 'Maria', 'William', 'Jennifer', 'Richard', 'Patricia', 'Charles', 'Linda', 'Joseph', 'Barbara', 'Thomas', 'Elizabeth'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
  const departments = Object.values(Department);
  const professions = Object.values(Profession);

  return Array.from({ length: count }, (_, i) => {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    
    return {
      id: i + 1,
      firstName,
      lastName,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@company.com`,
      department: departments[Math.floor(Math.random() * departments.length)],
      profession: professions[Math.floor(Math.random() * professions.length)],
      salary: Math.floor(Math.random() * 150000) + 50000,
      hireDate: new Date(2015 + Math.floor(Math.random() * 9), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
      isActive: Math.random() > 0.1
    };
  });
};

export const FAKE_DATA = generateFakeData(500);