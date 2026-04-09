const ASSIGNMENT_STORAGE_KEY = 'course_assignments';
const SUBMISSION_STORAGE_KEY = 'course_submissions';

const defaultAssignments = [
  {
    id: '1',
    courseId: '1',
    title: 'React Basics Assignment',
    description: 'Create a simple React component',
    dueDate: '2024-12-31',
    assignedBy: 'admin@example.com',
    assignedAt: new Date().toISOString(),
  },
  {
    id: '2',
    courseId: '2',
    title: 'JavaScript Advanced Assignment',
    description: 'Implement advanced JS patterns',
    dueDate: '2024-12-31',
    assignedBy: 'admin@example.com',
    assignedAt: new Date().toISOString(),
  },
];

const defaultSubmissions = [
  {
    id: '1',
    assignmentId: '1',
    studentEmail: 'john@example.com',
    submittedAt: new Date().toISOString(),
    status: 'submitted',
    grade: null,
    feedback: null,
  },
];

const loadAssignments = () => {
  if (typeof window === 'undefined') {
    return defaultAssignments;
  }

  const saved = window.localStorage.getItem(ASSIGNMENT_STORAGE_KEY);
  if (!saved) {
    window.localStorage.setItem(ASSIGNMENT_STORAGE_KEY, JSON.stringify(defaultAssignments));
    return defaultAssignments;
  }

  try {
    return JSON.parse(saved);
  } catch {
    window.localStorage.setItem(ASSIGNMENT_STORAGE_KEY, JSON.stringify(defaultAssignments));
    return defaultAssignments;
  }
};

const loadSubmissions = () => {
  if (typeof window === 'undefined') {
    return defaultSubmissions;
  }

  const saved = window.localStorage.getItem(SUBMISSION_STORAGE_KEY);
  if (!saved) {
    window.localStorage.setItem(SUBMISSION_STORAGE_KEY, JSON.stringify(defaultSubmissions));
    return defaultSubmissions;
  }

  try {
    return JSON.parse(saved);
  } catch {
    window.localStorage.setItem(SUBMISSION_STORAGE_KEY, JSON.stringify(defaultSubmissions));
    return defaultSubmissions;
  }
};

const saveAssignments = (assignments) => {
  window.localStorage.setItem(ASSIGNMENT_STORAGE_KEY, JSON.stringify(assignments));
};

const saveSubmissions = (submissions) => {
  window.localStorage.setItem(SUBMISSION_STORAGE_KEY, JSON.stringify(submissions));
};

const getAllAssignments = () => loadAssignments();

const getAssignmentsForCourses = (courseIds) => {
  const assignments = loadAssignments();
  return assignments.filter((assignment) => courseIds.includes(assignment.courseId));
};

const getAssignmentsForUser = (email, enrolledCourseIds) => {
  const assignments = getAssignmentsForCourses(enrolledCourseIds);
  const submissions = loadSubmissions();
  return assignments.map((assignment) => {
    const submission = submissions.find((sub) => sub.assignmentId === assignment.id && sub.studentEmail === email);
    return {
      ...assignment,
      submission: submission || null,
    };
  });
};

const addAssignment = (assignment) => {
  const assignments = loadAssignments();
  const newAssignment = {
    ...assignment,
    id: Date.now().toString(),
    assignedAt: new Date().toISOString(),
  };
  assignments.push(newAssignment);
  saveAssignments(assignments);
  return assignments;
};

const submitAssignment = (assignmentId, studentEmail) => {
  const submissions = loadSubmissions();
  const existing = submissions.find((sub) => sub.assignmentId === assignmentId && sub.studentEmail === studentEmail);
  if (existing) {
    existing.submittedAt = new Date().toISOString();
    existing.status = 'submitted';
  } else {
    submissions.push({
      id: Date.now().toString(),
      assignmentId,
      studentEmail,
      submittedAt: new Date().toISOString(),
      status: 'submitted',
      grade: null,
      feedback: null,
    });
  }
  saveSubmissions(submissions);
  return submissions;
};

const gradeAssignment = (assignmentId, studentEmail, grade, feedback) => {
  const submissions = loadSubmissions();
  const submission = submissions.find((sub) => sub.assignmentId === assignmentId && sub.studentEmail === studentEmail);
  if (submission) {
    submission.grade = grade;
    submission.feedback = feedback;
    submission.status = 'graded';
    saveSubmissions(submissions);
  }
  return submissions;
};

const getAllSubmissions = () => loadSubmissions();

export { 
  getAllAssignments, 
  getAssignmentsForUser, 
  addAssignment, 
  submitAssignment, 
  gradeAssignment, 
  getAllSubmissions,
  saveAssignments,
  loadAssignments,
  loadSubmissions
};