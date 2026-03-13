import { useState, useMemo } from 'react';
import type { Student, Attendance, EmailNotification } from '../types';
import { Send, CheckCircle, AlertCircle, Trash2, Loader2, XCircle } from 'lucide-react';

interface EmailNotificationsProps {
  students: Student[];
  attendances: Attendance[];
  onSendEmails: (notifications: EmailNotification[]) => void;
}

export function EmailNotifications({ students, attendances, onSendEmails }: EmailNotificationsProps) {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [sentNotifications, setSentNotifications] = useState<EmailNotification[]>([]);
  const [includeRemarks, setIncludeRemarks] = useState(true);
  const [sendingIds, setSendingIds] = useState<Set<string>>(new Set());
  const [failedIds, setFailedIds] = useState<Set<string>>(new Set());
  const [isSendingAll, setIsSendingAll] = useState(false);

  const absentStudents = useMemo(() => {
    const dateAttendances = attendances.filter(a => a.date === selectedDate);
    return students
      .filter(student => {
        const attendance = dateAttendances.find(a => a.studentId === student.id);
        return attendance?.status === 'absent';
      })
      .map(student => {
        const attendance = dateAttendances.find(a => a.studentId === student.id);
        return { student, attendance };
      });
  }, [students, attendances, selectedDate]);

  const sendEmail = async (student: Student): Promise<boolean> => {
    setSendingIds(prev => new Set(prev).add(student.id));
    try {
      const res = await fetch('http://127.0.0.1:3001/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: student.name,
          studentEmail: student.email,
          date: selectedDate,
          rollNumber: student.rollNumber,
          className: student.className,
          includeRemarks,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setFailedIds(prev => { const s = new Set(prev); s.delete(student.id); return s; });
        return true;
      } else {
        setFailedIds(prev => new Set(prev).add(student.id));
        return false;
      }
    } catch {
      setFailedIds(prev => new Set(prev).add(student.id));
      return false;
    } finally {
      setSendingIds(prev => { const s = new Set(prev); s.delete(student.id); return s; });
    }
  };

  const handleSendSingle = async (student: Student) => {
    const success = await sendEmail(student);
    if (success) {
      const notif: EmailNotification = {
        id: Math.random().toString(36).substr(2, 9),
        studentId: student.id,
        studentName: student.name,
        studentEmail: student.email,
        date: selectedDate,
        status: 'sent' as const,
        message: '',
        timestamp: new Date().toISOString(),
      };
      setSentNotifications(prev => {
        const already = prev.find(n => n.studentId === student.id && n.date === selectedDate);
        if (already) return prev;
        return [...prev, notif];
      });
      onSendEmails([notif]);
    }
  };

  const handleSendAll = async () => {
    setIsSendingAll(true);
    const pending = absentStudents.filter(
      ({ student }) => !sentNotifications.find(n => n.studentId === student.id && n.date === selectedDate)
    );

    try {
      const results = await fetch('http://127.0.0.1:3001/api/send-bulk-emails', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          students: pending.map(({ student }) => ({
            id: student.id,
            name: student.name,
            email: student.email,
            rollNumber: student.rollNumber,
            className: student.className,
          })),
          date: selectedDate,
          includeRemarks,
        }),
      });
      const data = await results.json();

      const newNotifications: EmailNotification[] = [];
      const newFailed = new Set(failedIds);

      for (const result of data.results) {
        if (result.success) {
          const s = pending.find(p => p.student.id === result.studentId)?.student;
          if (s) {
            newNotifications.push({
              id: Math.random().toString(36).substr(2, 9),
              studentId: s.id,
              studentName: s.name,
              studentEmail: s.email,
              date: selectedDate,
              status: 'sent' as const,
              message: '',
              timestamp: new Date().toISOString(),
            });
            newFailed.delete(s.id);
          }
        } else {
          newFailed.add(result.studentId);
        }
      }

      setSentNotifications(prev => [...prev, ...newNotifications]);
      setFailedIds(newFailed);
      onSendEmails(newNotifications);
    } catch {
      const allFailed = new Set(failedIds);
      pending.forEach(({ student }) => allFailed.add(student.id));
      setFailedIds(allFailed);
    } finally {
      setIsSendingAll(false);
    }
  };

  const handleClearHistory = () => {
    setSentNotifications([]);
    setFailedIds(new Set());
  };

  const stats = {
    todayAbsent: absentStudents.length,
    totalSent: sentNotifications.length,
    unsent: absentStudents.filter(
      ({ student }) => !sentNotifications.find(n => n.studentId === student.id && n.date === selectedDate)
    ).length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Email Notifications</h2>
        <p className="text-sm text-slate-600 mt-1">
          Automatically send absence emails to parents via Gmail
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-red-50 p-4 rounded-lg border border-red-200">
          <div className="text-2xl font-bold text-red-700">{stats.todayAbsent}</div>
          <div className="text-sm text-red-600">Absent Students</div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <div className="text-2xl font-bold text-green-700">{stats.totalSent}</div>
          <div className="text-sm text-green-600">Emails Sent</div>
        </div>
        <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
          <div className="text-2xl font-bold text-orange-700">{stats.unsent}</div>
          <div className="text-sm text-orange-600">Pending</div>
        </div>
      </div>

      {/* Date & Settings */}
      <div className="bg-white p-6 rounded-lg border border-slate-200">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Select Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
            <input
              type="checkbox"
              id="includeRemarks"
              checked={includeRemarks}
              onChange={(e) => setIncludeRemarks(e.target.checked)}
              className="w-4 h-4"
            />
            <label htmlFor="includeRemarks" className="text-sm text-slate-700">
              Include attendance remarks in email
            </label>
          </div>
        </div>
      </div>

      {/* Absent Students List */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">
          Absent Students on {selectedDate}
        </h3>

        {absentStudents.length > 0 ? (
          <div className="space-y-3">
            {absentStudents.map(({ student }) => {
              const alreadySent = sentNotifications.find(
                n => n.studentId === student.id && n.date === selectedDate
              );
              const isSending = sendingIds.has(student.id);
              const hasFailed = failedIds.has(student.id);

              return (
                <div
                  key={student.id}
                  className={`flex items-center justify-between p-4 rounded-lg border transition ${alreadySent
                    ? 'bg-green-50 border-green-200'
                    : hasFailed
                      ? 'bg-red-50 border-red-300'
                      : 'bg-slate-50 border-slate-200 hover:shadow-md'
                    }`}
                >
                  <div className="flex-1">
                    <div className="font-semibold text-slate-900">{student.name}</div>
                    <div className="text-sm text-slate-600">
                      Roll: {student.rollNumber} | Class: {student.className}
                    </div>
                    <div className="text-sm text-slate-500 mt-1">{student.email}</div>
                    {hasFailed && (
                      <div className="text-xs text-red-600 mt-1">Failed — check email address or server</div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {alreadySent ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-200 text-green-700 rounded-full text-sm font-semibold">
                        <CheckCircle size={14} /> Sent
                      </span>
                    ) : isSending ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                        <Loader2 size={14} className="animate-spin" /> Sending...
                      </span>
                    ) : (
                      <button
                        onClick={() => handleSendSingle(student)}
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold transition ${hasFailed
                          ? 'bg-red-600 hover:bg-red-700 text-white'
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                          }`}
                      >
                        {hasFailed ? <><XCircle size={14} /> Retry</> : <><Send size={14} /> Send</>}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8 text-slate-500">
            No absent students on {selectedDate}
          </div>
        )}
      </div>

      {/* Send All Button */}
      {stats.unsent > 0 && (
        <button
          onClick={handleSendAll}
          disabled={isSendingAll}
          className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:opacity-60 text-white font-bold py-3 px-6 rounded-lg transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
        >
          {isSendingAll ? (
            <><Loader2 size={20} className="animate-spin" /> Sending emails...</>
          ) : (
            <><Send size={20} /> Send All {stats.unsent} Email{stats.unsent !== 1 ? 's' : ''} to Parents</>
          )}
        </button>
      )}

      {/* Email History */}
      {sentNotifications.length > 0 && (
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-slate-900">Email History (This Session)</h3>
            <button
              onClick={handleClearHistory}
              className="text-red-600 hover:text-red-700 transition flex items-center gap-1"
            >
              <Trash2 size={16} /> Clear
            </button>
          </div>
          <div className="space-y-3">
            {sentNotifications.map((notification) => (
              <div
                key={notification.id}
                className="flex items-start justify-between p-4 bg-slate-50 rounded-lg border border-slate-200"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle size={16} className="text-green-600" />
                    <div className="font-semibold text-slate-900">{notification.studentName}</div>
                  </div>
                  <div className="text-sm text-slate-600">To: {notification.studentEmail}</div>
                  <div className="text-xs text-slate-500 mt-1">Date: {notification.date}</div>
                </div>
                <span className="inline-block px-3 py-1 bg-green-200 text-green-700 rounded-full text-xs font-semibold">
                  Delivered
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex gap-3">
          <AlertCircle size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-800">
            <p className="font-semibold mb-1">Sending from karthikeyanr359@gmail.com</p>
            <ul className="space-y-1 text-xs">
              <li>Emails are sent directly via Gmail — recipients will see them in their inbox</li>
              <li>Make sure the backend server is running (<code>npm run dev:all</code>)</li>
              <li>If sending fails, check the student's email address is correct</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
