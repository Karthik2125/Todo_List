import React from 'react';
import { FaEdit, FaTrash } from 'react-icons/fa';

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
};

const isDeadlineNear = (dateStr) => {
  if (!dateStr) return false;
  const today = new Date();
  const deadline = new Date(dateStr);
  const diff = (deadline - today) / (1000 * 60 * 60 * 24);
  return diff >= 0 && diff <= 2;
};

const TaskItem = ({ task, deleteTask, toggleStatus, startEdit }) => {
  const deadlineNear = isDeadlineNear(task.deadline);
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <input type="checkbox" checked={task.completed} onChange={() => toggleStatus(task.id)} />
      <span>
        {task.title}
        {task.deadline && (
          <small style={{ marginLeft: 8, color: deadlineNear ? 'red' : '#888', fontWeight: '600' }}>
            (Due: {formatDate(task.deadline)})
          </small>
        )}
      </span>
      <button aria-label="Edit task" onClick={() => startEdit(task)}><FaEdit /></button>
      <button aria-label="Delete task" onClick={() => deleteTask(task.id)}><FaTrash /></button>
    </li>
  );
};

export default TaskItem;
