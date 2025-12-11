import type { AcademicPerformance } from '../types';
import Icon from '../../../../components/ui/Icon';

interface AcademicPerformanceCardProps {
  performance: AcademicPerformance;
}

const AcademicPerformanceCard = ({ performance }: AcademicPerformanceCardProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-foreground">
          Academic Performance
        </h3>
        <Icon name="TrendingUp" size={20} color="var(--color-primary)" />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-primary/10 rounded-md">
          <div>
            <p className="text-sm font-caption text-muted-foreground mb-1">Overall GPA</p>
            <p className="text-3xl font-heading font-bold text-primary">
              {performance.overallGPA.toFixed(2)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm font-caption text-muted-foreground mb-1">Out of</p>
            <p className="text-2xl font-heading font-bold text-foreground">
              {performance.maxGPA.toFixed(1)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-muted rounded-md">
            <p className="text-xs font-caption text-muted-foreground mb-1">Term Average</p>
            <p className="text-xl font-heading font-bold text-foreground">
              {performance.termAverage.toFixed(1)}%
            </p>
          </div>
          <div className="p-3 bg-muted rounded-md">
            <p className="text-xs font-caption text-muted-foreground mb-1">Class Rank</p>
            <p className="text-xl font-heading font-bold text-foreground">
              {performance.classRank}/{performance.totalStudents}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-caption font-medium text-foreground">Recent Grades</p>
          {performance.subjects.slice(0, 3).map((subject) => (
            <div
              key={subject.subjectId}
              className="flex items-center justify-between p-3 bg-muted rounded-md hover:bg-muted/80 transition-colors duration-200"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {subject.subjectName}
                </p>
                <p className="text-xs text-muted-foreground">{subject.teacherName}</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-right">
                  <p className="text-lg font-heading font-bold text-foreground">
                    {subject.grade}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {subject.score}/{subject.maxScore}
                  </p>
                </div>
                <Icon
                  name={
                    subject.trend === 'up' ?'TrendingUp'
                      : subject.trend === 'down' ?'TrendingDown' :'Minus'
                  }
                  size={16}
                  color={
                    subject.trend === 'up' ?'var(--color-success)'
                      : subject.trend === 'down' ?'var(--color-error)' :'var(--color-muted-foreground)'
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AcademicPerformanceCard;