import type { Student } from '../types';
import Icon from '../../../../components/ui/Icon';

interface StudentInfoCardProps {
  student: Student;
}

const StudentInfoCard = ({ student }: StudentInfoCardProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <img
            src={student.avatar}
            alt={student.avatarAlt}
            className="w-20 h-20 rounded-full object-cover border-2 border-primary"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-xl font-heading font-semibold text-foreground mb-1">
            {student.name}
          </h2>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Icon name="GraduationCap" size={16} />
              <span>Grade {student.grade} - Section {student.section}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Icon name="Hash" size={16} />
              <span>Roll No: {student.rollNumber}</span>
            </div>
          </div>
        </div>
        <div className="flex-shrink-0">
          <button className="p-2 hover:bg-muted rounded-md transition-colors duration-200">
            <Icon name="Settings" size={20} color="var(--color-muted-foreground)" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentInfoCard;