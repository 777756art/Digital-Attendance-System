import { useState } from 'react';
import { Student, Attendance, Admin, EmailNotification } from './types';
import { Dashboard } from './components/Dashboard';
import { StudentList } from './components/StudentList';
import { AttendanceMarking } from './components/AttendanceMarking';
import { AttendanceReports } from './components/AttendanceReports';
import { Analytics } from './components/Analytics';
import { AdminLogin } from './components/AdminLogin';
import { EmailNotifications } from './components/EmailNotifications';
import { Menu, X, LogOut, Shield, ArrowLeft } from 'lucide-react'; // ArrowLeft is used in back button

export function App() {
  const [currentAdmin, setCurrentAdmin] = useState<Admin | null>(null);
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [students, setStudents] = useState<Student[]>([
    {
      id: '1',
      name: 'John Doe',
      rollNumber: '001',
      email: 'john.doe@students.edu',
      className: 'Class A',
    },
    {
      id: '2',
      name: 'Jane Smith',
      rollNumber: '002',
      email: 'jane.smith@students.edu',
      className: 'Class A',
    },
    {
      id: '3',
      name: 'Mike Johnson',
      rollNumber: '003',
      email: 'mike.johnson@students.edu',
      className: 'Class B',
    },
  ]);
  const [attendances, setAttendances] = useState<Attendance[]>([]);
  const [emailNotifications, setEmailNotifications] = useState<EmailNotification[]>([]);

  const admins: Admin[] = [
    {
      id: 'admin1',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@school.edu',
      role: 'admin',
      department: 'Academics',
    },
  ];

  const handleAddStudent = (student: Student) => {
    setStudents([...students, student]);
  };

  const handleDeleteStudent = (id: string) => {
    setStudents(students.filter(s => s.id !== id));
    setAttendances(attendances.filter(a => a.studentId !== id));
  };

  const handleMarkAttendance = (attendance: Attendance) => {
    const existing = attendances.find(a => a.id === attendance.id);
    if (existing) {
      setAttendances(attendances.map(a => a.id === attendance.id ? attendance : a));
    } else {
      setAttendances([...attendances, attendance]);
    }
  };

  const handleSendEmails = (notifications: EmailNotification[]) => {
    setEmailNotifications([...emailNotifications, ...notifications]);
  };

  const handleLogout = () => {
    setCurrentAdmin(null);
    setCurrentTab('dashboard');
  };

  const adminNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'students', label: 'Students', icon: '👥' },
    { id: 'attendance', label: 'Mark Attendance', icon: '✓' },
    { id: 'reports', label: 'Reports', icon: '📋' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'emails', label: 'Email Notifications', icon: '📧' },
  ];

  const getNavItems = () => {
    if (currentAdmin?.role === 'admin') return adminNavItems;
    if (currentAdmin?.role === 'student') return [
      { id: 'my-attendance', label: 'My Attendance', icon: '📚' },
    ];
    if (currentAdmin?.role === 'hod') return [
      { id: 'hod-dashboard', label: 'Department Dashboard', icon: '👨‍🎓' },
    ];
    return [];
  };

  if (!currentAdmin) {
    return <AdminLogin admins={admins} onLogin={setCurrentAdmin} />;
  }

  const navItems = getNavItems();

  return (
    <div className="flex min-h-screen bg-slate-50">
      <div className={`${sidebarOpen ? 'w-64' : 'w-0'} bg-gradient-to-b from-slate-900 to-slate-800 text-white transition-all duration-300 overflow-hidden flex flex-col`}>
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center gap-2 mb-2">
            <Shield size={24} />
            <h1 className="text-2xl font-bold">DSAMS</h1>
          </div>
          <p className="text-sm text-slate-400">Digital Student Attendance</p>
          <div className="mt-3 p-2 bg-slate-800 rounded-lg text-xs">
            <div className="font-semibold text-blue-300">
              {currentAdmin.role === 'admin' ? 'Admin' : currentAdmin.role === 'student' ? 'Student' : 'HOD'}
            </div>
            <div className="text-slate-400">{currentAdmin.name}</div>
            <div className="text-slate-500 text-xs mt-1">{currentAdmin.department}</div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all ${currentTab === item.id ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-700'}`}
            >
              <span className="text-lg mr-3">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-700">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="bg-white border-b border-slate-200 p-4 flex items-center justify-between shadow-sm">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-slate-100 rounded-lg transition"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className="text-right">
            <p className="text-sm text-slate-500">Logged in as</p>
            <p className="font-semibold text-slate-900">{currentAdmin.name}</p>
            <p className="text-xs text-slate-500 mt-0.5">
              {currentAdmin.role === 'admin' ? 'Administrator' : currentAdmin.role === 'student' ? 'Student' : 'Department Head'}
            </p>
          </div>
        </div>

        {currentTab !== 'dashboard' && currentTab !== 'my-attendance' && currentTab !== 'hod-dashboard' && (
          <div className="bg-slate-100 border-b border-slate-200 px-8 py-3 flex items-center">
            <button
              onClick={() => setCurrentTab(currentAdmin.role === 'admin' ? 'dashboard' : currentAdmin.role === 'student' ? 'my-attendance' : 'hod-dashboard')}
              className="flex items-center gap-2 text-slate-700 hover:text-slate-900 font-medium transition"
            >
              <ArrowLeft size={20} />
              Go Back
            </button>
          </div>
        )}

        <div className="flex-1 overflow-auto p-8">
          {currentTab === 'dashboard' && currentAdmin.role !== 'student' && currentAdmin.role !== 'hod' && (
            <Dashboard students={students} attendances={attendances} onTabChange={setCurrentTab} />
          )}
          {currentTab === 'students' && currentAdmin.role === 'admin' && (
            <StudentList students={students} onAddStudent={handleAddStudent} onDeleteStudent={handleDeleteStudent} />
          )}
          {currentTab === 'attendance' && currentAdmin.role === 'admin' && (
            <AttendanceMarking students={students} attendances={attendances} onMarkAttendance={handleMarkAttendance} />
          )}
          {currentTab === 'reports' && currentAdmin.role === 'admin' && (
            <AttendanceReports students={students} attendances={attendances} />
          )}
          {currentTab === 'analytics' && currentAdmin.role === 'admin' && (
            <Analytics students={students} attendances={attendances} />
          )}
          {currentTab === 'emails' && currentAdmin.role === 'admin' && (
            <EmailNotifications students={students} attendances={attendances} onSendEmails={handleSendEmails} />
          )}

          {currentTab === 'my-attendance' && currentAdmin.role === 'student' && (
            <StudentAttendanceView students={students} attendances={attendances} currentAdmin={currentAdmin} />
          )}

          {currentTab === 'hod-dashboard' && currentAdmin.role === 'hod' && (
            <HODAttendanceView students={students} attendances={attendances} />
          )}

          {currentTab === 'dashboard' && (currentAdmin.role === 'student' || currentAdmin.role === 'hod') && (
            <Dashboard students={students} attendances={attendances} onTabChange={setCurrentTab} />
          )}
        </div>
      </div>
    </div>
  );
}

function StudentAttendanceView({ students, attendances, currentAdmin }: { students: Student[]; attendances: Attendance[]; currentAdmin: Admin }) {
  const student = students.find(s => s.id === currentAdmin.studentId);
  if (!student) return <div className="text-center text-red-600">Student record not found</div>;

  const studentAttendances = attendances.filter(a => a.studentId === student.id);
  const present = studentAttendances.filter(a => a.status === 'present').length;
  const absent = studentAttendances.filter(a => a.status === 'absent').length;
  const late = studentAttendances.filter(a => a.status === 'late').length;
  const totalClasses = studentAttendances.length;
  const rate = totalClasses > 0 ? Math.round(((present + late) / totalClasses) * 100) : 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-slate-900">My Attendance</h1>
        <p className="text-slate-600 mt-2">Your personal attendance records</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg border border-slate-200"><div className="text-3xl font-bold text-slate-900">{totalClasses}</div><div className="text-sm text-slate-600 mt-2">Total Classes</div></div>
        <div className="bg-white p-6 rounded-lg border border-slate-200"><div className="text-3xl font-bold text-green-600">{present}</div><div className="text-sm text-slate-600 mt-2">Present</div></div>
        <div className="bg-white p-6 rounded-lg border border-slate-200"><div className="text-3xl font-bold text-red-600">{absent}</div><div className="text-sm text-slate-600 mt-2">Absent</div></div>
        <div className="bg-white p-6 rounded-lg border border-slate-200"><div className={`text-3xl font-bold ${rate >= 75 ? 'text-green-600' : 'text-red-600'}`}>{rate}%</div><div className="text-sm text-slate-600 mt-2">Attendance %</div></div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Records</h3>
        <div className="space-y-2">
          {studentAttendances.slice(-10).reverse().map((a) => (
            <div key={a.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
              <div className="font-medium text-slate-900">{a.date}</div>
              <div className={`px-3 py-1 rounded text-sm font-semibold ${a.status === 'present' ? 'bg-green-100 text-green-800' : a.status === 'absent' ? 'bg-red-100 text-red-800' : a.status === 'late' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>
                {a.status.charAt(0).toUpperCase() + a.status.slice(1)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HODAttendanceView({ students, attendances }: { students: Student[]; attendances: Attendance[] }) {
  const classStats = students.map(student => {
    const studentAttendances = attendances.filter(a => a.studentId === student.id);
    const present = studentAttendances.filter(a => a.status === 'present').length;
    const absent = studentAttendances.filter(a => a.status === 'absent').length;
    const totalClasses = studentAttendances.length;
    const rate = totalClasses > 0 ? Math.round(((present) / totalClasses) * 100) : 0;
    return { name: student.name, absent, totalClasses, rate };
  });

  const avgAttendance = classStats.length > 0 ? Math.round(classStats.reduce((s, a) => s + a.rate, 0) / classStats.length) : 0;
  const lowAttendance = classStats.filter(s => s.rate < 75);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-slate-900">Department Head Dashboard</h1>
        <p className="text-slate-600 mt-2">Class attendance overview and analytics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg border border-slate-200"><div className="text-3xl font-bold text-slate-900">{students.length}</div><div className="text-sm text-slate-600 mt-2">Total Students</div></div>
        <div className="bg-white p-6 rounded-lg border border-slate-200"><div className="text-3xl font-bold text-green-600">{avgAttendance}%</div><div className="text-sm text-slate-600 mt-2">Average Attendance</div></div>
        <div className="bg-white p-6 rounded-lg border border-slate-200"><div className="text-3xl font-bold text-red-600">{lowAttendance.length}</div><div className="text-sm text-slate-600 mt-2">Low Attendance</div></div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Student Attendance Report</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-4 py-2 text-left font-semibold">Student Name</th>
                <th className="px-4 py-2 text-center font-semibold">Classes</th>
                <th className="px-4 py-2 text-center font-semibold">Absences</th>
                <th className="px-4 py-2 text-center font-semibold">Attendance %</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {classStats.map((s, i) => (
                <tr key={i} className="hover:bg-slate-50">
                  <td className="px-4 py-2 font-medium">{s.name}</td>
                  <td className="px-4 py-2 text-center">{s.totalClasses}</td>
                  <td className="px-4 py-2 text-center text-red-600 font-semibold">{s.absent}</td>
                  <td className="px-4 py-2 text-center"><span className={`px-2 py-1 rounded text-xs font-semibold ${s.rate >= 75 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{s.rate}%</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
