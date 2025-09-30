import { Table2, Column, Cell, ColumnHeaderCell, EditableCell, FocusMode } from '@blueprintjs/table';
import { Menu, MenuItem, MenuDivider, Switch, Checkbox, Button } from '@blueprintjs/core';
import { Select } from '@blueprintjs/select';
import { DateInput } from '@blueprintjs/datetime';
import { NumericInput } from '@blueprintjs/core';
import type { Person } from './data';
import { getProfessionOptions } from './store';
import { FIELD_CONFIGS, FieldType } from './fieldTypes';
import { memo } from 'react';

interface DepartmentTableProps {
  title: string;
  tableData: Person[];
  sortConfigs: any[];
  selectedRows: Set<number>;
  isDarkMode: boolean;
  focusedRegion: any;
  updatePerson: (id: number, field: keyof Person, value: any) => void;
  bulkUpdateColumn: (field: keyof Person, value: any) => void;
  handleSort: (columnKey: keyof Person, direction: 'asc' | 'desc') => void;
  clearSort: (columnKey: keyof Person) => void;
  addCustomProfession: (profession: string) => void;
  toggleRowSelection: (rowIndex: number, shiftKey?: boolean) => void;
  selectAllRows: () => void;
  clearSelection: () => void;
  openBulkEditDialog: (column: keyof Person, columnName: string) => void;
  setFocusedRegion: (region: any) => void;
}

const getDepartmentColor = (department: string, isSelected: boolean, isDarkMode: boolean) => {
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

function DepartmentTableComponent({
  title,
  tableData,
  sortConfigs,
  selectedRows,
  isDarkMode,
  focusedRegion,
  updatePerson,
  handleSort,
  clearSort,
  addCustomProfession,
  toggleRowSelection,
  selectAllRows,
  clearSelection,
  openBulkEditDialog,
  setFocusedRegion
}: DepartmentTableProps) {
  console.log("Rendering Table", title);
  const renderSelectionCell = (rowIndex: number, tableData: Person[]) => {
    const person = tableData[rowIndex];
    const isSelected = selectedRows.has(person.id);
    const backgroundColor = getDepartmentColor(person.department, isSelected, isDarkMode);
    
    return (
      <Cell style={{ padding: '8px', backgroundColor }}>
        <Checkbox
          checked={isSelected}
          onChange={(e) => toggleRowSelection(rowIndex, (e.nativeEvent as any).shiftKey)}
        />
      </Cell>
    );
  };

  const renderSelectionHeader = (tableData: Person[]) => {
    const allSelected = tableData.length > 0 && tableData.every(person => selectedRows.has(person.id));
    const someSelected = selectedRows.size > 0;
    
    return (
      <ColumnHeaderCell>
        <Checkbox
          checked={allSelected}
          indeterminate={someSelected && !allSelected}
          onChange={() => allSelected ? clearSelection() : selectAllRows()}
        />
      </ColumnHeaderCell>
    );
  };

  const renderEditableCell = (rowIndex: number, columnKey: keyof Person, tableData: Person[]) => {
    const person = tableData[rowIndex];
    const value = person[columnKey];
    const fieldConfig = FIELD_CONFIGS[columnKey];
    const isSelected = selectedRows.has(person.id);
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
      
      updatePerson(person.id, columnKey, processedValue);
    };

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
                  addCustomProfession(query);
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

  const renderSortMenu = (columnKey: keyof Person, columnName: string) => {
    const currentSort = sortConfigs.find(config => config.column === columnKey);
    const sortIndex = sortConfigs.findIndex(config => config.column === columnKey);
    const hasSelection = selectedRows.size > 0;
    
    return (
      <Menu>
        <MenuItem
          icon="sort-asc"
          text={`Sort Ascending${sortIndex >= 0 ? ` (${sortIndex + 1})` : ''}`}
          onClick={() => handleSort(columnKey, 'asc')}
          active={currentSort?.direction === 'asc'}
        />
        <MenuItem
          icon="sort-desc"
          text={`Sort Descending${sortIndex >= 0 ? ` (${sortIndex + 1})` : ''}`}
          onClick={() => handleSort(columnKey, 'desc')}
          active={currentSort?.direction === 'desc'}
        />
        {currentSort && (
          <MenuItem
            icon="cross"
            text="Clear Sort"
            onClick={() => clearSort(columnKey)}
          />
        )}
        <MenuDivider />
        <MenuItem
          icon="edit"
          text={`Bulk Edit ${columnName} (${selectedRows.size} selected)`}
          onClick={() => openBulkEditDialog(columnKey, columnName)}
          disabled={!hasSelection}
        />
      </Menu>
    );
  };

  const renderColumnHeader = (name: string, columnKey: keyof Person) => {
    const fieldConfig = FIELD_CONFIGS[columnKey];
    const typeIndicator = fieldConfig.type === FieldType.INTEGER ? ' 🔢' : 
                         fieldConfig.type === FieldType.DATE ? ' 📅' :
                         fieldConfig.type === FieldType.SELECT ? ' 📋' :
                         fieldConfig.type === FieldType.SELECT_WITH_CUSTOM ? ' 📋+' :
                         fieldConfig.type === FieldType.BOOLEAN ? ' ⚡' : '';
    
    return (
      <ColumnHeaderCell 
        name={`${name}${typeIndicator}`}
        menuRenderer={() => renderSortMenu(columnKey, name)}
      />
    );
  };

  return (
    <div className="table-section">
      <h3>{title}</h3>
      <div className="table-container">
        <Table2
          defaultRowHeight={50}
          minRowHeight={50}
          maxRowHeight={50}
          numRows={tableData.length}
          enableRowHeader={false}
          enableColumnInteractionBar={false}
          columnWidths={[50, 80, 120, undefined, undefined, undefined, undefined, undefined, undefined, undefined]}
          cellRendererDependencies={[tableData, sortConfigs, selectedRows, focusedRegion]}
          focusedRegion={focusedRegion}
          onFocusedRegion={(newFocusedRegion) => {
            if (newFocusedRegion && newFocusedRegion.type === FocusMode.CELL) {
              setFocusedRegion({
                type: FocusMode.ROW,
                row: newFocusedRegion.row,
                focusSelectionIndex: newFocusedRegion.focusSelectionIndex
              });
            } else {
              setFocusedRegion(newFocusedRegion);
            }
          }}
        >
          <Column 
            cellRenderer={(rowIndex) => renderSelectionCell(rowIndex, tableData)}
            columnHeaderCellRenderer={() => renderSelectionHeader(tableData)}
          />
          <Column 
            name="ID" 
            cellRenderer={(rowIndex) => renderEditableCell(rowIndex, 'id', tableData)}
            columnHeaderCellRenderer={() => renderColumnHeader('ID', 'id')}
          />
          <Column 
            name="First Name" 
            cellRenderer={(rowIndex) => renderEditableCell(rowIndex, 'firstName', tableData)}
            columnHeaderCellRenderer={() => renderColumnHeader('First Name', 'firstName')}
          />
          <Column 
            name="Last Name" 
            cellRenderer={(rowIndex) => renderEditableCell(rowIndex, 'lastName', tableData)}
            columnHeaderCellRenderer={() => renderColumnHeader('Last Name', 'lastName')}
          />
          <Column 
            name="Email" 
            cellRenderer={(rowIndex) => renderEditableCell(rowIndex, 'email', tableData)}
            columnHeaderCellRenderer={() => renderColumnHeader('Email', 'email')}
          />
          <Column 
            name="Department" 
            cellRenderer={(rowIndex) => renderEditableCell(rowIndex, 'department', tableData)}
            columnHeaderCellRenderer={() => renderColumnHeader('Department', 'department')}
          />
          <Column 
            name="Profession" 
            cellRenderer={(rowIndex) => renderEditableCell(rowIndex, 'profession', tableData)}
            columnHeaderCellRenderer={() => renderColumnHeader('Profession', 'profession')}
          />
          <Column 
            name="Salary" 
            cellRenderer={(rowIndex) => renderEditableCell(rowIndex, 'salary', tableData)}
            columnHeaderCellRenderer={() => renderColumnHeader('Salary', 'salary')}
          />
          <Column 
            name="Hire Date" 
            cellRenderer={(rowIndex) => renderEditableCell(rowIndex, 'hireDate', tableData)}
            columnHeaderCellRenderer={() => renderColumnHeader('Hire Date', 'hireDate')}
          />
          <Column 
            name="Active" 
            cellRenderer={(rowIndex) => renderEditableCell(rowIndex, 'isActive', tableData)}
            columnHeaderCellRenderer={() => renderColumnHeader('Active', 'isActive')}
          />
        </Table2>
      </div>
    </div>
  );
}

// Custom comparison function to optimize re-renders
const arePropsEqual = (prevProps: DepartmentTableProps, nextProps: DepartmentTableProps) => {
  // Quick reference checks first
  if (prevProps.title !== nextProps.title || 
      prevProps.isDarkMode !== nextProps.isDarkMode ||
      prevProps.tableData.length !== nextProps.tableData.length) {
    console.log(`${nextProps.title}: Re-rendering due to basic props change`);
    return false;
  }

  // Check selected rows efficiently
  if (prevProps.selectedRows.size !== nextProps.selectedRows.size) {
    console.log(`${nextProps.title}: Re-rendering due to selection size change`);
    return false;
  }

  // Only check if any selected rows for this table's people changed
  const tablePersonIds = new Set(nextProps.tableData.map(p => p.id));
  const prevSelectedForTable = [...prevProps.selectedRows].filter(id => tablePersonIds.has(id));
  const nextSelectedForTable = [...nextProps.selectedRows].filter(id => tablePersonIds.has(id));
  
  if (prevSelectedForTable.length !== nextSelectedForTable.length ||
      !prevSelectedForTable.every(id => nextSelectedForTable.includes(id))) {
    console.log(`${nextProps.title}: Re-rendering due to table-specific selection change`);
    return false;
  }

  // Check sort configs
  if (prevProps.sortConfigs.length !== nextProps.sortConfigs.length) {
    console.log(`${nextProps.title}: Re-rendering due to sort config length change`);
    return false;
  }

  // Shallow comparison for sort configs
  for (let i = 0; i < prevProps.sortConfigs.length; i++) {
    if (prevProps.sortConfigs[i].column !== nextProps.sortConfigs[i].column ||
        prevProps.sortConfigs[i].direction !== nextProps.sortConfigs[i].direction) {
      console.log(`${nextProps.title}: Re-rendering due to sort config change`);
      return false;
    }
  }

  // Check if any person in this department's data has changed (most expensive check last)
  for (let i = 0; i < prevProps.tableData.length; i++) {
    const prevPerson = prevProps.tableData[i];
    const nextPerson = nextProps.tableData[i];
    
    if (prevPerson.id !== nextPerson.id ||
        prevPerson.firstName !== nextPerson.firstName ||
        prevPerson.lastName !== nextPerson.lastName ||
        prevPerson.email !== nextPerson.email ||
        prevPerson.department !== nextPerson.department ||
        prevPerson.profession !== nextPerson.profession ||
        prevPerson.salary !== nextPerson.salary ||
        prevPerson.hireDate !== nextPerson.hireDate ||
        prevPerson.isActive !== nextPerson.isActive ||
        prevPerson.projects.length !== nextPerson.projects.length) {
      console.log(`${nextProps.title}: Re-rendering due to person data change (ID: ${nextPerson.id})`);
      return false;
    }
  }
  
  console.log(`${nextProps.title}: Skipping re-render - props are equal`);
  return true;
};

export const DepartmentTable = memo(DepartmentTableComponent, arePropsEqual);