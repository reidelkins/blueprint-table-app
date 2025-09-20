import { Table2, Column, ColumnHeaderCell, FocusMode } from '@blueprintjs/table';
import { Menu, MenuItem, MenuDivider, Checkbox } from '@blueprintjs/core';
import { useState } from 'react';
import type { Person } from '../../data';
import { FIELD_CONFIGS, FieldType } from '../../fieldTypes';
import { useTableStore } from '../../store';
import { SelectionCell, EditableTableCell } from '../TableCell';

interface EmployeeTableProps {
  title: string;
  isDarkMode: boolean;
  onBulkEdit: (column: keyof Person, columnName: string) => void;
}

export const EmployeeTable = ({ title, isDarkMode, onBulkEdit }: EmployeeTableProps) => {
  const {
    sortedData,
    sortConfigs,
    selectedRows,
    updatePerson,
    handleSort,
    clearSort,
    addCustomProfession,
    toggleRowSelection,
    selectAllRows,
    clearSelection
  } = useTableStore();

  const [focusedRegion, setFocusedRegion] = useState<any>(undefined);

  const renderSelectionCell = (rowIndex: number) => {
    const person = sortedData[rowIndex];
    const isSelected = selectedRows.has(person.id);
    
    return (
      <SelectionCell
        person={person}
        isSelected={isSelected}
        isDarkMode={isDarkMode}
        onToggle={(shiftKey) => toggleRowSelection(rowIndex, shiftKey)}
      />
    );
  };

  const renderSelectionHeader = () => {
    const allSelected = sortedData.length > 0 && sortedData.every(person => selectedRows.has(person.id));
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

  const renderEditableCell = (rowIndex: number, columnKey: keyof Person) => {
    const person = sortedData[rowIndex];
    const isSelected = selectedRows.has(person.id);
    
    return (
      <EditableTableCell
        person={person}
        columnKey={columnKey}
        isSelected={isSelected}
        isDarkMode={isDarkMode}
        onChange={(newValue) => updatePerson(person.id, columnKey, newValue)}
        onAddCustomProfession={addCustomProfession}
      />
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
          onClick={() => onBulkEdit(columnKey, columnName)}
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
          numRows={sortedData.length}
          enableRowHeader={false}
          enableColumnInteractionBar={false}
          columnWidths={[50, 80, 120, undefined, undefined, undefined, undefined, undefined, undefined, undefined]}
          cellRendererDependencies={[sortedData, sortConfigs, selectedRows, focusedRegion]}
          focusedRegion={focusedRegion}
          onFocusedRegion={(newFocusedRegion) => {
            if (newFocusedRegion && newFocusedRegion.type === FocusMode.CELL) {
              // Convert cell focus to row focus for full row highlighting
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
            cellRenderer={renderSelectionCell}
            columnHeaderCellRenderer={renderSelectionHeader}
          />
          <Column 
            name="ID" 
            cellRenderer={(rowIndex) => renderEditableCell(rowIndex, 'id')}
            columnHeaderCellRenderer={() => renderColumnHeader('ID', 'id')}
          />
          <Column 
            name="First Name" 
            cellRenderer={(rowIndex) => renderEditableCell(rowIndex, 'firstName')}
            columnHeaderCellRenderer={() => renderColumnHeader('First Name', 'firstName')}
          />
          <Column 
            name="Last Name" 
            cellRenderer={(rowIndex) => renderEditableCell(rowIndex, 'lastName')}
            columnHeaderCellRenderer={() => renderColumnHeader('Last Name', 'lastName')}
          />
          <Column 
            name="Email" 
            cellRenderer={(rowIndex) => renderEditableCell(rowIndex, 'email')}
            columnHeaderCellRenderer={() => renderColumnHeader('Email', 'email')}
          />
          <Column 
            name="Department" 
            cellRenderer={(rowIndex) => renderEditableCell(rowIndex, 'department')}
            columnHeaderCellRenderer={() => renderColumnHeader('Department', 'department')}
          />
          <Column 
            name="Profession" 
            cellRenderer={(rowIndex) => renderEditableCell(rowIndex, 'profession')}
            columnHeaderCellRenderer={() => renderColumnHeader('Profession', 'profession')}
          />
          <Column 
            name="Salary" 
            cellRenderer={(rowIndex) => renderEditableCell(rowIndex, 'salary')}
            columnHeaderCellRenderer={() => renderColumnHeader('Salary', 'salary')}
          />
          <Column 
            name="Hire Date" 
            cellRenderer={(rowIndex) => renderEditableCell(rowIndex, 'hireDate')}
            columnHeaderCellRenderer={() => renderColumnHeader('Hire Date', 'hireDate')}
          />
          <Column 
            name="Active" 
            cellRenderer={(rowIndex) => renderEditableCell(rowIndex, 'isActive')}
            columnHeaderCellRenderer={() => renderColumnHeader('Active', 'isActive')}
          />
        </Table2>
      </div>
    </div>
  );
};