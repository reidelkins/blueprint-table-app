import { Cell } from '@blueprintjs/table';
import { Checkbox } from '@blueprintjs/core';
import type { Person } from '../../data';
import { getDepartmentColor } from '../../utils/departmentColors';

interface SelectionCellProps {
  person: Person;
  isSelected: boolean;
  isDarkMode: boolean;
  onToggle: (shiftKey: boolean) => void;
}

export const SelectionCell = ({ person, isSelected, isDarkMode, onToggle }: SelectionCellProps) => {
  const backgroundColor = getDepartmentColor(person.department, isSelected, isDarkMode);
  
  return (
    <Cell style={{ padding: '8px', backgroundColor }}>
      <Checkbox
        checked={isSelected}
        onChange={(e) => onToggle((e.nativeEvent as any).shiftKey)}
      />
    </Cell>
  );
};