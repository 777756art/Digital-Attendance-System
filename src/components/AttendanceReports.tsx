import { useMemo } from 'react';
import type { Student, Attendance, AttendanceReport } from '../types';
import { Download } from 'lucide-react';

interface AttendanceReportsProps {
  students: Student[];
  attendances: Attendance[];
}

export function AttendanceReports({ students, attendances }: AttendanceReportsProps) {
  const reports: AttendanceReport[] = useMemo(() => {
    return students.map((student) => {
      const studentAttendances = attendances.filter(a => a.studentId === student.id);
      const present = studentAttendances.filter(a => a.status === 'present').length;
      const absent = studentAttendances.filter(a => a.status === 'absent').length;
      const late = studentAttendances.filter(a => a.status === 'late').length;
      const excused = studentAttendances.filter(a => a.status === 'excused').length;
      const totalClasses = studentAttendances.length;
      const attendancePercentage = totalClasses > 0 ? ((present + late) / totalClasses) * 100 : 0;

      return {
        studentId: student.id,
        studentName: student.name,
        totalClasses,
        present,
        absent,
        late,
        excused,
        attendancePercentage: Math.round(attendancePercentage),
      };
    });
  }, [students, attendances]);

  const getPercentageColor = (percentage: number) => {
    if (percentage >= 80) return 'text-green-600 bg-green-50';
    if (percentage >= 70) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const handleExportCSV = () => {
    const headers = ['Student Name', 'Total Classes', 'Present', 'Absent', 'Late', 'Excused', 'Attendance %'];
    const rows = reports.map(r => [
      r.studentName,
      r.totalClasses,
      r.present,
      r.absent,
      r.late,
      r.excused,
      `${r.attendancePercentage}%`,
    ]);

    const csv = [
      headers.join(','),
      ...rows.map(row => row.join(',')),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const totalStudents = reports.length;
  const avgAttendance = totalStudents > 0
    ? Math.round(reports.reduce((sum, r) => sum + r.attendancePercentage, 0) / totalStudents)
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Attendance Reports</h2>
          <p className="text-sm text-slate-600 mt-1">View detailed attendance statistics and analytics</p>
        </div>
        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition"
        >
          <Download size={20} />
          Export CSV
        </button>
      </div>

      {/* Summary Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <div className="text-2xl font-bold text-blue-700">{totalStudents}</div>
          <div className="text-sm text-blue-600">Total Students</div>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
          <div className="text-2xl font-bold text-purple-700">{avgAttendance}%</div>
          <div className="text-sm text-purple-600">Avg Attendance</div>
        </div>
        <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
          <div className="text-2xl font-bold text-indigo-700">{attendances.length}</div>
          <div className="text-sm text-indigo-600">Total Records</div>
        </div>
      </div>

      {/* Reports Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-100 border-b border-slate-300">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Student Name</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-slate-900">Total Classes</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-slate-900">Present</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-slate-900">Absent</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-slate-900">Late</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-slate-900">Excused</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-slate-900">Attendance %</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {reports.map((report) => (
              <tr key={report.studentId} className="hover:bg-slate-50 transition">
                <td className="px-6 py-4 text-sm font-medium text-slate-900">{report.studentName}</td>
                <td className="px-6 py-4 text-center text-sm text-slate-700">{report.totalClasses}</td>
                <td className="px-6 py-4 text-center text-sm text-green-600 font-semibold">{report.present}</td>
                <td className="px-6 py-4 text-center text-sm text-red-600 font-semibold">{report.absent}</td>
                <td className="px-6 py-4 text-center text-sm text-yellow-600 font-semibold">{report.late}</td>
                <td className="px-6 py-4 text-center text-sm text-blue-600 font-semibold">{report.excused}</td>
                <td className="px-6 py-4 text-center">
                  <div className={`inline-block px-3 py-1 rounded-full font-semibold ${getPercentageColor(report.attendancePercentage)}`}>
                    {report.attendancePercentage}%
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {reports.length === 0 && (
        <div className="text-center py-8 text-slate-500">
          No attendance data available. Start marking attendance to generate reports.
        </div>
      )}
    </div>
  );
}
