import { Cell, EditableCell } from '@blueprintjs/table';
import { Switch, Button, NumericInput } from '@blueprintjs/core';
import { Select } from '@blueprintjs/select';
import { DateInput } from '@blueprintjs/datetime';
import { MenuItem } from '@blueprintjs/core';
import type { Person } from '../../data';
import { FIELD_CONFIGS, FieldType } from '../../fieldTypes';
import { getDepartmentColor } from '../../utils/departmentColors';
import { getProfessionOptions } from '../../store';

interface EditableTableCellProps {
  person: Person;
  columnKey: keyof Person;
  isSelected: boolean;
  isDarkMode: boolean;
  onChange: (newValue: any) => void;
  onAddCustomProfession: (profession: string) => void;
}

export const EditableTableCell = ({ 
  person, 
  columnKey, 
  isSelected, 
  isDarkMode, 
  onChange,
  onAddCustomProfession
}: EditableTableCellProps) => {
  const value = person[columnKey];
  const fieldConfig = FIELD_CONFIGS[columnKey];
  const backgroundColor = getDepartmentColor(person.department, isSelected, isDarkMode);

  const handleChange = (newValue: any) => {
    let processedValue: any = newValue;
    
    if (fieldConfig.type === FieldType.INTEGER) {
      processedValue = typeof newValue === 'number' ? newValue : parseInt(newValue) || 0;
    } else if (fieldConfig.type === FieldType.DECIMAL) {
      processedValue = typeof newValue === 'number' ? newValue : parseFloat(newValue) || 0;
    } else if (fieldConfig.type === FieldType.BOOLEAN) {
      processedValue = newValue === 'true' || newValue === true;
    } else if (fieldConfig.type === FieldType.DATE) {
      processedValue = newValue instanceof Date ? newValue.toISOString().split('T')[0] : newValue;
    }
    
    onChange(processedValue);
  };

  // Handle different field types
  if (fieldConfig.type === FieldType.SELECT) {
    return (
      <Cell style={{ padding: '8px', backgroundColor }}>
        <Select<string>
          items={fieldConfig.options || []}
          itemRenderer={(item, { handleClick }) => (
            <MenuItem text={item} onClick={handleClick} />
          )}
          onItemSelect={(item) => handleChange(item)}
          activeItem={String(value)}
          filterable={false}
          popoverProps={{ minimal: true }}
        >
          <Button 
            text={String(value)} 
            fill={true} 
            minimal={true}
            small={true}
            style={{ minHeight: '24px', justifyContent: 'flex-start' }}
          />
        </Select>
      </Cell>
    );
  }

  if (fieldConfig.type === FieldType.SELECT_WITH_CUSTOM) {
    const customOptions = getProfessionOptions();
    
    return (
      <Cell style={{ padding: '8px', backgroundColor }}>
        <Select<string>
          items={customOptions}
          itemRenderer={(item, { handleClick }) => (
            <MenuItem text={item} onClick={handleClick} />
          )}
          onItemSelect={(item) => handleChange(item)}
          activeItem={String(value)}
          createNewItemFromQuery={(query) => query}
          createNewItemRenderer={(query, active) => (
            <MenuItem
              text={`Create "${query}"`}
              active={active}
              onClick={() => {
                onAddCustomProfession(query);
                handleChange(query);
              }}
            />
          )}
          filterable={true}
          popoverProps={{ minimal: true }}
        >
          <Button 
            text={String(value)} 
            fill={true} 
            minimal={true}
            small={true}
            style={{ minHeight: '24px', justifyContent: 'flex-start' }}
          />
        </Select>
      </Cell>
    );
  }

  if (fieldConfig.type === FieldType.BOOLEAN) {
    return (
      <Cell style={{ padding: '8px', textAlign: 'center', backgroundColor }}>
        <Switch
          checked={value as boolean}
          onChange={(e) => handleChange(e.currentTarget.checked)}
          large={false}
        />
      </Cell>
    );
  }

  if (fieldConfig.type === FieldType.INTEGER) {
    return (
      <Cell style={{ padding: '8px', backgroundColor }}>
        <NumericInput
          value={value as number}
          onValueChange={(num) => handleChange(num)}
          min={fieldConfig.min}
          max={fieldConfig.max}
          fill={true}
          buttonPosition="none"
          style={{ minHeight: '24px', backgroundColor: 'transparent' }}
          inputProps={{ style: { backgroundColor: 'transparent' } }}
        />
      </Cell>
    );
  }

  if (fieldConfig.type === FieldType.DATE) {
    return (
      <Cell style={{ padding: '8px', backgroundColor }}>
        <DateInput
          value={String(value || '')}
          onChange={(dateStr) => handleChange(dateStr)}
          fill={true}
          inputProps={{ style: { backgroundColor: 'transparent' } }}
        />
      </Cell>
    );
  }

  // Default string field
  return (
    <Cell style={{ padding: '8px', backgroundColor }}>
      <EditableCell
        value={String(value)}
        onConfirm={(newValue) => handleChange(newValue)}
        onCancel={() => {}}
      />
    </Cell>
  );
};