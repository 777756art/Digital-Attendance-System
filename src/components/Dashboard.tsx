import type { Student, Attendance } from '../types';
import { Users, Calendar, TrendingUp, BarChart3 } from 'lucide-react';

interface DashboardProps {
  students: Student[];
  attendances: Attendance[];
  onTabChange: (tab: string) => void;
}

export function Dashboard({ students, attendances, onTabChange }: DashboardProps) {
  const today = new Date().toISOString().split('T')[0];
  const todayAttendances = attendances.filter(a => a.date === today);
  const todayPresent = todayAttendances.filter(a => a.status === 'present').length;
  const todayAbsent = todayAttendances.filter(a => a.status === 'absent').length;
  const todayLate = todayAttendances.filter(a => a.status === 'late').length;

  const uniqueDates = new Set(attendances.map(a => a.date)).size;

  const recentAttendances = attendances
    .sort((a, b) => new Date(b.date + ' ' + (b.timestamp || '')).getTime() - new Date(a.date + ' ' + (a.timestamp || '')).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600 mt-2">Welcome to Digital Student Attendance Management System</p>
      </div>

      {/* Main Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-xl text-white shadow-lg hover:shadow-xl transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100">Total Students</p>
              <div className="text-3xl font-bold mt-2">{students.length}</div>
            </div>
            <Users size={40} className="opacity-20" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-xl text-white shadow-lg hover:shadow-xl transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">Present Today</p>
              <div className="text-3xl font-bold mt-2">{todayPresent}</div>
            </div>
            <Calendar size={40} className="opacity-20" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-600 p-6 rounded-xl text-white shadow-lg hover:shadow-xl transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100">Absent Today</p>
              <div className="text-3xl font-bold mt-2">{todayAbsent}</div>
            </div>
            <TrendingUp size={40} className="opacity-20" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-xl text-white shadow-lg hover:shadow-xl transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100">Late Today</p>
              <div className="text-3xl font-bold mt-2">{todayLate}</div>
            </div>
            <BarChart3 size={40} className="opacity-20" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button
            onClick={() => onTabChange('students')}
            className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200 hover:border-blue-400 transition text-left"
          >
            <div className="font-semibold text-blue-900">Manage Students</div>
            <div className="text-sm text-blue-700">Add or remove students</div>
          </button>
          <button
            onClick={() => onTabChange('attendance')}
            className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200 hover:border-green-400 transition text-left"
          >
            <div className="font-semibold text-green-900">Mark Attendance</div>
            <div className="text-sm text-green-700">Record student attendance</div>
          </button>
          <button
            onClick={() => onTabChange('reports')}
            className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-200 hover:border-purple-400 transition text-left"
          >
            <div className="font-semibold text-purple-900">View Reports</div>
            <div className="text-sm text-purple-700">Analyze attendance data</div>
          </button>
          <button
            onClick={() => onTabChange('analytics')}
            className="p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-lg border border-orange-200 hover:border-orange-400 transition text-left"
          >
            <div className="font-semibold text-orange-900">Analytics</div>
            <div className="text-sm text-orange-700">View detailed insights</div>
          </button>
        </div>
      </div>

      {/* Today's Summary */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Today's Summary</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="text-2xl font-bold text-green-700">{todayPresent}</div>
            <div className="text-sm text-green-600">Present</div>
          </div>
          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <div className="text-2xl font-bold text-red-700">{todayAbsent}</div>
            <div className="text-sm text-red-600">Absent</div>
          </div>
          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="text-2xl font-bold text-yellow-700">{todayLate}</div>
            <div className="text-sm text-yellow-600">Late</div>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="text-2xl font-bold text-blue-700">{uniqueDates}</div>
            <div className="text-sm text-blue-600">Days Tracked</div>
          </div>
        </div>
      </div>

      {/* Recent Attendance Records */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Recent Attendance Records</h2>
        <div className="space-y-3">
          {recentAttendances.length > 0 ? (
            recentAttendances.map((attendance) => {
              const student = students.find(s => s.id === attendance.studentId);
              const statusColors = {
                present: 'bg-green-100 text-green-800',
                absent: 'bg-red-100 text-red-800',
                late: 'bg-yellow-100 text-yellow-800',
                excused: 'bg-blue-100 text-blue-800',
              };
              return (
                <div key={attendance.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <div>
                    <div className="font-medium text-slate-900">{student?.name}</div>
                    <div className="text-sm text-slate-500">{attendance.date}</div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-semibold ${statusColors[attendance.status]}`}>
                    {attendance.status.charAt(0).toUpperCase() + attendance.status.slice(1)}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-6 text-slate-500">
              No attendance records yet. Start marking attendance.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
