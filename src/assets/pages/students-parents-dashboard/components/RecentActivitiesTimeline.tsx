import type { Activity } from '../types';
import Icon from '../../../../components/ui/Icon';

interface RecentActivitiesTimelineProps {
  activities: Activity[];
}

const RecentActivitiesTimeline = ({ activities }: RecentActivitiesTimelineProps) => {
  const getActivityColor = (type: Activity['type']) => {
    switch (type) {
      case 'grade':
        return 'var(--color-success)';
      case 'attendance':
        return 'var(--color-primary)';
      case 'communication':
        return 'var(--color-accent)';
      case 'announcement':
        return 'var(--color-warning)';
      default:
        return 'var(--color-muted-foreground)';
    }
  };

  const getPriorityBadge = (priority: Activity['priority']) => {
    const config = {
      high: { bg: 'bg-error/10', text: 'text-error', label: 'High' },
      medium: { bg: 'bg-warning/10', text: 'text-warning', label: 'Medium' },
      low: { bg: 'bg-muted', text: 'text-muted-foreground', label: 'Low' }
    };
    return config[priority];
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-foreground">
          Recent Activities
        </h3>
        <button className="text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-200">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={activity.id} className="relative">
            {index !== activities.length - 1 && (
              <div className="absolute left-4 top-10 bottom-0 w-0.5 bg-border"></div>
            )}
            <div className="flex gap-4">
              <div
                className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor: `${getActivityColor(activity.type)}20` }}
              >
                <Icon name={activity.icon} size={16} color={getActivityColor(activity.type)} />
              </div>
              <div className="flex-1 min-w-0 pb-4">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="text-sm font-medium text-foreground">{activity.title}</h4>
                  {activity.actionRequired && (
                    <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium text-error bg-error/10 rounded">
                      Action Required
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mb-2">{activity.description}</p>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">
                    {new Date(activity.timestamp).toLocaleString('en-GB', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                  <span
                    className={`px-2 py-0.5 text-xs font-medium rounded ${
                      getPriorityBadge(activity.priority).bg
                    } ${getPriorityBadge(activity.priority).text}`}
                  >
                    {getPriorityBadge(activity.priority).label}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivitiesTimeline;