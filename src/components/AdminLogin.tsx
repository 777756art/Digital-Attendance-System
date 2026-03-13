import { useState } from 'react';
import { LogIn, Shield } from 'lucide-react';
import type { Admin } from '../types';

interface AdminLoginProps {
  admins: Admin[];
  onLogin: (admin: Admin) => void;
}

export function AdminLogin({ admins, onLogin }: AdminLoginProps) {
  const [selectedAdmin, setSelectedAdmin] = useState<string | null>(null);
  const [userType, setUserType] = useState<'admin' | 'student' | 'hod'>('admin');

  const handleLogin = () => {
    if (userType === 'hod' && selectedAdmin === 'hod-main') {
      const hodAdmin: Admin = {
        id: 'hod',
        name: 'Department Head',
        email: 'hod@school.edu',
        role: 'hod',
        department: 'Administration',
      };
      onLogin(hodAdmin);
    } else if (userType === 'student' && selectedAdmin) {
      const studentAdmin: Admin = {
        id: selectedAdmin,
        name: admins.find(a => a.id === selectedAdmin)?.name || 'Student',
        email: admins.find(a => a.id === selectedAdmin)?.email || '',
        role: 'student',
        department: 'Students',
        studentId: selectedAdmin,
      };
      onLogin(studentAdmin);
    } else if (userType === 'admin') {
      const admin = admins.find(a => a.id === selectedAdmin);
      if (admin) onLogin(admin);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield size={40} className="text-blue-400" />
            <h1 className="text-3xl font-bold text-white">DSAMS</h1>
          </div>
          <p className="text-slate-300 text-lg">Digital Student Attendance Management</p>
          <p className="text-slate-400 mt-2">Select your role and account to continue</p>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <button
            onClick={() => { setUserType('admin'); setSelectedAdmin(null); }}
            className={userType === 'admin' ? 'p-4 rounded-lg border-2 border-blue-500 bg-blue-50 text-blue-700 font-semibold transition-all' : 'p-4 rounded-lg border-2 border-slate-600 bg-slate-800 text-slate-300 hover:border-slate-500 font-semibold transition-all'}
          >
            Admin
          </button>
          <button
            onClick={() => { setUserType('hod'); setSelectedAdmin(null); }}
            className={userType === 'hod' ? 'p-4 rounded-lg border-2 border-purple-500 bg-purple-50 text-purple-700 font-semibold transition-all' : 'p-4 rounded-lg border-2 border-slate-600 bg-slate-800 text-slate-300 hover:border-slate-500 font-semibold transition-all'}
          >
            HOD
          </button>
          <button
            onClick={() => { setUserType('student'); setSelectedAdmin(null); }}
            className={userType === 'student' ? 'p-4 rounded-lg border-2 border-green-500 bg-green-50 text-green-700 font-semibold transition-all' : 'p-4 rounded-lg border-2 border-slate-600 bg-slate-800 text-slate-300 hover:border-slate-500 font-semibold transition-all'}
          >
            Student
          </button>
        </div>

        {userType === 'admin' && (
          <div className="space-y-4 mb-8">
            {admins.map((admin) => (
              <button
                key={admin.id}
                onClick={() => setSelectedAdmin(admin.id)}
                className={selectedAdmin === admin.id ? 'w-full p-6 rounded-xl border-2 border-blue-500 bg-blue-50 transition-all text-left' : 'w-full p-6 rounded-xl border-2 border-slate-600 bg-slate-800 hover:border-slate-500 transition-all text-left'}
              >
                <div className={selectedAdmin === admin.id ? 'text-lg font-bold text-blue-600' : 'text-lg font-bold text-white'}>
                  {admin.name}
                </div>
                <div className="text-sm mt-1">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300">
                    Administrator
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {userType === 'hod' && (
          <div className="space-y-4 mb-8 p-6 bg-slate-800 rounded-lg border border-slate-700">
            <button
              onClick={() => setSelectedAdmin('hod-main')}
              className={selectedAdmin === 'hod-main' ? 'w-full p-6 rounded-xl border-2 border-purple-500 bg-purple-50 transition-all text-left' : 'w-full p-6 rounded-xl border-2 border-slate-600 bg-slate-700 hover:border-slate-500 transition-all text-left'}
            >
              <div className={selectedAdmin === 'hod-main' ? 'text-lg font-bold text-purple-600' : 'text-lg font-bold text-white'}>
                Department Head Portal
              </div>
            </button>
          </div>
        )}

        {userType === 'student' && (
          <div className="space-y-4 mb-8 p-6 bg-slate-800 rounded-lg border border-slate-700">
            <select
              value={selectedAdmin || ''}
              onChange={(e) => setSelectedAdmin(e.target.value)}
              className="w-full p-3 bg-slate-700 border border-slate-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">-- Select your name --</option>
              {admins.map((admin) => (
                <option key={admin.id} value={admin.id}>
                  {admin.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {selectedAdmin && (
          <button
            onClick={handleLogin}
            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            <LogIn size={20} />
            Login
          </button>
        )}

        <div className="mt-8 p-4 bg-slate-800 rounded-lg border border-slate-700">
          <div className="text-slate-300 text-sm">
            <p className="font-semibold text-slate-200 mb-2">Available Roles:</p>
            <ul className="space-y-1 text-xs">
              <li>Admin: Manage attendance and students</li>
              <li>HOD: View department-wide analytics</li>
              <li>Student: View personal attendance</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
