import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card } from '../../components/ui';
import { BookOpen, Clock, Award, TrendingUp } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip as RechartsTooltip } from 'recharts';
import { useSelector } from 'react-redux';

export const StudentDashboard = () => {
  const user = useSelector(state => state.auth.user);
  const allEnrollments = JSON.parse(localStorage.getItem('course_enrollments') || '[]');
  const enrollments = allEnrollments.filter(e => e.studentId === user?.id);
  const courses = JSON.parse(localStorage.getItem('course_courses') || '[]');

  const stats = [
    { label: 'Enrolled Courses', value: enrollments.length, icon: BookOpen, color: 'bg-blue-500' },
    { label: 'In Progress', value: enrollments.filter(e => e.status !== 'completed').length, icon: Clock, color: 'bg-yellow-500' },
    { label: 'Completed', value: enrollments.filter(e => e.status === 'completed').length, icon: Award, color: 'bg-green-500' },
    { label: 'Avg Progress', value: '75%', icon: TrendingUp, color: 'bg-purple-500' },
  ];

  const chartData = [
    { name: 'Completed', value: enrollments.filter(e => e.status === 'completed').length },
    { name: 'In Progress', value: enrollments.filter(e => e.status !== 'completed').length },
  ];

  const COLORS = ['#10b981', '#f59e0b'];

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-8">My Learning Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <Card key={stat.label} className="flex items-center space-x-4">
            <div className={`${stat.color} p-3 rounded-lg`}>
              <stat.icon className="text-white" size={24} />
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {chartData.some(d => d.value > 0) && (
          <Card>
            <h2 className="text-xl font-semibold mb-4">Course Progress</h2>
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        )}

        <Card>
          <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
          {enrollments.length > 0 ? (
            <div className="space-y-4">
              {enrollments.slice(0, 5).map((enrollment) => {
                const course = courses.find(c => c.id === enrollment.courseId);
                return (
                <div key={enrollment.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium">{course?.title || enrollment.courseId}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Status: {enrollment.status}</p>
                  </div>
                </div>
                );
              })}
            </div>
          ) : (
            <p className="text-gray-600 dark:text-gray-400 text-center py-8">
              No enrolled courses yet. Browse courses to get started!
            </p>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
};
