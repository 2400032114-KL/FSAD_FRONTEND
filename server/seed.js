import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Course from './models/Course.js';
import Enrollment from './models/Enrollment.js';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/course_management');
    console.log('📦 Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Course.deleteMany({});
    await Enrollment.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Sample users
    const users = [
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
        role: 'admin',
      },
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'student123',
        role: 'student',
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'student123',
        role: 'student',
      },
    ];

    // Sample courses
    const courses = [
      {
        title: 'Introduction to React',
        description: 'Learn the basics of React.js',
        category: 'Programming',
        price: 99,
        instructor: 'John Instructor',
        duration: '4 weeks',
        level: 'Beginner',
      },
      {
        title: 'Advanced JavaScript',
        description: 'Master advanced JavaScript concepts',
        category: 'Programming',
        price: 149,
        instructor: 'Jane Instructor',
        duration: '6 weeks',
        level: 'Advanced',
      },
      {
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
    const enrollments = [
      {
        studentId: 'john@example.com',
        courseId: 'Introduction to React',
        enrollmentDate: new Date(),
        status: 'active',
      },
      {
        studentId: 'jane@example.com',
        courseId: 'Advanced JavaScript',
        enrollmentDate: new Date(),
        status: 'active',
      },
    ];

    await User.insertMany(users);
    await Course.insertMany(courses);
    await Enrollment.insertMany(enrollments);

    console.log('✅ Sample data seeded successfully');
    console.log('\n🎉 Database seeded successfully!');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
