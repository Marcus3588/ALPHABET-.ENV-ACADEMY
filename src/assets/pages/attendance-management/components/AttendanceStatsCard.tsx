import Icon from '../../../../components/ui/Icon';
import type { AttendanceStats } from '../types';

interface AttendanceStatsCardProps {
  stats: AttendanceStats;
  selectedDate: string;
}

const AttendanceStatsCard = ({ stats, selectedDate }: AttendanceStatsCardProps) => {
  const statItems = [
    {
      label: 'Total Students',
      value: stats.totalStudents,
      icon: 'Users',
      color: 'text-foreground',
      bgColor: 'bg-muted'
    },
    {
      label: 'Present',
      value: stats.presentCount,
      icon: 'CheckCircle',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      label: 'Absent',
      value: stats.absentCount,
      icon: 'XCircle',
      color: 'text-error',
      bgColor: 'bg-error/10'
    },
    {
      label: 'Late',
      value: stats.lateCount,
      icon: 'Clock',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      label: 'Excused',
      value: stats.excusedCount,
      icon: 'FileText',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">
            Attendance Overview
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            {new Date(selectedDate).toLocaleDateString('en-GB', {
              day: '2-digit',
              month: 'long',
              year: 'numeric'
            })}
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-lg">
          <Icon name="TrendingUp" size={20} color="var(--color-primary)" />
          <span className="text-2xl font-heading font-bold text-primary">
            {stats.attendanceRate.toFixed(1)}%
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {statItems.map((item) => (
          <div
            key={item.label}
            className={`${item.bgColor} rounded-lg p-4 transition-all duration-200 hover:shadow-soft`}
          >
            <div className="flex items-center gap-2 mb-2">
              <Icon name={item.icon} size={18} color={`var(--color-${item.color.replace('text-', '')})`} />
              <span className="text-xs font-caption text-muted-foreground uppercase tracking-wider">
                {item.label}
              </span>
            </div>
            <p className={`text-2xl font-heading font-bold ${item.color}`}>
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AttendanceStatsCard;