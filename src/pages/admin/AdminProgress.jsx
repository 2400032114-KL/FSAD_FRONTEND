import { useMemo } from 'react';
import { useGetCoursesQuery } from '../../store/slices/apiSlice';
import { getAllAssignments, getAllSubmissions } from '../../utils/assignmentsData';
import { getAllProgress } from '../../utils/progressData';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, CardSkeleton } from '../../components/ui';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';

export const AdminProgress = () => {
  const { data: courses, isLoading } = useGetCoursesQuery();
  const enrollments = JSON.parse(localStorage.getItem('course_enrollments') || '[]');
  const users = JSON.parse(localStorage.getItem('course_users') || '[]');

  const assignments = getAllAssignments();
  const submissions = getAllSubmissions();
  const progress = getAllProgress();

  const studentUsers = useMemo(() => users.filter(u => u.role === 'student'), [users]);

  const courseStats = useMemo(() => {
    if (!courses) return [];
    return courses.map(course => {
      const courseId = course._id || course.id;
      const enrolled = enrollments.filter(e => e.courseId === courseId).length;
      const openAssignments = assignments.filter(a => a.courseId === courseId).length;
      return { title: course.title, enrolled, openAssignments };
    });
  }, [courses, enrollments, assignments]);

  const studentProgressData = useMemo(() => {
    return studentUsers.map(student => {
      const studentEnrollments = enrollments.filter(e => e.studentId === student.id);
      const studentSubmissions = submissions.filter(s => s.studentEmail === student.email);
      const completedLessons = progress.filter(p => p.studentId === student.id && p.completed).length;
      return {
        name: student.name,
        email: student.email,
        courses: studentEnrollments.length,
        completedLessons,
        submittedAssignments: studentSubmissions.length,
      };
    });
  }, [studentUsers, enrollments, submissions, progress]);

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => <CardSkeleton key={i} />)}
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-8">Teacher Progress Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card><p className="text-sm text-gray-500">Students</p><p className="text-3xl font-bold">{studentUsers.length}</p></Card>
        <Card><p className="text-sm text-gray-500">Courses</p><p className="text-3xl font-bold">{courses?.length || 0}</p></Card>
        <Card><p className="text-sm text-gray-500">Assignments</p><p className="text-3xl font-bold">{assignments.length}</p></Card>
        <Card><p className="text-sm text-gray-500">Enrollments</p><p className="text-3xl font-bold">{enrollments.length}</p></Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-semibold mb-4">Course Activity</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={courseStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="title" />
              <YAxis />
              <RechartsTooltip />
              <Bar dataKey="enrolled" fill="#0284c7" name="Enrolled" />
              <Bar dataKey="openAssignments" fill="#10b981" name="Assignments" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold mb-4">Student Progress Detail</h2>
          <div className="space-y-3">
            {studentProgressData.map(student => (
              <div key={student.email} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-semibold">{student.name}</p>
                    <p className="text-sm text-gray-500">{student.email}</p>
                  </div>
                  <span className="text-sm font-medium text-primary-600">{student.courses} courses</span>
                </div>
                <div className="grid grid-cols-3 gap-3 text-sm text-gray-700 dark:text-gray-300">
                  <div><p className="font-semibold">{student.completedLessons}</p><p>Lessons Done</p></div>
                  <div><p className="font-semibold">{student.submittedAssignments}</p><p>Submitted</p></div>
                  <div><p className="font-semibold">{Math.min(100, Math.round((student.completedLessons / 6) * 100))}%</p><p>Completion</p></div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};
