import type { Person, Department, Profession } from './data';

export enum FieldType {
  STRING = 'string',
  INTEGER = 'integer', 
  DECIMAL = 'decimal',
  DATE = 'date',
  BOOLEAN = 'boolean',
  SELECT = 'select',
  SELECT_WITH_CUSTOM = 'select_with_custom'
}

export interface FieldConfig {
  type: FieldType;
  label: string;
  placeholder?: string;
  options?: string[];
  min?: number;
  max?: number;
  step?: number;
}

export const FIELD_CONFIGS: Record<keyof Person, FieldConfig> = {
  id: {
    type: FieldType.INTEGER,
    label: 'ID',
    placeholder: 'Enter ID',
    min: 1
  },
  firstName: {
    type: FieldType.STRING,
    label: 'First Name',
    placeholder: 'Enter first name'
  },
  lastName: {
    type: FieldType.STRING,
    label: 'Last Name',
    placeholder: 'Enter last name'
  },
  email: {
    type: FieldType.STRING,
    label: 'Email',
    placeholder: 'Enter email address'
  },
  department: {
    type: FieldType.SELECT,
    label: 'Department',
    options: Object.values({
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
    })
  },
  profession: {
    type: FieldType.SELECT_WITH_CUSTOM,
    label: 'Profession',
    options: Object.values({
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
    })
  },
  salary: {
    type: FieldType.INTEGER,
    label: 'Salary',
    placeholder: 'Enter salary',
    min: 0,
    max: 1000000
  },
  hireDate: {
    type: FieldType.DATE,
    label: 'Hire Date'
  },
  isActive: {
    type: FieldType.BOOLEAN,
    label: 'Active Status'
  }
};

export const getFieldIcon = (fieldType: FieldType): string => {
  switch (fieldType) {
    case FieldType.INTEGER:
      return 'numerical';
    case FieldType.DECIMAL:
      return 'decimal';
    case FieldType.DATE:
      return 'calendar';
    case FieldType.BOOLEAN:
      return 'selection';
    case FieldType.SELECT:
    case FieldType.SELECT_WITH_CUSTOM:
      return 'caret-down';
    case FieldType.STRING:
    default:
      return 'font';
  }
};

export const getFieldTypeColor = (fieldType: FieldType): string => {
  switch (fieldType) {
    case FieldType.INTEGER:
      return '#0F9960'; // Green
    case FieldType.DECIMAL:
      return '#0E5A8A'; // Blue
    case FieldType.DATE:
      return '#A854F7'; // Purple
    case FieldType.BOOLEAN:
      return '#D13212'; // Red
    case FieldType.SELECT:
    case FieldType.SELECT_WITH_CUSTOM:
      return '#A66321'; // Orange
    case FieldType.STRING:
    default:
      return '#5C7080'; // Gray
  }
};