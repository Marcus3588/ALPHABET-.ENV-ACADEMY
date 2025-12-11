import React from 'react';

interface OfflineCapabilityManagerProps {
  showDetailedStatus?: boolean;
}

const OfflineCapabilityManager: React.FC<OfflineCapabilityManagerProps> = ({ showDetailedStatus }) => {
  const [isOnline, setIsOnline] = React.useState(true);

  React.useEffect(() => {
    setIsOnline(navigator.onLine);
    window.addEventListener('online', () => setIsOnline(true));
    window.addEventListener('offline', () => setIsOnline(false));
  }, []);

  return (
    <div className="flex items-center gap-2">
      <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-success' : 'bg-error'}`}></span>
      {showDetailedStatus && (
        <span className="text-xs text-muted-foreground">
          {isOnline ? 'Online' : 'Offline'}
        </span>
      )}
    </div>
  );
};

export default OfflineCapabilityManager;
