import Button from '../../../../components/ui/Button';

interface QuickActionsPanelProps {
  onViewReports: () => void;
  onAccessLibrary: () => void;
  onManageNotifications: () => void;
}

const QuickActionsPanel = ({
  onViewReports,
  onAccessLibrary,
  onManageNotifications
}: QuickActionsPanelProps) => {
  const quickActions = [
    {
      icon: 'FileText',
      label: 'View Detailed Reports',
      description: 'Access comprehensive academic and attendance reports',
      onClick: onViewReports,
      variant: 'default' as const
    },
    {
      icon: 'BookOpen',
      label: 'Digital Library',
      description: 'Browse and borrow books from the school library',
      onClick: onAccessLibrary,
      variant: 'default' as const
    },
    {
      icon: 'Bell',
      label: 'Notification Settings',
      description: 'Manage SMS and email notification preferences',
      onClick: onManageNotifications,
      variant: 'outline' as const
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
      <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
        Quick Actions
      </h3>
      <div className="space-y-3">
        {quickActions.map((action, index) => (
          <Button
            key={index}
            variant={action.variant}
            iconName={action.icon}
            iconPosition="left"
            onClick={action.onClick}
            className="w-full justify-start h-auto py-4"
          >
            <div className="text-left">
              <p className="font-medium">{action.label}</p>
              <p className="text-xs opacity-80 mt-1">{action.description}</p>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickActionsPanel;