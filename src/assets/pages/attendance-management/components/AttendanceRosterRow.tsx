import { useState } from 'react';
import Icon from '../../../../components/ui/Icon';
import Button from '../../../../components/ui/Button';
import SMSStatusIndicator from '../../../../components/ui/SMSStatusIndicator';
import type { Student, AttendanceRecord, ExcuseCode } from '../types';

interface AttendanceRosterRowProps {
  student: Student;
  attendance: AttendanceRecord | undefined;
  excuseCodes: ExcuseCode[];
  onStatusChange: (studentId: string, status: AttendanceRecord['status']) => void;
  onExcuseCodeChange: (studentId: string, code: string) => void;
  onViewHistory: (studentId: string) => void;
}

const AttendanceRosterRow = ({
  student,
  attendance,
  excuseCodes,
  onStatusChange,
  onExcuseCodeChange,
  onViewHistory
}: AttendanceRosterRowProps) => {
  const [showDetails, setShowDetails] = useState(false);

  // Map attendance SMS status to SMSStatusIndicator status
  const mapSmsStatus = (status: string): 'sent' | 'delivered' | 'failed' => {
    if (status === 'pending' || status === 'retrying') return 'sent';
    if (status === 'failed') return 'failed';
    return 'delivered'; // sent or delivered
  };

  const statusButtons = [
    { status: 'present' as const, label: 'Present', icon: 'CheckCircle', color: 'success' },
    { status: 'absent' as const, label: 'Absent', icon: 'XCircle', color: 'error' },
    { status: 'late' as const, label: 'Late', icon: 'Clock', color: 'warning' },
    { status: 'excused' as const, label: 'Excused', icon: 'FileText', color: 'accent' }
  ];

  const currentStatus = attendance?.status || 'absent';

  return (
    <div className="bg-card border border-border rounded-lg shadow-soft hover:shadow-soft-md transition-all duration-200">
      <div className="p-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <img
              src={student.avatar}
              alt={student.avatarAlt}
              className="w-12 h-12 rounded-full object-cover flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-heading font-semibold text-foreground truncate">
                {student.name}
              </h4>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-muted-foreground">
                  Roll: {student.rollNumber}
                </span>
                <span className="text-xs text-muted-foreground">•</span>
                <span className="text-xs text-muted-foreground">
                  {student.class} - {student.section}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <Icon name="TrendingUp" size={12} color="var(--color-muted-foreground)" />
                <span className={`text-xs font-mono ${
                  student.attendancePercentage >= 90 ? 'text-success' :
                  student.attendancePercentage >= 75 ? 'text-warning' : 'text-error'
                }`}>
                  {student.attendancePercentage}% attendance
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {statusButtons.map((btn) => (
              <Button
                key={btn.status}
                variant={currentStatus === btn.status ? 'default' : 'outline'}
                iconName={btn.icon}
                onClick={() => onStatusChange(student.id, btn.status)}
                className={currentStatus === btn.status ? `bg-${btn.color} hover:bg-${btn.color}/90` : ''}
              >
                {btn.label}
              </Button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {attendance?.smsStatus && (
              <SMSStatusIndicator
                status={mapSmsStatus(attendance.smsStatus)}
                recipient={student.parentPhone}
                timestamp={attendance.smsTimestamp}
              />
            )}

            <Button
              variant="outline"
              iconName={showDetails ? 'ChevronUp' : 'ChevronDown'}
              onClick={() => setShowDetails(!showDetails)}
            />
          </div>
        </div>

        {showDetails && (
          <div className="mt-4 pt-4 border-t border-border space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-caption text-muted-foreground uppercase tracking-wider mb-2 block">
                  Parent Contact
                </label>
                <div className="flex items-center gap-2">
                  <Icon name="Phone" size={16} color="var(--color-muted-foreground)" />
                  <span className="text-sm text-foreground">{student.parentPhone}</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <Icon name="User" size={16} color="var(--color-muted-foreground)" />
                  <span className="text-sm text-foreground">{student.parentName}</span>
                </div>
              </div>

              {currentStatus === 'excused' && (
                <div>
                  <label className="text-xs font-caption text-muted-foreground uppercase tracking-wider mb-2 block">
                    Excuse Reason
                  </label>
                  <select
                    value={attendance?.excuseCode || ''}
                    onChange={(e) => onExcuseCodeChange(student.id, e.target.value)}
                    className="w-full px-3 py-2 border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select excuse reason</option>
                    {excuseCodes.map(code => (
                      <option key={code.code} value={code.code}>
                        {code.label} {code.requiresDocument ? '(Document required)' : ''}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {currentStatus === 'late' && attendance?.arrivalTime && (
                <div>
                  <label className="text-xs font-caption text-muted-foreground uppercase tracking-wider mb-2 block">
                    Arrival Time
                  </label>
                  <div className="flex items-center gap-2">
                    <Icon name="Clock" size={16} color="var(--color-warning)" />
                    <span className="text-sm text-foreground">{attendance.arrivalTime}</span>
                  </div>
                </div>
              )}
            </div>

            {attendance?.smsStatus && (
              <div>
                <label className="text-xs font-caption text-muted-foreground uppercase tracking-wider mb-2 block">
                  SMS Notification Status
                </label>
                <SMSStatusIndicator
                  status={mapSmsStatus(attendance.smsStatus)}
                  recipient={student.parentPhone}
                  timestamp={attendance.smsTimestamp}
                />
              </div>
            )}

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                iconName="History"
                onClick={() => onViewHistory(student.id)}
              >
                View History
              </Button>
              {attendance?.excuseDocument && (
                <Button
                  variant="outline"
                  iconName="FileText"
                >
                  View Document
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AttendanceRosterRow;