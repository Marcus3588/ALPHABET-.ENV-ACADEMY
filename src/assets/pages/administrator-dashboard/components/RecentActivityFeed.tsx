import type { RecentActivity } from '../types';
import Icon from '../../../../components/ui/Icon';

interface RecentActivityFeedProps {
  activities: RecentActivity[];
}

const RecentActivityFeed = ({ activities }: RecentActivityFeedProps) => {
  const getActivityColor = (type: string) => {
    switch (type) {
      case 'enrollment':
        return 'bg-success/10 text-success';
      case 'attendance':
        return 'bg-secondary/10 text-secondary';
      case 'grade':
        return 'bg-primary/10 text-primary';
      case 'fee':
        return 'bg-warning/10 text-warning';
      case 'communication':
        return 'bg-accent/10 text-accent';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
      <h2 className="text-lg font-heading font-semibold text-foreground mb-6">
        Recent Activity
      </h2>

      <div className="space-y-4 max-h-96 overflow-y-auto">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors duration-200"
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${getActivityColor(activity.type)}`}>
              <Icon name={activity.icon} size={20} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground mb-1">{activity.description}</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{activity.user}</span>
                <span>•</span>
                <span>
                  {new Date(activity.timestamp).toLocaleString('en-GB', {
                    day: '2-digit',
                    month: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivityFeed;