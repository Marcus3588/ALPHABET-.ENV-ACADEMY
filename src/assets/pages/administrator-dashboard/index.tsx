import { useState } from 'react';
import type {
  EnrollmentStats,
  AttendanceSummary,
  EmergencyBroadcast,
  FinancialOverview,
  PendingApproval,
  QuickAction,
  AcademicPerformance,
  RecentActivity
} from './types';
import Header from '../../../components/ui/Header';
import Sidebar from '../../../components/ui/Sidebar';
import EmergencyNotificationBanner from '../../../components/ui/EmergencyNotificationBanner';
import OfflineCapabilityManager from '../../../components/ui/OfflineCapabilityManager';
import EnrollmentStatsCard from './components/EnrollmentStateCard';
import AttendanceOverview from './components/AttendanceOverview';
import EmergencyBroadcastPanel from './components/EmergencyBroadcastPanel';
import FinancialOverviewCard from './components/FinancialOverviewCard';
import PendingApprovalsCard from './components/PendingApprovalCard';
import QuickActionsGrid from './components/QuickActionsGrid';
import AcademicPerformanceChart from './components/AcademicPerfomanceChart';
import RecentActivityFeed from './components/RecentActivityFeed';

const AdministratorDashboard = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showEmergencyBanner, setShowEmergencyBanner] = useState(true);

  // Fixed timestamp for consistency (no Date.now() calls during render)
  const now = new Date('2024-01-15T14:00:00Z');
  const oneHourAgo = new Date(now.getTime() - 3600000).toISOString();
  const oneDayAgo = new Date(now.getTime() - 86400000).toISOString();
  const twoDaysAgo = new Date(now.getTime() - 172800000).toISOString();
  const threeDaysAgo = new Date(now.getTime() - 259200000).toISOString();
  const thirtyMinutesAgo = new Date(now.getTime() - 1800000).toISOString();
  const twoHoursAgo = new Date(now.getTime() - 7200000).toISOString();
  const threeHoursAgo = new Date(now.getTime() - 10800000).toISOString();
  const fourHoursAgo = new Date(now.getTime() - 14400000).toISOString();

  const enrollmentStats: EnrollmentStats = {
    totalStudents: 1247,
    newEnrollments: 89,
    activeStudents: 1198,
    inactiveStudents: 49,
    maleStudents: 642,
    femaleStudents: 605
  };

  const attendanceSummaries: AttendanceSummary[] = [
    {
      classId: "cls001",
      className: "Primary 1A",
      totalStudents: 35,
      presentToday: 33,
      absentToday: 2,
      attendanceRate: 94.3,
      trend: 'up'
    },
    {
      classId: "cls002",
      className: "Primary 2B",
      totalStudents: 38,
      presentToday: 35,
      absentToday: 3,
      attendanceRate: 92.1,
      trend: 'stable'
    },
    {
      classId: "cls003",
      className: "JHS 1A",
      totalStudents: 42,
      presentToday: 38,
      absentToday: 4,
      attendanceRate: 90.5,
      trend: 'down'
    },
    {
      classId: "cls004",
      className: "JHS 3B",
      totalStudents: 40,
      presentToday: 39,
      absentToday: 1,
      attendanceRate: 97.5,
      trend: 'up'
    }
  ];

  const recentBroadcasts: EmergencyBroadcast[] = [
    {
      id: "brd001",
      message: "School will close early today at 2:00 PM due to heavy rainfall. Please arrange for early pickup.",
      recipientCount: 1247,
      sentCount: 1247,
      deliveredCount: 1198,
      failedCount: 49,
      timestamp: oneHourAgo,
      status: 'completed'
    },
    {
      id: "brd002",
      message: "Parent-Teacher Conference scheduled for Saturday, 15th June 2024. Attendance is mandatory.",
      recipientCount: 1247,
      sentCount: 1247,
      deliveredCount: 1210,
      failedCount: 37,
      timestamp: oneDayAgo,
      status: 'completed'
    }
  ];

  const financialOverview: FinancialOverview = {
    totalRevenue: 2450000.00,
    monthlyRevenue: 385000.00,
    pendingPayments: 125000.00,
    expenses: 1850000.00,
    netBalance: 600000.00,
    revenueGrowth: 12.5
  };

  const pendingApprovals: PendingApproval[] = [
    {
      id: "apv001",
      type: 'enrollment',
      studentName: "Kwame Mensah",
      requestedBy: "Mrs. Abena Mensah",
      requestDate: twoDaysAgo,
      priority: 'high',
      description: "New student enrollment for Primary 3A - Transfer from St. Mary's School"
    },
    {
      id: "apv002",
      type: 'fee_waiver',
      studentName: "Akosua Boateng",
      requestedBy: "Mr. Kofi Boateng",
      requestDate: threeDaysAgo,
      priority: 'medium',
      description: "Fee waiver request for second term - Financial hardship documentation provided"
    },
    {
      id: "apv003",
      type: 'grade_change',
      studentName: "Yaw Asante",
      requestedBy: "Mr. Samuel Owusu (Mathematics Teacher)",
      requestDate: oneDayAgo,
      priority: 'low',
      description: "Grade correction for Mathematics midterm exam - Marking error identified"
    }
  ];

  const quickActions: QuickAction[] = [
    {
      id: "qa001",
      label: "Student Enrollment",
      icon: "UserPlus",
      route: "/student-enrollment",
      description: "Register new students",
      color: "bg-success"
    },
    {
      id: "qa002",
      label: "Attendance",
      icon: "ClipboardCheck",
      route: "/attendance-management",
      description: "View attendance records",
      color: "bg-secondary"
    },
    {
      id: "qa003",
      label: "Fee Management",
      icon: "DollarSign",
      route: "/fee-management",
      description: "Track payments",
      color: "bg-warning"
    },
    {
      id: "qa004",
      label: "Reports",
      icon: "FileText",
      route: "/reports",
      description: "Generate reports",
      color: "bg-primary"
    },
    {
      id: "qa005",
      label: "Staff Management",
      icon: "Users",
      route: "/staff-management",
      description: "Manage teachers",
      color: "bg-accent"
    },
    {
      id: "qa006",
      label: "Library",
      icon: "BookOpen",
      route: "/digital-library",
      description: "Digital library access",
      color: "bg-secondary"
    },
    {
      id: "qa007",
      label: "Calendar",
      icon: "Calendar",
      route: "/academic-calendar",
      description: "School events",
      color: "bg-primary"
    },
    {
      id: "qa008",
      label: "Settings",
      icon: "Settings",
      route: "/settings",
      description: "System configuration",
      color: "bg-muted-foreground"
    }
  ];

  const academicPerformance: AcademicPerformance[] = [
    {
      subject: "Mathematics",
      averageScore: 78.5,
      passRate: 85.2,
      excellenceRate: 42.3,
      trend: 'up'
    },
    {
      subject: "English",
      averageScore: 82.3,
      passRate: 89.7,
      excellenceRate: 51.8,
      trend: 'up'
    },
    {
      subject: "Science",
      averageScore: 75.8,
      passRate: 82.4,
      excellenceRate: 38.6,
      trend: 'stable'
    },
    {
      subject: "Social Studies",
      averageScore: 80.1,
      passRate: 87.3,
      excellenceRate: 45.2,
      trend: 'up'
    },
    {
      subject: "ICT",
      averageScore: 73.2,
      passRate: 79.8,
      excellenceRate: 35.4,
      trend: 'down'
    }
  ];

  const recentActivities: RecentActivity[] = [
    {
      id: "act001",
      type: 'enrollment',
      description: "New student Ama Owusu enrolled in Primary 2A",
      user: "Mrs. Grace Mensah",
      timestamp: thirtyMinutesAgo,
      icon: "UserPlus"
    },
    {
      id: "act002",
      type: 'attendance',
      description: "Attendance marked for JHS 3B - 39/40 students present",
      user: "Mr. Kwabena Asare",
      timestamp: oneHourAgo,
      icon: "ClipboardCheck"
    },
    {
      id: "act003",
      type: 'grade',
      description: "Mathematics test results posted for Primary 5A",
      user: "Mrs. Abena Osei",
      timestamp: twoHoursAgo,
      icon: "FileText"
    },
    {
      id: "act004",
      type: 'fee',
      description: "Fee payment received from Kofi Mensah - GHS 1,500.00",
      user: "Bursar Office",
      timestamp: threeHoursAgo,
      icon: "DollarSign"
    },
    {
      id: "act005",
      type: 'communication',
      description: "Emergency SMS sent to all parents regarding early closure",
      user: "Principal",
      timestamp: fourHoursAgo,
      icon: "MessageSquare"
    }
  ];

  const handleSendBroadcast = (message: string, recipientType: string) => {
    console.log('Sending broadcast:', message, 'to', recipientType);
  };

  const handleApprove = (id: string) => {
    console.log('Approving:', id);
  };

  const handleReject = (id: string) => {
    console.log('Rejecting:', id);
  };

  // Handler functions
  const handleMenuToggle = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        userRole="administrator"
        userName="Dr. Samuel Osei"
        onMenuToggle={handleMenuToggle}
      />

      {showEmergencyBanner && (
        <EmergencyNotificationBanner
          message="School will close early today at 2:00 PM due to heavy rainfall. All parents have been notified via SMS."
          timestamp={oneHourAgo}
          severity="critical"
          onDismiss={() => setShowEmergencyBanner(false)}
        />
      )}

      <div className="flex">
        <Sidebar
          isCollapsed={sidebarCollapsed}
          userRole="administrator"
          onCollapse={setSidebarCollapsed}
        />

        <main
          className={`flex-1 transition-all duration-300 ease-out ${
            sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'
          } mt-60 p-6`}
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-heading font-bold text-foreground mb-2">
                  Administrator Dashboard
                </h1>
                <p className="text-sm text-muted-foreground">
                  Welcome back, Dr. Osei. Here's your school overview for today.
                </p>
              </div>
              <OfflineCapabilityManager showDetailedStatus={false} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              <div className="lg:col-span-2">
                <EnrollmentStatsCard stats={enrollmentStats} />
              </div>
              <div>
                <FinancialOverviewCard overview={financialOverview} />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <AttendanceOverview summaries={attendanceSummaries} />
              <EmergencyBroadcastPanel
                recentBroadcasts={recentBroadcasts}
                onSendBroadcast={handleSendBroadcast}
              />
            </div>

            <div className="mb-6">
              <QuickActionsGrid actions={quickActions} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <AcademicPerformanceChart data={academicPerformance} />
              <PendingApprovalsCard
                approvals={pendingApprovals}
                onApprove={handleApprove}
                onReject={handleReject}
              />
            </div>

            <div className="mb-6">
              <RecentActivityFeed activities={recentActivities} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdministratorDashboard;