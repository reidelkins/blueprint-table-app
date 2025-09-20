export const getDepartmentColor = (department: string, isSelected: boolean, isDarkMode: boolean): string => {
  const colors = {
    'Engineering': { normal: '#e8f5e8', selected: '#c3e6c3', dark: { normal: '#2d4a2d', selected: '#3a5f3a' } },
    'Marketing': { normal: '#fff0e6', selected: '#ffd9b3', dark: { normal: '#4a3d2d', selected: '#5f4f3a' } },
    'Sales': { normal: '#e6f3ff', selected: '#b3d9ff', dark: { normal: '#2d3f4a', selected: '#3a4f5f' } },
    'HR': { normal: '#ffe6f0', selected: '#ffb3d9', dark: { normal: '#4a2d3f', selected: '#5f3a4f' } },
    'Finance': { normal: '#f0e6ff', selected: '#d9b3ff', dark: { normal: '#3f2d4a', selected: '#4f3a5f' } },
    'Operations': { normal: '#e6ffe6', selected: '#b3ffb3', dark: { normal: '#2d4a2d', selected: '#3a5f3a' } },
    'Product': { normal: '#ffe6e6', selected: '#ffb3b3', dark: { normal: '#4a2d2d', selected: '#5f3a3a' } },
    'Design': { normal: '#f5e6ff', selected: '#e6b3ff', dark: { normal: '#422d4a', selected: '#523a5f' } },
    'Legal': { normal: '#e6f0ff', selected: '#b3d1ff', dark: { normal: '#2d3a4a', selected: '#3a475f' } },
    'Customer Success': { normal: '#fff5e6', selected: '#ffe6b3', dark: { normal: '#4a422d', selected: '#5f523a' } }
  };
  
  const departmentColors = colors[department as keyof typeof colors];
  if (!departmentColors) return isDarkMode ? '#30404d' : '#ffffff';
  
  if (isDarkMode) {
    return isSelected ? departmentColors.dark.selected : departmentColors.dark.normal;
  }
  return isSelected ? departmentColors.selected : departmentColors.normal;
};