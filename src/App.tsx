import { Card, MenuItem, Switch, Button, Dialog, DialogBody, DialogFooter, InputGroup, NumericInput, Collapse } from '@blueprintjs/core';
import { Select } from '@blueprintjs/select';
import { DateInput } from '@blueprintjs/datetime';
import type { Person } from './data';
import { useTableStore, getProfessionOptions } from './store';
import { Department as DepartmentEnum } from './data';
import { FIELD_CONFIGS, FieldType } from './fieldTypes';
import { DepartmentTable } from './DepartmentTable';
import { useState, useEffect, useMemo, useCallback } from 'react';
import '@blueprintjs/core/lib/css/blueprint.css';
import '@blueprintjs/table/lib/css/table.css';
import '@blueprintjs/datetime2/lib/css/blueprint-datetime2.css';
import './App.css'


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

  const openBulkEditDialog = useCallback((column: keyof Person, columnName: string) => {
    if (selectedRows.size === 0) return;
    setBulkEditDialog({ isOpen: true, column, columnName });
    setBulkEditValue('');
  }, [selectedRows.size]);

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

  // Memoize department data to prevent recalculation on every render
  const departmentTables = useMemo(() => {
    return Object.values(DepartmentEnum).map(department => {
      const departmentData = sortedData.filter(person => person.department === department);
      return {
        department,
        data: departmentData,
        hasData: departmentData.length > 0
      };
    }).filter(dept => dept.hasData);
  }, [sortedData]);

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
            {departmentTables.map(({ department, data }) => (
              <div key={department} style={{ marginBottom: '40px' }}>
                <DepartmentTable
                  title={`${department} Department`}
                  tableData={data}
                  sortConfigs={sortConfigs}
                  selectedRows={selectedRows}
                  isDarkMode={isDarkMode}
                  focusedRegion={focusedRegion}
                  updatePerson={updatePerson}
                  bulkUpdateColumn={bulkUpdateColumn}
                  handleSort={handleSort}
                  clearSort={clearSort}
                  addCustomProfession={addCustomProfession}
                  toggleRowSelection={toggleRowSelection}
                  selectAllRows={selectAllRows}
                  clearSelection={clearSelection}
                  openBulkEditDialog={openBulkEditDialog}
                  setFocusedRegion={setFocusedRegion}
                />
              </div>
            ))}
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