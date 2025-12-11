export interface Student {
  id: string;
  name: string;
  grade: string;
  section: string;
  rollNumber: string;
  avatar: string;
  avatarAlt: string;
}

export interface AttendanceRecord {
  date: string;
  status: 'present' | 'absent' | 'late';
  remarks?: string;
}

export interface AttendanceSummary {
  currentWeek: {
    present: number;
    absent: number;
    late: number;
  };
  monthlyPercentage: number;
  totalDays: number;
  presentDays: number;
  recentAbsences: Array<{
    date: string;
    reason?: string;
    notificationSent: boolean;
    timestamp: string;
  }>;
}

export interface SubjectGrade {
  subjectId: string;
  subjectName: string;
  grade: string;
  score: number;
  maxScore: number;
  percentage: number;
  teacherName: string;
  lastUpdated: string;
  trend: 'up' | 'down' | 'stable';
}

export interface AcademicPerformance {
  overallGPA: number;
  maxGPA: number;
  subjects: SubjectGrade[];
  termAverage: number;
  classRank: number;
  totalStudents: number;
}

export interface Activity {
  id: string;
  type: 'grade' | 'attendance' | 'communication' | 'announcement';
  title: string;
  description: string;
  timestamp: string;
  icon: string;
  priority: 'high' | 'medium' | 'low';
  actionRequired?: boolean;
}

export interface EmergencyBroadcast {
  id: string;
  message: string;
  timestamp: string;
  severity: 'critical' | 'high' | 'medium';
  sender: string;
  acknowledged: boolean;
}

export interface TeacherMessage {
  id: string;
  teacherName: string;
  teacherAvatar: string;
  teacherAvatarAlt: string;
  subject: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface LibraryBook {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  coverImageAlt: string;
  dueDate?: string;
  status: 'borrowed' | 'available' | 'overdue';
}

export interface NotificationPreference {
  attendance: boolean;
  grades: boolean;
  announcements: boolean;
  emergencies: boolean;
  smsEnabled: boolean;
  emailEnabled: boolean;
}