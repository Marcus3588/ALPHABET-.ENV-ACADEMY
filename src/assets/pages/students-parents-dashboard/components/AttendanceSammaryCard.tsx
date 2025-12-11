import type { AttendanceSummary } from '../types';
import Icon from '../../../../components/ui/Icon';

interface AttendanceSummaryCardProps {
  summary: AttendanceSummary;
}

const AttendanceSummaryCard = ({ summary }: AttendanceSummaryCardProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-foreground">
          Attendance Summary
        </h3>
        <Icon name="Calendar" size={20} color="var(--color-primary)" />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-center">
          <div className="relative w-32 h-32">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="var(--color-muted)"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="var(--color-success)"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${(summary.monthlyPercentage / 100) * 351.86} 351.86`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-heading font-bold text-foreground">
                {summary.monthlyPercentage}%
              </span>
              <span className="text-xs text-muted-foreground">This Month</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-success/10 rounded-md">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Icon name="CheckCircle" size={16} color="var(--color-success)" />
              <span className="text-xs font-caption text-muted-foreground">Present</span>
            </div>
            <p className="text-xl font-heading font-bold text-success">
              {summary.currentWeek.present}
            </p>
          </div>
          <div className="text-center p-3 bg-error/10 rounded-md">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Icon name="XCircle" size={16} color="var(--color-error)" />
              <span className="text-xs font-caption text-muted-foreground">Absent</span>
            </div>
            <p className="text-xl font-heading font-bold text-error">
              {summary.currentWeek.absent}
            </p>
          </div>
          <div className="text-center p-3 bg-warning/10 rounded-md">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Icon name="Clock" size={16} color="var(--color-warning)" />
              <span className="text-xs font-caption text-muted-foreground">Late</span>
            </div>
            <p className="text-xl font-heading font-bold text-warning">
              {summary.currentWeek.late}
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-muted-foreground">Total Days:</span>
            <span className="font-medium text-foreground">{summary.totalDays}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Present Days:</span>
            <span className="font-medium text-foreground">{summary.presentDays}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceSummaryCard;