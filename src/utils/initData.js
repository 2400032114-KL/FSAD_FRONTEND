// Initialize localStorage with sample data
export const initializeSampleData = () => {
  const STORAGE_KEYS = {
    USERS: 'course_users',
    COURSES: 'course_courses',
    ENROLLMENTS: 'course_enrollments',
  };

  // Sample users
  const sampleUsers = [
    {
      id: '1',
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin',
    },
    {
      id: '2',
      name: 'John Doe',
      email: 'john@example.com',
      password: 'student123',
      role: 'student',
    },
    {
      id: '3',
      name: 'Jane Smith',
      email: 'jane@example.com',
      password: 'student123',
      role: 'student',
    },
  ];

  // Sample courses
  const sampleCourses = [
    {
      id: '1',
      title: 'Introduction to React',
      description: 'Learn the basics of React.js',
      category: 'Programming',
      price: 99,
      instructor: 'John Instructor',
      duration: '4 weeks',
      level: 'Beginner',
    },
    {
      id: '2',
      title: 'Advanced JavaScript',
      description: 'Master advanced JavaScript concepts',
      category: 'Programming',
      price: 149,
      instructor: 'Jane Instructor',
      duration: '6 weeks',
      level: 'Advanced',
    },
    {
      id: '3',
      title: 'Digital Marketing Fundamentals',
      description: 'Learn digital marketing strategies',
      category: 'Marketing',
      price: 79,
      instructor: 'Mark Instructor',
      duration: '3 weeks',
      level: 'Beginner',
    },
  ];

  // Sample enrollments
  const sampleEnrollments = [
    {
      id: '1',
      studentId: '2',
      courseId: '1',
      enrollmentDate: new Date().toISOString(),
      status: 'active',
    },
    {
      id: '2',
      studentId: '3',
      courseId: '2',
      enrollmentDate: new Date().toISOString(),
      status: 'active',
    },
  ];

  // Sample progress
  const sampleProgress = [
    {
      id: '1',
      studentId: '2',
      courseId: '1',
      lessonId: '1',
      completed: true,
      completedAt: new Date().toISOString(),
    },
    {
      id: '2',
      studentId: '2',
      courseId: '1',
      lessonId: '2',
      completed: true,
      completedAt: new Date().toISOString(),
    },
    {
      id: '3',
      studentId: '3',
      courseId: '2',
      lessonId: '3',
      completed: false,
    },
  ];

  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(sampleUsers));
  }

  if (!localStorage.getItem(STORAGE_KEYS.COURSES)) {
    localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(sampleCourses));
  }

  if (!localStorage.getItem(STORAGE_KEYS.ENROLLMENTS)) {
    localStorage.setItem(STORAGE_KEYS.ENROLLMENTS, JSON.stringify(sampleEnrollments));
  }

  if (!localStorage.getItem('course_progress')) {
    localStorage.setItem('course_progress', JSON.stringify(sampleProgress));
  }
};
