import { useState } from 'react';
import Icon from '../../../../components/ui/Icon';
import Button from '../../../../components/ui/Button';
import type { BulkAction } from '../types';

interface BulkActionsPanelProps {
  selectedCount: number;
  totalCount: number;
  onBulkAction: (action: BulkAction['type']) => void;
  onSelectAll: () => void;
  onDeselectAll: () => void;
}

const BulkActionsPanel = ({
  selectedCount,
  totalCount,
  onBulkAction,
  onSelectAll,
  onDeselectAll
}: BulkActionsPanelProps) => {
  const [showConfirm, setShowConfirm] = useState<BulkAction['type'] | null>(null);

  const bulkActions: BulkAction[] = [
    {
      type: 'mark-all-present',
      label: 'Mark All Present',
      icon: 'CheckCircle',
      confirmRequired: true
    },
    {
      type: 'mark-all-absent',
      label: 'Mark All Absent',
      icon: 'XCircle',
      confirmRequired: true
    },
    {
      type: 'import-previous',
      label: 'Import Previous Day',
      icon: 'Copy',
      confirmRequired: true
    },
    {
      type: 'send-sms',
      label: 'Send SMS Notifications',
      icon: 'MessageSquare',
      confirmRequired: true
    }
  ];

  const handleActionClick = (action: BulkAction) => {
    if (action.confirmRequired) {
      setShowConfirm(action.type);
    } else {
      onBulkAction(action.type);
    }
  };

  const handleConfirm = () => {
    if (showConfirm) {
      onBulkAction(showConfirm);
      setShowConfirm(null);
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-soft p-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Icon name="Users" size={20} color="var(--color-primary)" />
            <span className="text-sm font-heading font-semibold text-foreground">
              Bulk Actions
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              {selectedCount} of {totalCount} selected
            </span>
            {selectedCount > 0 && (
              <Button
                variant="outline"
                iconName="X"
                onClick={onDeselectAll}
              >
                Clear
              </Button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {selectedCount === 0 && (
            <Button
              variant="outline"
              iconName="CheckSquare"
              onClick={onSelectAll}
            >
              Select All
            </Button>
          )}

          {bulkActions.map((action) => (
            <Button
              key={action.type}
              variant={action.type === 'mark-all-absent' ? 'default' : 'outline'}
              iconName={action.icon}
              onClick={() => handleActionClick(action)}
            >
              {action.label}
            </Button>
          ))}
        </div>
      </div>

      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[2000] p-4">
          <div className="bg-popover border border-border rounded-lg shadow-soft-lg max-w-md w-full p-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="flex-shrink-0 w-10 h-10 bg-warning/10 rounded-full flex items-center justify-center">
                <Icon name="AlertTriangle" size={20} color="var(--color-warning)" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                  Confirm Bulk Action
                </h3>
                <p className="text-sm text-muted-foreground">
                  Are you sure you want to perform this action for {selectedCount} student{selectedCount !== 1 ? 's' : ''}?
                  This action cannot be undone.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 justify-end">
              <Button
                variant="outline"
                onClick={() => setShowConfirm(null)}
              >
                Cancel
              </Button>
              <Button
                variant={showConfirm === 'mark-all-absent' ? 'default' : 'outline'}
                onClick={handleConfirm}
              >
                Confirm
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BulkActionsPanel;