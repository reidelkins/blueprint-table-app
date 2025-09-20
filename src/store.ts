import { create } from 'zustand';
import type { Person, Department, Profession } from './data';
import { FAKE_DATA, Department as DepartmentEnum, Profession as ProfessionEnum } from './data';

interface SortConfig {
  column: keyof Person;
  direction: 'asc' | 'desc';
}

interface TableStore {
  data: Person[];
  sortedData: Person[];
  sortConfigs: SortConfig[];
  customProfessions: string[];
  selectedRows: Set<number>;
  highlightedRegions: any[];
  lastSelectedRowIndex: number | null;
  isDarkMode: boolean;
  
  // Actions
  updatePerson: (id: number, field: keyof Person, value: any) => void;
  bulkUpdateColumn: (field: keyof Person, value: any) => void;
  addCustomProfession: (profession: string) => void;
  handleSort: (columnKey: keyof Person, direction: 'asc' | 'desc') => void;
  clearSort: (columnKey: keyof Person) => void;
  applySorting: () => void;
  toggleRowSelection: (rowIndex: number, shiftKey?: boolean) => void;
  selectRowRange: (startIndex: number, endIndex: number) => void;
  selectAllRows: () => void;
  clearSelection: () => void;
  setHighlightedRegions: (regions: any[]) => void;
  clearHighlight: () => void;
  toggleDarkMode: () => void;
}

export const useTableStore = create<TableStore>((set, get) => ({
  data: FAKE_DATA,
  sortedData: FAKE_DATA,
  sortConfigs: [],
  customProfessions: [],
  selectedRows: new Set<number>(),
  highlightedRegions: [],
  lastSelectedRowIndex: null,
  isDarkMode: false,

  updatePerson: (id: number, field: keyof Person, value: any) => {
    const { data } = get();
    const updatedData = data.map(person => 
      person.id === id ? { ...person, [field]: value } : person
    );
    
    set({ data: updatedData });
    get().applySorting();
  },

  bulkUpdateColumn: (field: keyof Person, value: any) => {
    const { data, selectedRows } = get();
    const updatedData = data.map(person => 
      selectedRows.has(person.id) ? { ...person, [field]: value } : person
    );
    
    set({ data: updatedData });
    get().applySorting();
  },

  addCustomProfession: (profession: string) => {
    const { customProfessions } = get();
    if (!customProfessions.includes(profession) && !Object.values(ProfessionEnum).includes(profession as Profession)) {
      set({ customProfessions: [...customProfessions, profession] });
    }
  },

  handleSort: (columnKey: keyof Person, direction: 'asc' | 'desc') => {
    const { sortConfigs } = get();
    const newSortConfigs = [...sortConfigs];
    const existingIndex = newSortConfigs.findIndex(config => config.column === columnKey);
    
    if (existingIndex >= 0) {
      newSortConfigs[existingIndex] = { column: columnKey, direction };
    } else {
      newSortConfigs.push({ column: columnKey, direction });
    }
    
    set({ sortConfigs: newSortConfigs });
    get().applySorting();
  },

  clearSort: (columnKey: keyof Person) => {
    const { sortConfigs } = get();
    const newSortConfigs = sortConfigs.filter(config => config.column !== columnKey);
    set({ sortConfigs: newSortConfigs });
    
    if (newSortConfigs.length === 0) {
      const { data } = get();
      set({ sortedData: data });
    } else {
      get().applySorting();
    }
  },

  applySorting: () => {
    const { data, sortConfigs } = get();
    
    if (sortConfigs.length === 0) {
      set({ sortedData: data });
      return;
    }
    
    const sorted = [...data].sort((a, b) => {
      for (const sortConfig of sortConfigs) {
        const aVal = a[sortConfig.column];
        const bVal = b[sortConfig.column];
        
        let comparison = 0;
        
        if (typeof aVal === 'number' && typeof bVal === 'number') {
          comparison = aVal - bVal;
        } else if (typeof aVal === 'boolean' && typeof bVal === 'boolean') {
          comparison = aVal === bVal ? 0 : aVal ? 1 : -1;
        } else {
          const aStr = String(aVal).toLowerCase();
          const bStr = String(bVal).toLowerCase();
          comparison = aStr < bStr ? -1 : aStr > bStr ? 1 : 0;
        }
        
        if (comparison !== 0) {
          return sortConfig.direction === 'asc' ? comparison : -comparison;
        }
      }
      return 0;
    });
    
    set({ sortedData: sorted });
  },

  toggleRowSelection: (rowIndex: number, shiftKey: boolean = false) => {
    const { selectedRows, sortedData, lastSelectedRowIndex } = get();
    const person = sortedData[rowIndex];
    if (!person) return;
    
    const newSelectedRows = new Set(selectedRows);
    
    if (shiftKey && lastSelectedRowIndex !== null) {
      // Range selection
      const startIndex = Math.min(lastSelectedRowIndex, rowIndex);
      const endIndex = Math.max(lastSelectedRowIndex, rowIndex);
      
      for (let i = startIndex; i <= endIndex; i++) {
        const rowPerson = sortedData[i];
        if (rowPerson) {
          newSelectedRows.add(rowPerson.id);
        }
      }
    } else {
      // Single selection
      if (newSelectedRows.has(person.id)) {
        newSelectedRows.delete(person.id);
      } else {
        newSelectedRows.add(person.id);
      }
    }
    
    set({ 
      selectedRows: newSelectedRows, 
      lastSelectedRowIndex: rowIndex 
    });
  },

  selectRowRange: (startIndex: number, endIndex: number) => {
    const { selectedRows, sortedData } = get();
    const newSelectedRows = new Set(selectedRows);
    
    const start = Math.min(startIndex, endIndex);
    const end = Math.max(startIndex, endIndex);
    
    for (let i = start; i <= end; i++) {
      const person = sortedData[i];
      if (person) {
        newSelectedRows.add(person.id);
      }
    }
    
    set({ selectedRows: newSelectedRows });
  },

  selectAllRows: () => {
    const { sortedData } = get();
    const allIds = new Set(sortedData.map(person => person.id));
    set({ selectedRows: allIds, lastSelectedRowIndex: null });
  },

  clearSelection: () => {
    set({ selectedRows: new Set<number>(), lastSelectedRowIndex: null });
  },

  setHighlightedRegions: (regions: any[]) => {
    set({ highlightedRegions: regions });
  },

  clearHighlight: () => {
    set({ highlightedRegions: [] });
  },

  toggleDarkMode: () => {
    const { isDarkMode } = get();
    set({ isDarkMode: !isDarkMode });
  }
}));

export const getDepartmentOptions = () => Object.values(DepartmentEnum);
export const getProfessionOptions = () => {
  const store = useTableStore.getState();
  return [...Object.values(ProfessionEnum), ...store.customProfessions];
};