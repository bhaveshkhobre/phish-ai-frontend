import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const BulkActionsBar = ({ selectedCount, onExport, onDelete, onCompare, onClearSelection }) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDelete = () => {
    if (showDeleteConfirm) {
      onDelete();
      setShowDeleteConfirm(false);
    } else {
      setShowDeleteConfirm(true);
      setTimeout(() => setShowDeleteConfirm(false), 3000);
    }
  };

  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 animate-slide-in">
      <div className="bg-card border-2 border-primary rounded-lg shadow-lg px-6 py-4 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-full">
            <Icon name="Check" size={16} color="var(--color-primary)" />
          </div>
          <span className="text-sm font-semibold text-foreground">
            {selectedCount} {selectedCount === 1 ? 'scan' : 'scans'} selected
          </span>
        </div>

        <div className="h-6 w-px bg-border" />

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="Download"
            iconPosition="left"
            onClick={onExport}
          >
            Export
          </Button>

          {selectedCount === 2 && (
            <Button
              variant="ghost"
              size="sm"
              iconName="GitCompare"
              iconPosition="left"
              onClick={onCompare}
            >
              Compare
            </Button>
          )}

          <Button
            variant={showDeleteConfirm ? 'destructive' : 'ghost'}
            size="sm"
            iconName={showDeleteConfirm ? 'AlertTriangle' : 'Trash2'}
            iconPosition="left"
            onClick={handleDelete}
          >
            {showDeleteConfirm ? 'Confirm Delete' : 'Delete'}
          </Button>

          <div className="h-6 w-px bg-border" />

          <button
            onClick={onClearSelection}
            className="p-2 rounded-md hover:bg-muted transition-colors duration-200"
            aria-label="Clear selection"
          >
            <Icon name="X" size={16} color="var(--color-muted-foreground)" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BulkActionsBar;