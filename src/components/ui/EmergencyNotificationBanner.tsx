import React from 'react';

interface EmergencyNotificationBannerProps {
  message: string;
  timestamp?: string;
  severity?: 'critical' | 'high' | 'medium';
  onDismiss?: () => void;
}

const EmergencyNotificationBanner: React.FC<EmergencyNotificationBannerProps> = ({
  message,
  severity = 'high',
  onDismiss
}) => {
  const severityStyles = {
    critical: 'bg-error/10 border-error text-error',
    high: 'bg-warning/10 border-warning text-warning',
    medium: 'bg-primary/10 border-primary text-primary'
  };

  return (
    <div className={`border-b ${severityStyles[severity]} p-4 flex items-center justify-between`}>
      <div className="flex-1">
        <p className="font-semibold">⚠️ {severity.toUpperCase()}</p>
        <p className="text-sm mt-1">{message}</p>
      </div>
      <button
        onClick={onDismiss}
        className="ml-4 px-3 py-1 hover:opacity-80 transition-opacity"
      >
        ✕
      </button>
    </div>
  );
};

export default EmergencyNotificationBanner;
