import { Dialog, DialogBody, DialogFooter, Button, InputGroup, NumericInput, Switch } from '@blueprintjs/core';
import { Select } from '@blueprintjs/select';
import { DateInput } from '@blueprintjs/datetime';
import { MenuItem } from '@blueprintjs/core';
import type { Person } from '../../data';
import { FIELD_CONFIGS, FieldType } from '../../fieldTypes';
import { getProfessionOptions } from '../../store';

interface BulkEditDialogProps {
  isOpen: boolean;
  column: keyof Person | null;
  columnName: string;
  selectedCount: number;
  value: string;
  onClose: () => void;
  onValueChange: (value: string) => void;
  onConfirm: () => void;
  onAddCustomProfession: (profession: string) => void;
}

export const BulkEditDialog = ({
  isOpen,
  column,
  columnName,
  selectedCount,
  value,
  onClose,
  onValueChange,
  onConfirm,
  onAddCustomProfession
}: BulkEditDialogProps) => {
  const renderInput = () => {
    if (!column) return null;
    
    const fieldConfig = FIELD_CONFIGS[column];
    
    if (fieldConfig.type === FieldType.SELECT) {
      return (
        <Select<string>
          items={fieldConfig.options || []}
          itemRenderer={(item, { handleClick }) => (
            <MenuItem text={item} onClick={handleClick} />
          )}
          onItemSelect={(item) => onValueChange(item)}
          activeItem={value}
          filterable={false}
        >
          <Button text={value || `Select ${fieldConfig.label}`} />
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
          onItemSelect={(item) => onValueChange(item)}
          activeItem={value}
          createNewItemFromQuery={(query) => query}
          createNewItemRenderer={(query, active) => (
            <MenuItem
              text={`Create "${query}"`}
              active={active}
              onClick={() => {
                onAddCustomProfession(query);
                onValueChange(query);
              }}
            />
          )}
          filterable={true}
        >
          <Button text={value || `Select ${fieldConfig.label}`} />
        </Select>
      );
    }
    
    if (fieldConfig.type === FieldType.BOOLEAN) {
      return (
        <Switch
          checked={value === 'true'}
          onChange={(e) => onValueChange(e.currentTarget.checked ? 'true' : 'false')}
          label={fieldConfig.label}
        />
      );
    }
    
    if (fieldConfig.type === FieldType.INTEGER) {
      return (
        <NumericInput
          placeholder={fieldConfig.placeholder}
          value={value ? parseInt(value) : undefined}
          onValueChange={(num) => onValueChange(String(num || ''))}
          min={fieldConfig.min}
          max={fieldConfig.max}
          fill={true}
        />
      );
    }
    
    if (fieldConfig.type === FieldType.DATE) {
      return (
        <DateInput
          value={value || ''}
          onChange={(dateStr) => onValueChange(dateStr || '')}
          fill={true}
        />
      );
    }
    
    // Default string input
    return (
      <InputGroup
        placeholder={fieldConfig.placeholder || `Enter ${fieldConfig.label.toLowerCase()}...`}
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
      />
    );
  };

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title={`Bulk Edit ${columnName}`}
      canOutsideClickClose={false}
      style={{ width: '400px' }}
      portalClassName="bulk-edit-dialog"
    >
      <DialogBody>
        <p>
          This will update the <strong>{columnName}</strong> field for{' '}
          <strong>{selectedCount}</strong> selected rows.
        </p>
        {renderInput()}
      </DialogBody>
      <DialogFooter
        actions={
          <>
            <Button onClick={onClose}>
              Cancel
            </Button>
            <Button intent="primary" onClick={onConfirm} disabled={!value}>
              Update {selectedCount} Rows
            </Button>
          </>
        }
      />
    </Dialog>
  );
};