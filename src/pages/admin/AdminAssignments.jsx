import { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, Button, Modal, Input } from '../../components/ui';
import { FileText, Plus } from 'lucide-react';
import { useGetCoursesQuery } from '../../store/slices/apiSlice';
import { getAllAssignments, addAssignment, getAllSubmissions } from '../../utils/assignmentsData';

export const AdminAssignments = () => {
  const { data: courses } = useGetCoursesQuery();
  const users = JSON.parse(localStorage.getItem('course_users') || '[]');

  const [assignments, setAssignments] = useState(getAllAssignments);
  const submissions = getAllSubmissions();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', courseId: '', dueDate: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const updated = addAssignment({ ...formData, assignedBy: 'admin' });
    setAssignments([...updated]);
    setIsModalOpen(false);
    setFormData({ title: '', description: '', courseId: '', dueDate: '' });
  };

  const getStudentName = (email) => users.find(u => u.email === email)?.name || email;

  const getCourseTitle = (courseId) => {
    const lsCourses = JSON.parse(localStorage.getItem('course_courses') || '[]');
    const all = [...(courses || []), ...lsCourses];
    return all.find(c => (c._id || c.id) === courseId)?.title || courseId;
  };

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manage Assignments</h1>
        <Button onClick={() => setIsModalOpen(true)} className="flex items-center space-x-2">
          <Plus size={20} /><span>Assign Assignment</span>
        </Button>
      </div>

      <div className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">All Assignments</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {assignments.map((assignment) => (
            <Card key={assignment.id}>
              <div className="flex items-center space-x-2 mb-2">
                <FileText size={20} />
                <h3 className="font-semibold">{assignment.title}</h3>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Course: {getCourseTitle(assignment.courseId)}</p>
              <p className="text-sm mt-1">{assignment.description}</p>
              <p className="text-sm mt-1 text-gray-500">Due: {new Date(assignment.dueDate).toLocaleDateString()}</p>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-4">Student Submissions</h2>
        <div className="space-y-3">
          {submissions.map((submission) => {
            const assignment = assignments.find(a => a.id === submission.assignmentId);
            return (
              <Card key={submission.id}>
                <p className="font-medium">{getStudentName(submission.studentEmail)}</p>
                <p className="text-sm text-gray-600">Assignment: {assignment?.title}</p>
                <p className="text-sm">Grade: <b>{submission.grade ? `${submission.grade}%` : 'Not graded'}</b></p>
              </Card>
            );
          })}
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Assign Assignment">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Title" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required />
          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
              rows="3"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Course</label>
            <select
              value={formData.courseId}
              onChange={e => setFormData({ ...formData, courseId: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
              required
            >
              <option value="">Select Course</option>
              {(courses || JSON.parse(localStorage.getItem('course_courses') || '[]')).map(c => (
                <option key={c.id || c._id} value={c.id || c._id}>{c.title}</option>
              ))}
            </select>
          </div>
          <Input label="Due Date" type="date" value={formData.dueDate} onChange={e => setFormData({ ...formData, dueDate: e.target.value })} required />
          <Button type="submit" className="w-full">Add Assignment</Button>
        </form>
      </Modal>
    </DashboardLayout>
  );
};
