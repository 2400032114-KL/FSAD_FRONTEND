import { useGetCoursesQuery } from '../../store/slices/apiSlice';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, Button, CardSkeleton } from '../../components/ui';
import { Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const MyCourses = () => {
  const { data: courses, isLoading } = useGetCoursesQuery();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => <CardSkeleton key={i} />)}
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-8">All Courses</h1>

      {courses?.length === 0 ? (
        <Card className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            No courses available
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses?.map((course) => (
            <Card key={course.id} className="flex flex-col">
              <img
                src={course.thumbnail || 'https://via.placeholder.com/400x200'}
                alt={course.title}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />

              <h3 className="text-xl font-semibold mb-2">
                {course.title}
              </h3>

              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {course.description}
              </p>

              <div className="mt-auto">
                <Button
                  className="w-full flex items-center justify-center space-x-2"
                  onClick={() => navigate(`/student/course/${course.id}`)}
                >
                  <Play size={16} />
                  <span>View Course</span>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};