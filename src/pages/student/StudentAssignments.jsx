import { useState } from 'react';
import { useSelector } from 'react-redux';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, Button } from '../../components/ui';
import { FileText, Upload, CheckCircle, Clock } from 'lucide-react';
import { getAssignmentsForUser, submitAssignment } from '../../utils/assignmentsData';
import { useGetCoursesQuery } from '../../store/slices/apiSlice';

export const StudentAssignments = () => {
  const user = useSelector((state) => state.auth.user);
  const { data: courses } = useGetCoursesQuery();
  const [, setRefreshKey] = useState(0);

  const allEnrollments = JSON.parse(localStorage.getItem('course_enrollments') || '[]');
  const enrolledCourseIds = allEnrollments.filter(e => e.studentId === user?.id).map(e => e.courseId);
  const assignments = getAssignmentsForUser(user?.email || '', enrolledCourseIds);

  const getCourseTitle = (courseId) => {
    const course = courses?.find((c) => (c._id || c.id) === courseId);
    return course ? course.title : courseId;
  };

  const handleSubmit = (assignmentId) => {
    submitAssignment(assignmentId, user?.email);
    setRefreshKey((prev) => prev + 1);
    alert('Assignment submitted successfully!');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300';
      case 'submitted':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300';
      case 'graded':
        return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock size={20} />;
      case 'submitted':
        return <Upload size={20} />;
      case 'graded':
        return <CheckCircle size={20} />;
      default:
        return <FileText size={20} />;
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-8">My Assignments</h1>

      <div className="space-y-4">
        {assignments.map((assignment) => (
          <Card key={assignment.id}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <FileText className="text-primary-600" size={24} />
                  <h3 className="text-xl font-semibold">{assignment.title}</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  Course: {getCourseTitle(assignment.courseId)}
                </p>
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  {assignment.description}
                </p>
                <div className="flex items-center space-x-4 text-sm">
                  <span className="flex items-center space-x-1">
                    <Clock size={16} />
                    <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                  </span>
                  {assignment.submission?.grade && (
                    <span className="font-semibold text-green-600">
                      Grade: {assignment.submission.grade}/100
                    </span>
                  )}
                  {assignment.submission?.feedback && (
                    <span className="text-gray-600">
                      Feedback: {assignment.submission.feedback}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex flex-col items-end space-y-3">
                <span className={`px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-2 ${getStatusColor(assignment.submission?.status || 'pending')}`}>
                  {getStatusIcon(assignment.submission?.status || 'pending')}
                  <span className="capitalize">{assignment.submission?.status || 'pending'}</span>
                </span>
                {(assignment.submission?.status !== 'submitted' && assignment.submission?.status !== 'graded') && (
                  <Button 
                    size="sm" 
                    className="flex items-center space-x-2"
                    onClick={() => handleSubmit(assignment.id)}
                  >
                    <Upload size={16} />
                    <span>Submit</span>
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
};
