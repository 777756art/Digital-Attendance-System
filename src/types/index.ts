export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  email: string;
  className: string;
}

export interface Attendance {
  id: string;
  studentId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused';
  timestamp?: string;
  remarks?: string;
  emailSent?: boolean;
}

export interface Class {
  id: string;
  name: string;
  courseCode: string;
  instructor: string;
  students: string[]; // student IDs
}

export interface AttendanceReport {
  studentId: string;
  studentName: string;
  totalClasses: number;
  present: number;
  absent: number;
  late: number;
  excused: number;
  attendancePercentage: number;
}

export type AdminRole = 'admin' | 'student' | 'hod';

export interface Admin {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  department: string;
  studentId?: string; // For student role
  avatar?: string;
}

export interface EmailNotification {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  date: string;
  status: 'pending' | 'sent' | 'failed';
  message: string;
  timestamp: string;
}
