import { Card, Button } from '@blueprintjs/core';
import { useState } from 'react';
import type { Person } from './data';
import { useTableStore } from './store';
import { useDarkMode } from './hooks/useDarkMode';
import { EmployeeTable } from './components/EmployeeTable';
import { BulkEditDialog } from './components/BulkEditDialog';
import '@blueprintjs/core/lib/css/blueprint.css';
import '@blueprintjs/table/lib/css/table.css';
import '@blueprintjs/datetime2/lib/css/blueprint-datetime2.css';
import './App.css';

function App() {
  const { selectedRows, bulkUpdateColumn, addCustomProfession } = useTableStore();
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  
  const [bulkEditDialog, setBulkEditDialog] = useState<{
    isOpen: boolean;
    column: keyof Person | null;
    columnName: string;
  }>({ isOpen: false, column: null, columnName: '' });
  
  const [bulkEditValue, setBulkEditValue] = useState('');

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

  const closeBulkEditDialog = () => {
    setBulkEditDialog({ isOpen: false, column: null, columnName: '' });
    setBulkEditValue('');
  };

  return (
    <div className={`app ${isDarkMode ? 'bp5-dark' : ''}`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Employee Directory - Multiple Tables</h1>
        <Button
          icon={isDarkMode ? 'flash' : 'moon'}
          onClick={toggleDarkMode}
          text={isDarkMode ? 'Light Mode' : 'Dark Mode'}
        />
      </div>
      
      <Card className="main-card">
        <EmployeeTable 
          title="Engineering Team" 
          isDarkMode={isDarkMode}
          onBulkEdit={openBulkEditDialog}
        />
        <EmployeeTable 
          title="Sales Team" 
          isDarkMode={isDarkMode}
          onBulkEdit={openBulkEditDialog}
        />
        <EmployeeTable 
          title="Marketing Team" 
          isDarkMode={isDarkMode}
          onBulkEdit={openBulkEditDialog}
        />
      </Card>
      
      <BulkEditDialog
        isOpen={bulkEditDialog.isOpen}
        column={bulkEditDialog.column}
        columnName={bulkEditDialog.columnName}
        selectedCount={selectedRows.size}
        value={bulkEditValue}
        onClose={closeBulkEditDialog}
        onValueChange={setBulkEditValue}
        onConfirm={handleBulkEdit}
        onAddCustomProfession={addCustomProfession}
      />
    </div>
  );
}

export default App;