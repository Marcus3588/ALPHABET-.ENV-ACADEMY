import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type {
  Student,
  AttendanceSummary,
  AcademicPerformance,
  Activity,
  EmergencyBroadcast,
  TeacherMessage,
  LibraryBook 
} from './types';
import Header from '../../../components/ui/Header';
import Sidebar from '../../../components/ui/Sidebar';
import EmergencyNotificationBanner from '../../../components/ui/EmergencyNotificationBanner';
import OfflineCapabilityManager from '../../../components/ui/OfflineCapabilityManager';
import SMSStatusIndicator from '../../../components/ui/SMSStatusIndicator';
import StudentInfoCard from './components/StudentInfoCard';
import AttendanceSummaryCard from './components/AttendanceSammaryCard';
import AcademicPerformanceCard from './components/AcademicPerfomanceCard';
import RecentActivitiesTimeline from './components/RecentActivitiesTimeline';
import QuickActionsPanel from './components/QuickActionsPanel';
import TeacherMessagesCard from './components/TeacherMessagesCard';
import BorrowedBooksCard from './components/BorrowedBooksCard';

const StudentParentDashboard = () => {
  const navigate = useNavigate();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [emergencyBroadcast, setEmergencyBroadcast] = useState<EmergencyBroadcast | null>({
    id: "EMG001",
    message: "School will close early today at 1:00 PM due to heavy rainfall. Please arrange for early pickup of your ward.",
    timestamp: "2024-01-15T10:30:00Z",
    severity: "high",
    sender: "Principal - Dr. Yaw Mensah",
    acknowledged: false
  });

  const studentData: Student = {
    id: "STU001",
    name: "Kwame Mensah",
    grade: "8",
    section: "A",
    rollNumber: "2024-08-A-015",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1bf1d7b28-1763296068649.png",
    avatarAlt: "Young male student in school uniform smiling at camera"
  };

  const attendanceSummary: AttendanceSummary = {
    currentWeek: {
      present: 4,
      absent: 1,
      late: 0
    },
    monthlyPercentage: 92,
    totalDays: 20,
    presentDays: 18,
    recentAbsences: [
    {
      date: "2024-01-15",
      reason: "Medical appointment",
      notificationSent: true,
      timestamp: "2024-01-15T08:30:00Z"
    }]

  };

  const academicPerformance: AcademicPerformance = {
    overallGPA: 3.75,
    maxGPA: 4.0,
    subjects: [
    {
      subjectId: "MATH101",
      subjectName: "Mathematics",
      grade: "A",
      score: 92,
      maxScore: 100,
      percentage: 92,
      teacherName: "Mrs. Abena Osei",
      lastUpdated: "2024-01-10T14:30:00Z",
      trend: "up"
    },
    {
      subjectId: "ENG101",
      subjectName: "English Language",
      grade: "B+",
      score: 85,
      maxScore: 100,
      percentage: 85,
      teacherName: "Mr. Kofi Asante",
      lastUpdated: "2024-01-12T10:15:00Z",
      trend: "stable"
    },
    {
      subjectId: "SCI101",
      subjectName: "Integrated Science",
      grade: "A-",
      score: 88,
      maxScore: 100,
      percentage: 88,
      teacherName: "Dr. Ama Boateng",
      lastUpdated: "2024-01-14T16:45:00Z",
      trend: "up"
    }],

    termAverage: 88.3,
    classRank: 5,
    totalStudents: 45
  };

  const recentActivities: Activity[] = [
  {
    id: "ACT001",
    type: "grade",
    title: "New Grade Posted",
    description: "Mathematics test score: 92/100 (A)",
    timestamp: "2024-01-10T14:30:00Z",
    icon: "Award",
    priority: "high",
    actionRequired: false
  },
  {
    id: "ACT002",
    type: "attendance",
    title: "Attendance Marked",
    description: "Present for all classes today",
    timestamp: "2024-01-15T08:00:00Z",
    icon: "CheckCircle",
    priority: "low",
    actionRequired: false
  },
  {
    id: "ACT003",
    type: "communication",
    title: "Teacher Message",
    description: "Parent-teacher meeting scheduled for next week",
    timestamp: "2024-01-14T11:20:00Z",
    icon: "MessageSquare",
    priority: "medium",
    actionRequired: true
  },
  {
    id: "ACT004",
    type: "announcement",
    title: "School Event",
    description: "Annual sports day on 25th January 2024",
    timestamp: "2024-01-13T09:00:00Z",
    icon: "Megaphone",
    priority: "medium",
    actionRequired: false
  }];


  const teacherMessages: TeacherMessage[] = [
  {
    id: "MSG001",
    teacherName: "Mrs. Abena Osei",
    teacherAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_11730fa7e-1763294321194.png",
    teacherAvatarAlt: "Female teacher in professional attire with glasses smiling warmly",
    subject: "Mathematics",
    message: "Kwame has shown excellent improvement in algebra. Please encourage him to continue practicing problem-solving exercises at home.",
    timestamp: "2024-01-14T15:30:00Z",
    read: false
  },
  {
    id: "MSG002",
    teacherName: "Mr. Kofi Asante",
    teacherAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1cebac8e6-1764707224881.png",
    teacherAvatarAlt: "Male teacher in blue shirt standing in classroom with books",
    subject: "English Language",
    message: "Parent-teacher conference scheduled for 20th January at 2:00 PM. Please confirm your attendance.",
    timestamp: "2024-01-13T10:15:00Z",
    read: false
  },
  {
    id: "MSG003",
    teacherName: "Dr. Ama Boateng",
    teacherAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1d5d37b99-1763297511363.png",
    teacherAvatarAlt: "Female science teacher in lab coat holding scientific equipment",
    subject: "Integrated Science",
    message: "Science project submission deadline extended to 25th January. Kwame's project proposal looks promising.",
    timestamp: "2024-01-12T14:45:00Z",
    read: true
  }];


  const borrowedBooks: LibraryBook[] = [
  {
    id: "BOOK001",
    title: "Things Fall Apart",
    author: "Chinua Achebe",
    coverImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1df30b4c4-1764685209788.png",
    coverImageAlt: "Book cover showing traditional African village scene with palm trees",
    dueDate: "2024-01-25",
    status: "borrowed"
  },
  {
    id: "BOOK002",
    title: "The African Child",
    author: "Camara Laye",
    coverImage: "https://images.unsplash.com/photo-1593307960127-fe5c19e851e3",
    coverImageAlt: "Book cover with African child portrait in warm earth tones",
    dueDate: "2024-01-20",
    status: "borrowed"
  }];


  useEffect(() => {
    // Effect hook for side effects - currently not needed
  }, []);

  const handleDismissEmergency = () => {
    setEmergencyBroadcast(null);
  };

  const handleViewReports = () => {
    console.log('Navigating to detailed reports');
  };

  const handleAccessLibrary = () => {
    navigate('/digital-library');
  };

  const handleManageNotifications = () => {
    console.log('Opening notification settings');
  };

  const handleViewAllMessages = () => {
    console.log('Viewing all teacher messages');
  };

  const handleViewLibrary = () => {
    navigate('/digital-library');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header userRole="parent" userName="Mr. Mensah" onMenuToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)} />
      
      <div className="flex pt-60">
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          userRole="parent"
          onCollapse={setIsSidebarCollapsed} />

        
        <main className={`flex-1 transition-all duration-300 ${isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'}`}>
          {emergencyBroadcast &&
          <EmergencyNotificationBanner
            message={emergencyBroadcast.message}
            timestamp={emergencyBroadcast.timestamp}
            severity={emergencyBroadcast.severity}
            onDismiss={handleDismissEmergency} />

          }

          <div className="p-4 lg:p-6 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl lg:text-3xl font-heading font-bold text-foreground mb-2">
                  Student Dashboard
                </h1>
                <p className="text-sm text-muted-foreground">
                  Monitor your ward's academic progress and school activities
                </p>
              </div>
              <OfflineCapabilityManager showDetailedStatus={false} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              <div className="lg:col-span-3">
                <StudentInfoCard student={studentData} />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              <div className="lg:col-span-1">
                <AttendanceSummaryCard summary={attendanceSummary} />
              </div>
              <div className="lg:col-span-1">
                <AcademicPerformanceCard performance={academicPerformance} />
              </div>
              <div className="lg:col-span-1">
                <QuickActionsPanel
                  onViewReports={handleViewReports}
                  onAccessLibrary={handleAccessLibrary}
                  onManageNotifications={handleManageNotifications} />

              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              <div className="lg:col-span-2">
                <RecentActivitiesTimeline activities={recentActivities} />
              </div>
              <div className="lg:col-span-1 space-y-6">
                <TeacherMessagesCard
                  messages={teacherMessages}
                  onViewAll={handleViewAllMessages} />

                <BorrowedBooksCard
                  books={borrowedBooks}
                  onViewLibrary={handleViewLibrary} />

              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                SMS Notification Status
              </h3>
              <div className="space-y-3">
                <SMSStatusIndicator
                  status="delivered"
                  recipient="+233 24 123 4567"
                  timestamp="2024-01-15T08:30:00Z" />

                <SMSStatusIndicator
                  status="sent"
                  recipient="+233 24 123 4567"
                  timestamp="2024-01-14T15:45:00Z" />

              </div>
            </div>
          </div>
        </main>
      </div>
    </div>);

};

export default StudentParentDashboard;