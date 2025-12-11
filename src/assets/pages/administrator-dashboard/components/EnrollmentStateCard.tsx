import Icon from '../../../../components/ui/Icon';
import type { EnrollmentStats } from '../types';

interface EnrollmentStatsCardProps {
  stats: EnrollmentStats;
}

const EnrollmentStatsCard = ({ stats }: EnrollmentStatsCardProps) => {
  const statItems = [
    {
      label: 'Total Students',
      value: stats.totalStudents,
      icon: 'Users',
      color: 'text-primary'
    },
    {
      label: 'New Enrollments',
      value: stats.newEnrollments,
      icon: 'UserPlus',
      color: 'text-success'
    },
    {
      label: 'Active',
      value: stats.activeStudents,
      icon: 'CheckCircle',
      color: 'text-secondary'
    },
    {
      label: 'Inactive',
      value: stats.inactiveStudents,
      icon: 'XCircle',
      color: 'text-muted-foreground'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-heading font-semibold text-foreground">
          Enrollment Statistics
        </h2>
        <Icon name="TrendingUp" size={20} color="var(--color-success)" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statItems.map((item) => (
          <div key={item.label} className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Icon name={item.icon} size={24} color={`var(--color-${item.color.replace('text-', '')})`} />
            </div>
            <p className="text-2xl font-heading font-bold text-foreground mb-1">
              {item.value.toLocaleString()}
            </p>
            <p className="text-xs font-caption text-muted-foreground">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Gender Distribution:</span>
          <div className="flex items-center gap-4">
            <span className="text-foreground">
              Male: <strong>{stats.maleStudents}</strong>
            </span>
            <span className="text-foreground">
              Female: <strong>{stats.femaleStudents}</strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnrollmentStatsCard;