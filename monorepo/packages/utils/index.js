function formatDate(dateString) {
  if (!dateString) return null;
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric'
  });
}

function validateTask(task) {
  if (!task.title || task.title.trim() === '') {
    return { valid: false, error: 'Task title is required' };
  }
  if (task.title.length > 100) {
    return { valid: false, error: 'Title must be under 100 characters' };
  }
  const validPriorities = ['low', 'medium', 'high'];
  if (task.priority && !validPriorities.includes(task.priority)) {
    return { valid: false, error: 'Priority must be low, medium or high' };
  }
  if (task.dueDate && isNaN(new Date(task.dueDate).getTime())) {
    return { valid: false, error: 'Invalid due date' };
  }
  return { valid: true, error: null };
}

function isOverdue(dueDate) {
  if (!dueDate) return false;
  return new Date(dueDate) < new Date();
}

module.exports = { formatDate, validateTask, isOverdue };