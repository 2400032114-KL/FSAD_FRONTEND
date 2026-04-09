import { useGetCoursesQuery } from '../../store/slices/apiSlice';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, CardSkeleton } from '../../components/ui';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer } from 'recharts';
import { getAllProgress } from '../../utils/progressData';

export const AdminAnalytics = () => {
  const { data: courses, isLoading } = useGetCoursesQuery();
  const enrollments = JSON.parse(localStorage.getItem('course_enrollments') || '[]');
  const users = JSON.parse(localStorage.getItem('course_users') || '[]');
  const progress = getAllProgress();

  const enrollmentTrend = [
    { month: 'Jan', enrollments: 45 },
    { month: 'Feb', enrollments: 52 },
    { month: 'Mar', enrollments: 61 },
    { month: 'Apr', enrollments: 70 },
    { month: 'May', enrollments: 85 },
    { month: 'Jun', enrollments: 95 },
  ];

  const categoryData = [
    { name: 'Programming', value: 35 },
    { name: 'Design', value: 25 },
    { name: 'Business', value: 20 },
    { name: 'Marketing', value: 20 },
  ];

  const COLORS = ['#0284c7', '#10b981', '#f59e0b', '#ef4444'];

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map(i => <CardSkeleton key={i} />)}
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-8">Analytics & Reports</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <h2 className="text-xl font-semibold mb-4">Enrollment Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={enrollmentTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <RechartsTooltip />
              <Legend />
              <Line type="monotone" dataKey="enrollments" stroke="#0284c7" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold mb-4">Course Categories</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <RechartsTooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Top Performing Courses</h2>
          <span className="text-sm text-gray-500">Total enrollments: {enrollments.length}</span>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={courses?.slice(0, 6).map(c => ({
            name: c.title.substring(0, 20),
            students: c.enrolledCount || 0,
          }))}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <RechartsTooltip />
            <Bar dataKey="students" fill="#0284c7" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card className="mt-6">
        <h2 className="text-xl font-semibold mb-4">Student Progress Overview</h2>
        <div className="space-y-4">
          {users.filter(u => u.role === 'student').map(student => {
            const studentProgress = progress.filter(p => p.studentId === student.id);
            const completedLessons = studentProgress.filter(p => p.completed).length;
            const totalLessons = 6;
            const completionRate = Math.round((completedLessons / totalLessons) * 100);
            return (
              <div key={student.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h3 className="font-medium">{student.name}</h3>
                  <p className="text-sm text-gray-600">{student.email}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold">{completionRate}%</div>
                  <div className="text-sm text-gray-600">{completedLessons}/{totalLessons} lessons</div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </DashboardLayout>
  );
};
