import { Table2, Column, Cell, ColumnHeaderCell, EditableCell, FocusMode } from '@blueprintjs/table';
import { Card, Menu, MenuItem, MenuDivider, Switch, Checkbox, Button, Dialog, DialogBody, DialogFooter, InputGroup, NumericInput, Collapse } from '@blueprintjs/core';
import { Select } from '@blueprintjs/select';
import { DateInput } from '@blueprintjs/datetime';
import type { Person } from './data';
import { useTableStore, getProfessionOptions } from './store';
import { FIELD_CONFIGS, FieldType } from './fieldTypes';
import { useState, useEffect } from 'react';
import '@blueprintjs/core/lib/css/blueprint.css';
import '@blueprintjs/table/lib/css/table.css';
import '@blueprintjs/datetime2/lib/css/blueprint-datetime2.css';
import './App.css'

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

function App() {
  const { 
    sortedData, 
    sortConfigs, 
    selectedRows, 
    isDarkMode,
    updatePerson, 
    bulkUpdateColumn,
    handleSort, 
    clearSort, 
    addCustomProfession,
    toggleRowSelection,
    selectAllRows,
    clearSelection,
    toggleDarkMode
  } = useTableStore();
  
  const [bulkEditDialog, setBulkEditDialog] = useState<{
    isOpen: boolean;
    column: keyof Person | null;
    columnName: string;
  }>({ isOpen: false, column: null, columnName: '' });
  
  const [bulkEditValue, setBulkEditValue] = useState('');
  const [focusedRegion, setFocusedRegion] = useState<any>(undefined);
  
  // Sidebar state
  const [sidebarSections, setSidebarSections] = useState({
    section1: false,
    section2: false,
    section3: false
  });

  const toggleSidebarSection = (section: 'section1' | 'section2' | 'section3') => {
    setSidebarSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const isAnySidebarOpen = sidebarSections.section1 || sidebarSections.section2 || sidebarSections.section3;

  // Apply dark mode to document body and html
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('bp5-dark');
      document.body.classList.add('bp5-dark');
    } else {
      document.documentElement.classList.remove('bp5-dark');
      document.body.classList.remove('bp5-dark');
    }
  }, [isDarkMode]);

  const renderSelectionCell = (rowIndex: number) => {
    const person = sortedData[rowIndex];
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

  const openBulkEditDialog = (column: keyof Person, columnName: string) => {
    if (selectedRows.size === 0) return;
    setBulkEditDialog({ isOpen: true, column, columnName });
    setBulkEditValue('');
  };

  const handleBulkEdit = () => {
    if (!bulkEditDialog.column) return;
    
    let processedValue: any = bulkEditValue;
    
    if (bulkEditDialog.column === 'id' || bulkEditDialog.column === 'salary') {
      processedValue = parseInt(bulkEditValue) || 0;
    } else if (bulkEditDialog.column === 'isActive') {
      processedValue = bulkEditValue === 'true';
    }
    
    bulkUpdateColumn(bulkEditDialog.column, processedValue);
    setBulkEditDialog({ isOpen: false, column: null, columnName: '' });
    setBulkEditValue('');
  };

  const renderEditableCell = (rowIndex: number, columnKey: keyof Person) => {
    const person = sortedData[rowIndex];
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

  const renderTable = (title: string) => (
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

  return (
    <div className={`app ${isDarkMode ? 'bp5-dark' : ''}`} style={{ height: '100vh', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 20px 10px 20px', flexShrink: 0 }}>
        <h1 style={{ margin: 0 }}>Employee Directory - Multiple Tables</h1>
        <Button
          icon={isDarkMode ? 'flash' : 'moon'}
          onClick={toggleDarkMode}
          text={isDarkMode ? 'Light Mode' : 'Dark Mode'}
        />
      </div>
      
      {/* Main Content Area */}
      <div style={{ display: 'flex', height: 'calc(100vh - 80px)', overflow: 'hidden' }}>
        {/* Left Sidebar */}
        <div className="sidebar" style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          width: isAnySidebarOpen ? '300px' : '60px',
          transition: 'width 0.3s ease',
          borderRight: '1px solid #e1e8ed',
          backgroundColor: isDarkMode ? '#30404d' : '#f5f8fa'
        }}>
          {/* Section 1 */}
          <div style={{ borderBottom: '1px solid #e1e8ed' }}>
            <Button
              icon="settings"
              minimal
              fill
              onClick={() => toggleSidebarSection('section1')}
              text={isAnySidebarOpen ? 'Settings' : undefined}
              style={{ 
                justifyContent: isAnySidebarOpen ? 'flex-start' : 'center',
                height: '50px',
                borderRadius: 0
              }}
            />
            <Collapse isOpen={sidebarSections.section1}>
              <div style={{ padding: '20px', minHeight: '200px' }}>
                <h4>Settings Panel</h4>
                <p>Settings content goes here...</p>
              </div>
            </Collapse>
          </div>
          
          {/* Section 2 */}
          <div style={{ borderBottom: '1px solid #e1e8ed' }}>
            <Button
              icon="filter"
              minimal
              fill
              onClick={() => toggleSidebarSection('section2')}
              text={isAnySidebarOpen ? 'Filters' : undefined}
              style={{ 
                justifyContent: isAnySidebarOpen ? 'flex-start' : 'center',
                height: '50px',
                borderRadius: 0
              }}
            />
            <Collapse isOpen={sidebarSections.section2}>
              <div style={{ padding: '20px', minHeight: '200px' }}>
                <h4>Filters Panel</h4>
                <p>Filter content goes here...</p>
              </div>
            </Collapse>
          </div>
          
          {/* Section 3 */}
          <div style={{ flex: 1 }}>
            <Button
              icon="chart"
              minimal
              fill
              onClick={() => toggleSidebarSection('section3')}
              text={isAnySidebarOpen ? 'Analytics' : undefined}
              style={{ 
                justifyContent: isAnySidebarOpen ? 'flex-start' : 'center',
                height: '50px',
                borderRadius: 0
              }}
            />
            <Collapse isOpen={sidebarSections.section3}>
              <div style={{ padding: '20px', minHeight: '200px' }}>
                <h4>Analytics Panel</h4>
                <p>Analytics content goes here...</p>
              </div>
            </Collapse>
          </div>
        </div>
        
        {/* Main Table Area */}
        <div style={{ 
          flex: 1, 
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <Card className="main-card" style={{ 
            flex: 1,
            margin: '0 20px 20px 20px',
            padding: '20px',
            overflow: 'auto',
            display: 'flex',
            flexDirection: 'column'
          }}>
            {renderTable("Engineering Team")}
            {renderTable("Sales Team")}
            {renderTable("Marketing Team")}
          </Card>
        </div>
      </div>
      
      <Dialog
        isOpen={bulkEditDialog.isOpen}
        onClose={() => setBulkEditDialog({ isOpen: false, column: null, columnName: '' })}
        title={`Bulk Edit ${bulkEditDialog.columnName}`}
        canOutsideClickClose={false}
        style={{ width: '400px' }}
        portalClassName="bulk-edit-dialog"
      >
        <DialogBody>
          <p>
            This will update the <strong>{bulkEditDialog.columnName}</strong> field for{' '}
            <strong>{selectedRows.size}</strong> selected rows.
          </p>
          {bulkEditDialog.column && (() => {
            const fieldConfig = FIELD_CONFIGS[bulkEditDialog.column];
            
            if (fieldConfig.type === FieldType.SELECT) {
              return (
                <Select<string>
                  items={fieldConfig.options || []}
                  itemRenderer={(item, { handleClick }) => (
                    <MenuItem text={item} onClick={handleClick} />
                  )}
                  onItemSelect={(item) => setBulkEditValue(item)}
                  activeItem={bulkEditValue}
                  filterable={false}
                >
                  <Button text={bulkEditValue || `Select ${fieldConfig.label}`} />
                </Select>
              );
            }
            
            if (fieldConfig.type === FieldType.SELECT_WITH_CUSTOM) {
              return (
                <Select<string>
                  items={getProfessionOptions()}
                  itemRenderer={(item, { handleClick }) => (
                    <MenuItem text={item} onClick={handleClick} />
                  )}
                  onItemSelect={(item) => setBulkEditValue(item)}
                  activeItem={bulkEditValue}
                  createNewItemFromQuery={(query) => query}
                  createNewItemRenderer={(query, active) => (
                    <MenuItem
                      text={`Create "${query}"`}
                      active={active}
                      onClick={() => {
                        addCustomProfession(query);
                        setBulkEditValue(query);
                      }}
                    />
                  )}
                  filterable={true}
                >
                  <Button text={bulkEditValue || `Select ${fieldConfig.label}`} />
                </Select>
              );
            }
            
            if (fieldConfig.type === FieldType.BOOLEAN) {
              return (
                <Switch
                  checked={bulkEditValue === 'true'}
                  onChange={(e) => setBulkEditValue(e.currentTarget.checked ? 'true' : 'false')}
                  label={fieldConfig.label}
                />
              );
            }
            
            if (fieldConfig.type === FieldType.INTEGER) {
              return (
                <NumericInput
                  placeholder={fieldConfig.placeholder}
                  value={bulkEditValue ? parseInt(bulkEditValue) : undefined}
                  onValueChange={(num) => setBulkEditValue(String(num || ''))}
                  min={fieldConfig.min}
                  max={fieldConfig.max}
                  fill={true}
                />
              );
            }
            
            if (fieldConfig.type === FieldType.DATE) {
              return (
                <DateInput
                  value={bulkEditValue || ''}
                  onChange={(dateStr) => setBulkEditValue(dateStr || '')}
                  fill={true}
                />
              );
            }
            
            // Default string input
            return (
              <InputGroup
                placeholder={fieldConfig.placeholder || `Enter ${fieldConfig.label.toLowerCase()}...`}
                value={bulkEditValue}
                onChange={(e) => setBulkEditValue(e.target.value)}
              />
            );
          })()}
        </DialogBody>
        <DialogFooter
          actions={
            <>
              <Button onClick={() => setBulkEditDialog({ isOpen: false, column: null, columnName: '' })}>
                Cancel
              </Button>
              <Button intent="primary" onClick={handleBulkEdit} disabled={!bulkEditValue}>
                Update {selectedRows.size} Rows
              </Button>
            </>
          }
        />
      </Dialog>
    </div>
  )
}

export default App