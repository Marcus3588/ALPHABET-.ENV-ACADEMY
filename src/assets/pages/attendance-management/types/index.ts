export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  class: string;
  section: string;
  avatar: string;
  avatarAlt: string;
  parentPhone: string;
  parentName: string;
  attendancePercentage: number;
}

export interface AttendanceRecord {
  studentId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused';
  arrivalTime?: string;
  excuseCode?: string;
  excuseDocument?: string;
  smsStatus: 'pending' | 'sent' | 'delivered' | 'failed' | 'retrying';
  smsTimestamp?: string;
  markedBy: string;
  notes?: string;
}

export interface ClassSection {
  id: string;
  name: string;
  section: string;
  totalStudents: number;
  presentToday: number;
  absentToday: number;
  lateToday: number;
}

export interface AttendanceStats {
  totalStudents: number;
  presentCount: number;
  absentCount: number;
  lateCount: number;
  excusedCount: number;
  attendanceRate: number;
}

export interface ExcuseCode {
  code: string;
  label: string;
  requiresDocument: boolean;
}

export interface BulkAction {
  type: 'mark-all-present' | 'mark-all-absent' | 'import-previous' | 'send-sms';
  label: string;
  icon: string;
  confirmRequired: boolean;
}

export interface AttendanceFilter {
  classId: string;
  section: string;
  dateRange: {
    start: string;
    end: string;
  };
  status: 'all' | 'present' | 'absent' | 'late' | 'excused';
}

export interface ParentNotification {
  id: string;
  studentId: string;
  parentPhone: string;
  message: string;
  status: 'pending' | 'sent' | 'delivered' | 'failed' | 'retrying';
  timestamp: string;
  errorMessage?: string;
} 