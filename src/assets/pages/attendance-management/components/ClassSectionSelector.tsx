import type { ClassSection } from '../types';
import Icon from '../../../../components/ui/Icon';

interface ClassSectionSelectorProps {
  classes: ClassSection[];
  selectedClass: string;
  onClassChange: (classId: string) => void;
}

const ClassSectionSelector = ({
  classes,
  selectedClass,
  onClassChange
}: ClassSectionSelectorProps) => {
  return (
    <div className="bg-card border border-border rounded-lg shadow-soft p-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="School" size={20} color="var(--color-primary)" />
        <h3 className="text-sm font-heading font-semibold text-foreground">
          Select Class
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {classes.map((classItem) => {
          const isSelected = selectedClass === classItem.id;
          const attendanceRate = classItem.totalStudents > 0
            ? ((classItem.presentToday / classItem.totalStudents) * 100).toFixed(1)
            : '0.0';

          return (
            <button
              key={classItem.id}
              onClick={() => onClassChange(classItem.id)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                isSelected
                  ? 'border-primary bg-primary/5 shadow-soft'
                  : 'border-border bg-background hover:border-primary/50 hover:bg-muted'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="text-sm font-heading font-semibold text-foreground">
                    {classItem.name}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Section {classItem.section}
                  </p>
                </div>
                {isSelected && (
                  <Icon name="CheckCircle" size={18} color="var(--color-primary)" />
                )}
              </div>

              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center gap-1">
                  <Icon name="Users" size={14} color="var(--color-muted-foreground)" />
                  <span className="text-xs font-mono text-muted-foreground">
                    {classItem.totalStudents}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Icon name="CheckCircle" size={14} color="var(--color-success)" />
                  <span className="text-xs font-mono text-success">
                    {classItem.presentToday}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Icon name="XCircle" size={14} color="var(--color-error)" />
                  <span className="text-xs font-mono text-error">
                    {classItem.absentToday}
                  </span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-border">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Attendance Rate</span>
                  <span className={`text-sm font-heading font-bold ${
                    parseFloat(attendanceRate) >= 90 ? 'text-success' :
                    parseFloat(attendanceRate) >= 75 ? 'text-warning' : 'text-error'
                  }`}>
                    {attendanceRate}%
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ClassSectionSelector;