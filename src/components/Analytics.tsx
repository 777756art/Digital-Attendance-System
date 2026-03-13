import { useMemo } from 'react';
import type { Student, Attendance } from '../types';
import { BarChart3, PieChart, TrendingUp } from 'lucide-react';

interface AnalyticsProps {
  students: Student[];
  attendances: Attendance[];
}

export function Analytics({ students, attendances }: AnalyticsProps) {
  const stats = useMemo(() => {
    const totalRecords = attendances.length;
    const presentCount = attendances.filter(a => a.status === 'present').length;
    const absentCount = attendances.filter(a => a.status === 'absent').length;
    const lateCount = attendances.filter(a => a.status === 'late').length;
    const excusedCount = attendances.filter(a => a.status === 'excused').length;

    const overallAttendanceRate = totalRecords > 0 ? ((presentCount + lateCount) / totalRecords) * 100 : 0;

    // Attendance by class
    const attendanceByClass: Record<string, any> = {};
    students.forEach(student => {
      if (!attendanceByClass[student.className]) {
        attendanceByClass[student.className] = {
          total: 0,
          present: 0,
          absent: 0,
          late: 0,
        };
      }
      const classAttendances = attendances.filter(a => a.studentId === student.id);
      attendanceByClass[student.className].total += classAttendances.length;
      attendanceByClass[student.className].present += classAttendances.filter(a => a.status === 'present').length;
      attendanceByClass[student.className].absent += classAttendances.filter(a => a.status === 'absent').length;
      attendanceByClass[student.className].late += classAttendances.filter(a => a.status === 'late').length;
    });

    // Trend data - attendance by date
    const attendanceByDate: Record<string, number> = {};
    attendances.forEach(a => {
      attendanceByDate[a.date] = (attendanceByDate[a.date] || 0) + (a.status === 'present' ? 1 : 0);
    });

    const topAbsenters = students.map(student => {
      const studentAttendances = attendances.filter(a => a.studentId === student.id);
      const absences = studentAttendances.filter(a => a.status === 'absent').length;
      return { name: student.name, absences, total: studentAttendances.length };
    })
      .filter(s => s.total > 0)
      .sort((a, b) => b.absences - a.absences)
      .slice(0, 5);

    return {
      totalRecords,
      presentCount,
      absentCount,
      lateCount,
      excusedCount,
      overallAttendanceRate: Math.round(overallAttendanceRate),
      attendanceByClass,
      attendanceByDate: Object.entries(attendanceByDate)
        .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
        .slice(-7),
      topAbsenters,
    };
  }, [students, attendances]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Analytics & Insights</h2>
        <p className="text-sm text-slate-600 mt-1">Detailed analytics and attendance insights</p>
      </div>

      {/* Overall Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <BarChart3 size={24} className="text-blue-600" />
            </div>
            <div>
              <div className="text-sm text-slate-600">Total Records</div>
              <div className="text-2xl font-bold text-slate-900">{stats.totalRecords}</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp size={24} className="text-green-600" />
            </div>
            <div>
              <div className="text-sm text-slate-600">Present</div>
              <div className="text-2xl font-bold text-green-600">{stats.presentCount}</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <TrendingUp size={24} className="text-red-600" />
            </div>
            <div>
              <div className="text-sm text-slate-600">Absent</div>
              <div className="text-2xl font-bold text-red-600">{stats.absentCount}</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <TrendingUp size={24} className="text-yellow-600" />
            </div>
            <div>
              <div className="text-sm text-slate-600">Late</div>
              <div className="text-2xl font-bold text-yellow-600">{stats.lateCount}</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <PieChart size={24} className="text-purple-600" />
            </div>
            <div>
              <div className="text-sm text-slate-600">Avg. Rate</div>
              <div className="text-2xl font-bold text-purple-600">{stats.overallAttendanceRate}%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Attendance by Class */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Attendance by Class</h3>
        <div className="space-y-4">
          {Object.entries(stats.attendanceByClass).map(([className, data]: [string, any]) => {
            const rate = data.total > 0 ? ((data.present + data.late) / data.total) * 100 : 0;
            return (
              <div key={className} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="font-semibold text-slate-900">{className}</div>
                    <div className="text-sm text-slate-500">Total Sessions: {data.total}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-slate-900">{Math.round(rate)}%</div>
                    <div className="text-sm text-slate-500">Attendance Rate</div>
                  </div>
                </div>
                <div className="flex gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-slate-600">Present: <span className="font-semibold">{data.present}</span></span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-slate-600">Absent: <span className="font-semibold">{data.absent}</span></span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="text-slate-600">Late: <span className="font-semibold">{data.late}</span></span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top Absenters */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Top Absenters</h3>
        <div className="space-y-3">
          {stats.topAbsenters.length > 0 ? (
            stats.topAbsenters.map((student, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-red-200 rounded-full flex items-center justify-center font-semibold text-red-700">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium text-slate-900">{student.name}</div>
                    <div className="text-sm text-slate-500">Out of {student.total} sessions</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-red-600">{student.absences}</div>
                  <div className="text-sm text-slate-500">Absences</div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-slate-500">
              No absence data available yet.
            </div>
          )}
        </div>
      </div>

      {/* Recent Trends */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Attendance Trend (Last 7 Days)</h3>
        <div className="space-y-2">
          {stats.attendanceByDate.length > 0 ? (
            stats.attendanceByDate.map(([date, count]) => (
              <div key={date} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <span className="font-medium text-slate-700">{date}</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500 rounded-full transition-all"
                      style={{ width: `${Math.min(100, (count / (students.length || 1)) * 100)}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-semibold text-slate-700 min-w-12">{count} present</span>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-slate-500">
              No trend data available yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
