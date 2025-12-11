import React from 'react';

interface SMSStatusIndicatorProps {
  status: 'sent' | 'delivered' | 'failed';
  recipient?: string;
  timestamp?: string;
}

const SMSStatusIndicator: React.FC<SMSStatusIndicatorProps> = ({ status, recipient, timestamp }) => {
  const statusStyles = {
    sent: { bg: 'bg-primary/10', text: 'text-primary', label: '📤 Sent' },
    delivered: { bg: 'bg-success/10', text: 'text-success', label: '✓ Delivered' },
    failed: { bg: 'bg-error/10', text: 'text-error', label: '✕ Failed' }
  };

  const style = statusStyles[status];

  return (
    <div className={`p-3 rounded-md border ${style.bg}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className={`text-sm font-medium ${style.text}`}>{style.label}</p>
          {recipient && <p className="text-xs text-muted-foreground mt-1">{recipient}</p>}
        </div>
        {timestamp && <span className="text-xs text-muted-foreground">{new Date(timestamp).toLocaleDateString()}</span>}
      </div>
    </div>
  );
};

export default SMSStatusIndicator;
