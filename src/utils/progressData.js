const PROGRESS_STORAGE_KEY = 'course_progress';

const loadProgress = () => {
  if (typeof window === 'undefined') {
    return [];
  }

  const saved = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
  if (!saved) {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify([]));
    return [];
  }

  try {
    return JSON.parse(saved);
  } catch {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify([]));
    return [];
  }
};

const saveProgress = (progress) => {
  window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
};

const getProgressForUser = (studentId) => {
  const progress = loadProgress();
  return progress.filter((p) => p.studentId === studentId);
};

const updateProgress = (studentId, courseId, lessonId, completed) => {
  const progress = loadProgress();
  const existing = progress.find((p) => p.studentId === studentId && p.courseId === courseId && p.lessonId === lessonId);
  if (existing) {
    existing.completed = completed;
    if (completed) {
      existing.completedAt = new Date().toISOString();
    }
  } else if (completed) {
    progress.push({
      id: Date.now().toString(),
      studentId,
      courseId,
      lessonId,
      completed: true,
      completedAt: new Date().toISOString(),
    });
  }
  saveProgress(progress);
  return progress;
};

const getAllProgress = () => loadProgress();

export { getProgressForUser, updateProgress, getAllProgress, loadProgress };