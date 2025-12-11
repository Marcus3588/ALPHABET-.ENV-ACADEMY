export interface EnrollmentStats {
  totalStudents: number;
  newEnrollments: number;
  activeStudents: number;
  inactiveStudents: number;
  maleStudents: number;
  femaleStudents: number;
}

export interface AttendanceSummary {
  classId: string;
  className: string;
  totalStudents: number;
  presentToday: number;
  absentToday: number;
  attendanceRate: number;
  trend: 'up' | 'down' | 'stable';
}

export interface AcademicPerformance {
  subject: string;
  averageScore: number;
  passRate: number;
  excellenceRate: number;
  trend: 'up' | 'down' | 'stable';
}

export interface FeePaymentStatus {
  totalExpected: number;
  totalCollected: number;
  outstanding: number;
  collectionRate: number;
  overdueCount: number;
}

export interface EmergencyBroadcast {
  id: string;
  message: string;
  recipientCount: number;
  sentCount: number;
  deliveredCount: number;
  failedCount: number;
  timestamp: string;
  status: 'draft' | 'sending' | 'completed' | 'failed';
}

export interface PendingApproval {
  id: string;
  type: 'enrollment' | 'leave' | 'fee_waiver' | 'grade_change';
  studentName: string;
  requestedBy: string;
  requestDate: string;
  priority: 'high' | 'medium' | 'low';
  description: string;
}

export interface SystemAlert {
  id: string;
  type: 'warning' | 'error' | 'info';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
}

export interface QuickAction {
  id: string;
  label: string;
  icon: string;
  route: string;
  description: string;
  color: string;
}

export interface RecentActivity {
  id: string;
  type: 'enrollment' | 'attendance' | 'grade' | 'fee' | 'communication';
  description: string;
  user: string;
  timestamp: string;
  icon: string;
}

export interface FinancialOverview {
  totalRevenue: number;
  monthlyRevenue: number;
  pendingPayments: number;
  expenses: number;
  netBalance: number;
  revenueGrowth: number;
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  department: string;
  avatar: string;
  alt: string;
  status: 'active' | 'on_leave' | 'inactive';
  contactNumber: string;
}

export interface ClassSchedule {
  id: string;
  className: string;
  subject: string;
  teacher: string;
  time: string;
  room: string;
  status: 'ongoing' | 'upcoming' | 'completed';
}