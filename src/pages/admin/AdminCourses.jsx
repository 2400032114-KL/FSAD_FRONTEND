import { useState } from 'react';
import {
  useGetCoursesQuery,
  useCreateCourseMutation,
  useDeleteCourseMutation,
} from '../../store/slices/apiSlice';

import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, Button, Modal, Input, CardSkeleton } from '../../components/ui';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';

export const AdminCourses = () => {
  const { data: courses, isLoading } = useGetCoursesQuery();

  const [createCourse] = useCreateCourseMutation();
  const [deleteCourse] = useDeleteCourseMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    price: '',
    thumbnail: '',
  });

  // ✅ CREATE + UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const coursePayload = { ...formData, published: true };
      if (editId) {
        // update in localStorage since no backend update endpoint
        const lsCourses = JSON.parse(localStorage.getItem('course_courses') || '[]');
        const idx = lsCourses.findIndex(c => c.id === editId);
        if (idx !== -1) lsCourses[idx] = { ...lsCourses[idx], ...coursePayload };
        localStorage.setItem('course_courses', JSON.stringify(lsCourses));
        setEditId(null);
      } else {
        await createCourse(coursePayload).unwrap();
      }

      setIsModalOpen(false);
      setFormData({
        title: '',
        description: '',
        category: '',
        price: '',
        thumbnail: '',
      });
    } catch (err) {
      console.error(err);
      alert('Failed to save course');
    }
  };

  // ✅ DELETE
  const handleDelete = async (id) => {
    if (window.confirm('Delete this course?')) {
      try {
        await deleteCourse(id).unwrap();
      } catch (err) {
        console.error(err);
        alert('Failed to delete course');
      }
    }
  };

  // ✅ EDIT (fill form)
  const handleEdit = (course) => {
    const courseId = course._id || course.id;
    setEditId(courseId);
    setFormData({
      title: course.title,
      description: course.description,
      category: course.category,
      price: course.price,
      thumbnail: course.thumbnail,
    });
    setIsModalOpen(true);
  };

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
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manage Courses</h1>

        <Button onClick={() => {
          setEditId(null);
          setIsModalOpen(true);
        }} className="flex items-center space-x-2">
          <Plus size={20} />
          <span>Create Course</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses?.map((course) => {
          const courseId = course._id || course.id;
          return (
            <Card key={courseId}>
              <img
                src={course.thumbnail || 'https://via.placeholder.com/400x200'}
                alt={course.title}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />

            <h3 className="text-xl font-semibold mb-2">{course.title}</h3>

            <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
              {course.description}
            </p>

            <div className="flex items-center justify-between">
              <span className="text-lg font-bold text-primary-600">
                ${course.price}
              </span>

              <div className="flex space-x-2">
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                  <Eye size={18} />
                </button>

                {/* ✅ EDIT */}
                <button
                  onClick={() => handleEdit(course)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                >
                  <Edit size={18} />
                </button>

                {/* ✅ DELETE */}
                <button
                  onClick={() => handleDelete(courseId)}
                  className="p-2 hover:bg-red-100 dark:hover:bg-red-900 rounded text-red-600"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </Card>
          );
        })}
      </div>

      {/* ✅ MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editId ? "Update Course" : "Create Course"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">

          <Input
            label="Course Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />

          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border"
              rows="4"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full rounded-lg border px-4 py-2 text-sm text-gray-900 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700"
              required
            >
              <option value="">Select category</option>
              <option value="Programming">Programming</option>
              <option value="Marketing">Marketing</option>
              <option value="Business">Business</option>
            </select>
          </div>

          <Input
            label="Price"
            type="number"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            required
          />

          <Input
            label="Thumbnail URL"
            value={formData.thumbnail}
            onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
          />

          <Button type="submit" className="w-full">
            {editId ? "Update Course" : "Create Course"}
          </Button>

        </form>
      </Modal>
    </DashboardLayout>
  );
};