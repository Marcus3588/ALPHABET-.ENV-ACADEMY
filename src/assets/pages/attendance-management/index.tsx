import { useState } from 'react';
import type {
  Student,
  AttendanceRecord,
  ClassSection,
  AttendanceStats,
  ExcuseCode,
  AttendanceFilter,
  BulkAction
} from './types';
import Header from '../../../components/ui/Header';
import Sidebar from '../../../components/ui/Sidebar';
import EmergencyNotificationBanner from '../../../components/ui/EmergencyNotificationBanner';
import OfflineCapabilityManager from '../../../components/ui/OfflineCapabilityManager';
import AttendanceStatsCard from './components/AttendanceStatsCard';
import ClassSectionSelector from './components/ClassSectionSelector';
import DateNavigator from './components/DateNavogator';
import AttendanceRosterRow from './components/AttendanceRosterRow';
import BulkActionsPanel from './components/BulkActionsPanel';
import AttendanceFilters from './components/AttendanceFilters';

const AttendanceManagement = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedClass, setSelectedClass] = useState('class-5a');
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const students: Student[] = [
  {
    id: 'std-001',
    name: 'Kwame Mensah',
    rollNumber: '5A-001',
    class: 'Class 5',
    section: 'A',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1c8b67ed0-1763296767566.png",
    avatarAlt: 'Young Ghanaian boy in blue school uniform smiling at camera',
    parentPhone: '+233 24 123 4567',
    parentName: 'Mr. Joseph Mensah',
    attendancePercentage: 95.5
  },
  {
    id: 'std-002',
    name: 'Akosua Boateng',
    rollNumber: '5A-002',
    class: 'Class 5',
    section: 'A',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1f1d8bfed-1764739657630.png",
    avatarAlt: 'Young Ghanaian girl in white school uniform with braided hair',
    parentPhone: '+233 24 234 5678',
    parentName: 'Mrs. Grace Boateng',
    attendancePercentage: 98.2
  },
  {
    id: 'std-003',
    name: 'Kofi Asante',
    rollNumber: '5A-003',
    class: 'Class 5',
    section: 'A',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1c8b67ed0-1763296767566.png",
    avatarAlt: 'Young Ghanaian boy in green school uniform with short hair',
    parentPhone: '+233 24 345 6789',
    parentName: 'Mr. Emmanuel Asante',
    attendancePercentage: 92.8
  },
  {
    id: 'std-004',
    name: 'Ama Owusu',
    rollNumber: '5A-004',
    class: 'Class 5',
    section: 'A',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1703231c0-1765278179841.png",
    avatarAlt: 'Young Ghanaian girl in yellow school uniform with natural hair',
    parentPhone: '+233 24 456 7890',
    parentName: 'Mrs. Abena Owusu',
    attendancePercentage: 96.7
  },
  {
    id: 'std-005',
    name: 'Yaw Osei',
    rollNumber: '5A-005',
    class: 'Class 5',
    section: 'A',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1e65bbea2-1765166465794.png",
    avatarAlt: 'Young Ghanaian boy in red school uniform with glasses',
    parentPhone: '+233 24 567 8901',
    parentName: 'Mr. Kwabena Osei',
    attendancePercentage: 88.4
  }];

  const initialRecords: AttendanceRecord[] = students.map((student) => ({
    studentId: student.id,
    date: selectedDate,
    status: 'present',
    smsStatus: 'delivered',
    smsTimestamp: new Date().toISOString(),
    markedBy: 'teacher-001'
  }));

  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(initialRecords);
  const [filter, setFilter] = useState<AttendanceFilter>({
    classId: '',
    section: '',
    dateRange: {
      start: new Date().toISOString().split('T')[0],
      end: new Date().toISOString().split('T')[0]
    },
    status: 'all'
  });

  const classes: ClassSection[] = [
  {
    id: 'class-5a',
    name: 'Class 5',
    section: 'A',
    totalStudents: 30,
    presentToday: 27,
    absentToday: 2,
    lateToday: 1
  },
  {
    id: 'class-5b',
    name: 'Class 5',
    section: 'B',
    totalStudents: 28,
    presentToday: 25,
    absentToday: 3,
    lateToday: 0
  },
  {
    id: 'class-6a',
    name: 'Class 6',
    section: 'A',
    totalStudents: 32,
    presentToday: 30,
    absentToday: 1,
    lateToday: 1
  },
  {
    id: 'class-6b',
    name: 'Class 6',
    section: 'B',
    totalStudents: 29,
    presentToday: 28,
    absentToday: 1,
    lateToday: 0
  }];


  const excuseCodes: ExcuseCode[] = [
  { code: 'medical', label: 'Medical Appointment', requiresDocument: true },
  { code: 'illness', label: 'Illness', requiresDocument: true },
  { code: 'family', label: 'Family Emergency', requiresDocument: false },
  { code: 'religious', label: 'Religious Observance', requiresDocument: false },
  { code: 'other', label: 'Other (Approved)', requiresDocument: true }];

  const calculateStats = (): AttendanceStats => {
    const records = attendanceRecords.filter((r) => r.date === selectedDate);
    const presentCount = records.filter((r) => r.status === 'present').length;
    const absentCount = records.filter((r) => r.status === 'absent').length;
    const lateCount = records.filter((r) => r.status === 'late').length;
    const excusedCount = records.filter((r) => r.status === 'excused').length;
    const totalStudents = students.length;
    const attendanceRate = totalStudents > 0 ? presentCount / totalStudents * 100 : 0;

    return {
      totalStudents,
      presentCount,
      absentCount,
      lateCount,
      excusedCount,
      attendanceRate
    };
  };

  const handleStatusChange = (studentId: string, status: AttendanceRecord['status']) => {
    setAttendanceRecords((prev) => {
      const existing = prev.find((r) => r.studentId === studentId && r.date === selectedDate);
      if (existing) {
        return prev.map((r) =>
        r.studentId === studentId && r.date === selectedDate ?
        {
          ...r,
          status,
          smsStatus: status === 'absent' ? 'pending' : r.smsStatus,
          arrivalTime: status === 'late' ? new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : undefined
        } :
        r
        );
      }
      return [
      ...prev,
      {
        studentId,
        date: selectedDate,
        status,
        smsStatus: status === 'absent' ? 'pending' : 'sent',
        smsTimestamp: new Date().toISOString(),
        markedBy: 'teacher-001'
      }];

    });
  };

  const handleExcuseCodeChange = (studentId: string, code: string) => {
    setAttendanceRecords((prev) =>
    prev.map((r) =>
    r.studentId === studentId && r.date === selectedDate ?
    { ...r, excuseCode: code } :
    r
    )
    );
  };

  const handleBulkAction = (action: BulkAction['type']) => {
    switch (action) {
      case 'mark-all-present':
        setAttendanceRecords((prev) =>
        prev.map((r) =>
        r.date === selectedDate ?
        { ...r, status: 'present', smsStatus: 'sent' } :
        r
        )
        );
        break;
      case 'mark-all-absent':
        setAttendanceRecords((prev) =>
        prev.map((r) =>
        r.date === selectedDate ?
        { ...r, status: 'absent', smsStatus: 'pending' } :
        r
        )
        );
        break;
      case 'import-previous': {
        const previousDate = new Date(selectedDate);
        previousDate.setDate(previousDate.getDate() - 1);
        const previousDateStr = previousDate.toISOString().split('T')[0];
        const previousRecords = attendanceRecords.filter((r) => r.date === previousDateStr);
        setAttendanceRecords((prev) => [
        ...prev.filter((r) => r.date !== selectedDate),
        ...previousRecords.map((r) => ({ ...r, date: selectedDate }))]
        );
        break;
      }
      case 'send-sms':
        setAttendanceRecords((prev) =>
        prev.map((r) =>
        r.date === selectedDate && r.status === 'absent' ?
        { ...r, smsStatus: 'sent', smsTimestamp: new Date().toISOString() } :
        r
        )
        );
        break;
    }
    setSelectedStudents([]);
  };

  const handleSelectAll = () => {
    setSelectedStudents(students.map((s) => s.id));
  };

  const handleDeselectAll = () => {
    setSelectedStudents([]);
  };

  const handleViewHistory = (studentId: string) => {
    console.log('View history for student:', studentId);
  };

  const handleExport = () => {
    console.log('Exporting attendance report...');
  };

  const stats = calculateStats();

  return (
    <div className="min-h-screen bg-background">
      <Header
        userRole="teacher"
        userName="Mrs. Abena Mensah"
        onMenuToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />


      <EmergencyNotificationBanner
        message="School will close early today at 2:00 PM due to scheduled maintenance. All parents have been notified via SMS."
        severity="high" />


      <div className="flex">
        <Sidebar
          isCollapsed={sidebarCollapsed}
          userRole="teacher"
          onCollapse={setSidebarCollapsed} />


        <main
          className={`flex-1 transition-all duration-300 ${
          sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'} mt-60 p-4 lg:p-6 space-y-6`
          }>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl lg:text-3xl font-heading font-bold text-foreground">
                Attendance Management
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Track daily attendance and send automated SMS notifications to parents
              </p>
            </div>
            <OfflineCapabilityManager showDetailedStatus />
          </div>

          <DateNavigator
            selectedDate={selectedDate}
            onDateChange={setSelectedDate} />


          <AttendanceStatsCard
            stats={stats}
            selectedDate={selectedDate} />


          <ClassSectionSelector
            classes={classes}
            selectedClass={selectedClass}
            onClassChange={setSelectedClass} />


          <BulkActionsPanel
            selectedCount={selectedStudents.length}
            totalCount={students.length}
            onBulkAction={handleBulkAction}
            onSelectAll={handleSelectAll}
            onDeselectAll={handleDeselectAll} />


          <AttendanceFilters
            filter={filter}
            onFilterChange={setFilter}
            onExport={handleExport} />


          <div className="space-y-3">
            {students.map((student) =>
            <AttendanceRosterRow
              key={student.id}
              student={student}
              attendance={attendanceRecords.find(
                (r) => r.studentId === student.id && r.date === selectedDate
              )}
              excuseCodes={excuseCodes}
              onStatusChange={handleStatusChange}
              onExcuseCodeChange={handleExcuseCodeChange}
              onViewHistory={handleViewHistory}
            />

            )}
          </div>
        </main>
      </div>
    </div>);

};

export default AttendanceManagement;