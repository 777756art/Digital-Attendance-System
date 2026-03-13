import { useState } from 'react';
import { Student, Attendance } from '../types';
import { Calendar } from 'lucide-react';

interface AttendanceMarkingProps {
  students: Student[];
  attendances: Attendance[];
  onMarkAttendance: (attendance: Attendance) => void;
}

export function AttendanceMarking({ students, attendances, onMarkAttendance }: AttendanceMarkingProps) {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [searchTerm, setSearchTerm] = useState('');

  const getTodayAttendance = (studentId: string) => {
    return attendances.find(a => a.studentId === studentId && a.date === selectedDate);
  };

  const handleStatusChange = (studentId: string, status: 'present' | 'absent' | 'late' | 'excused') => {
    const existing = getTodayAttendance(studentId);
    const attendance: Attendance = {
      id: existing?.id || Math.random().toString(36).substr(2, 9),
      studentId,
      date: selectedDate,
      status,
      timestamp: new Date().toISOString(),
    };
    onMarkAttendance(attendance);
  };

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.rollNumber.includes(searchTerm)
  );

  const stats = {
    present: attendances.filter(a => a.date === selectedDate && a.status === 'present').length,
    absent: attendances.filter(a => a.date === selectedDate && a.status === 'absent').length,
    late: attendances.filter(a => a.date === selectedDate && a.status === 'late').length,
    excused: attendances.filter(a => a.date === selectedDate && a.status === 'excused').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Mark Attendance</h2>
          <p className="text-sm text-slate-600 mt-1">Record attendance for the selected date</p>
        </div>
        <div className="flex items-center gap-2">
          <Calendar size={20} className="text-slate-500" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <div className="text-2xl font-bold text-green-700">{stats.present}</div>
          <div className="text-sm text-green-600">Present</div>
        </div>
        <div className="bg-red-50 p-4 rounded-lg border border-red-200">
          <div className="text-2xl font-bold text-red-700">{stats.absent}</div>
          <div className="text-sm text-red-600">Absent</div>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
          <div className="text-2xl font-bold text-yellow-700">{stats.late}</div>
          <div className="text-sm text-yellow-600">Late</div>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <div className="text-2xl font-bold text-blue-700">{stats.excused}</div>
          <div className="text-sm text-blue-600">Excused</div>
        </div>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by name or roll number..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Attendance Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredStudents.map((student) => {
          const attendance = getTodayAttendance(student.id);
          return (
            <div key={student.id} className="bg-white p-4 rounded-lg border border-slate-200 hover:shadow-md transition">
              <div className="mb-4">
                <h3 className="font-semibold text-slate-900">{student.name}</h3>
                <p className="text-sm text-slate-500">Roll: {student.rollNumber}</p>
              </div>
              <div className="flex gap-2">
                {['present', 'absent', 'late', 'excused'].map((status) => (
                  <button
                    key={status}
                    onClick={() => handleStatusChange(student.id, status as any)}
                    className={`flex-1 py-2 px-3 rounded-lg font-medium transition text-sm ${
                      attendance?.status === status
                        ? {
                            present: 'bg-green-600 text-white',
                            absent: 'bg-red-600 text-white',
                            late: 'bg-yellow-600 text-white',
                            excused: 'bg-blue-600 text-white',
                          }[status]
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {filteredStudents.length === 0 && (
        <div className="text-center py-8 text-slate-500">
          No students found.
        </div>
      )}
    </div>
  );
}
