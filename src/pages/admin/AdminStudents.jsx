import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card } from '../../components/ui';
import { User } from 'lucide-react';

export const AdminStudents = () => {
  const enrollments = JSON.parse(localStorage.getItem('course_enrollments') || '[]');
  const users = JSON.parse(localStorage.getItem('course_users') || '[]');
  const courses = JSON.parse(localStorage.getItem('course_courses') || '[]');

  const rows = enrollments.map(e => {
    const student = users.find(u => u.id === e.studentId);
    const course = courses.find(c => c.id === e.courseId);
    return { ...e, studentName: student?.name, studentEmail: student?.email, courseTitle: course?.title };
  });

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-8">Student Management</h1>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b dark:border-gray-700">
                <th className="text-left p-4">Student</th>
                <th className="text-left p-4">Course</th>
                <th className="text-left p-4">Enrolled Date</th>
                <th className="text-left p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                        <User size={20} className="text-primary-600" />
                      </div>
                      <div>
                        <p className="font-medium">{row.studentName || 'Student'}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{row.studentEmail}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">{row.courseTitle}</td>
                  <td className="p-4">{new Date(row.enrollmentDate).toLocaleDateString()}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      row.status === 'completed'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                    }`}>
                      {row.status === 'completed' ? 'Completed' : 'In Progress'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </DashboardLayout>
  );
};
