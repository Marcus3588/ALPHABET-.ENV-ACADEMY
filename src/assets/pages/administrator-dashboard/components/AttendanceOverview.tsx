import Icon from '../../../../components/ui/Icon';
import type { AttendanceSummary } from '../types';

interface AttendanceOverviewProps {
  summaries: AttendanceSummary[];
}

const AttendanceOverview = ({ summaries }: AttendanceOverviewProps) => {
  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return 'TrendingUp';
      case 'down':
        return 'TrendingDown';
      default:
        return 'Minus';
    }
  };

  const getTrendColor = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return 'text-success';
      case 'down':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-heading font-semibold text-foreground">
          Attendance Overview
        </h2>
        <a
          href="/attendance-management"
          className="text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-200"
        >
          View Details →
        </a>
      </div>

      <div className="space-y-4">
        {summaries.map((summary) => (
          <div
            key={summary.classId}
            className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors duration-200"
          >
            <div className="flex-1">
              <h3 className="text-sm font-medium text-foreground mb-1">
                {summary.className}
              </h3>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span>Total: {summary.totalStudents}</span>
                <span className="text-success">Present: {summary.presentToday}</span>
                <span className="text-error">Absent: {summary.absentToday}</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-lg font-heading font-bold text-foreground">
                  {summary.attendanceRate}%
                </p>
                <p className="text-xs text-muted-foreground">Rate</p>
              </div>
              <Icon
                name={getTrendIcon(summary.trend)}
                size={20}
                className={getTrendColor(summary.trend)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AttendanceOverview;