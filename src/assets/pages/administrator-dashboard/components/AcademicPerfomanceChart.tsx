import type { AcademicPerformance } from '../types';

interface AcademicPerformanceChartProps {
  data: AcademicPerformance[];
}

const AcademicPerformanceChart = ({ data }: AcademicPerformanceChartProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
      <h2 className="text-lg font-heading font-semibold text-foreground mb-6">
        Academic Performance by Subject
      </h2>

      <div className="space-y-4">
        {data.map((subject) => (
          <div key={subject.subject} className="space-y-1">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">{subject.subject}</span>
              <span className="text-sm font-semibold text-primary">{subject.averageScore}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
              <div
                className="bg-primary h-full rounded-full"
                style={{ width: `${subject.averageScore}%` }}
              ></div>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Pass Rate: {subject.passRate}%</span>
              <span>Excellence: {subject.excellenceRate}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AcademicPerformanceChart;