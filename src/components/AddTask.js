import React, { useState, useRef, useEffect } from 'react';

const AddTask = ({ addTask, editTask, taskToEdit, cancelEdit }) => {
  const [taskInput, setTaskInput] = useState('');
  const [deadline, setDeadline] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (taskToEdit) {
      setTaskInput(taskToEdit.title);
      setDeadline(taskToEdit.deadline || '');
      inputRef.current.focus();
    } else {
      setTaskInput('');
      setDeadline('');
    }
  }, [taskToEdit]);

  const handleSubmit = e => {
    e.preventDefault();
    if (!taskInput.trim()) return;

    const newTask = { id: taskToEdit ? taskToEdit.id : Date.now(), title: taskInput, completed: false, deadline };

    if (taskToEdit) {
      editTask(newTask);
    } else {
      addTask(newTask);
    }
    setTaskInput('');
    setDeadline('');
  };

  return (
    <form onSubmit={handleSubmit} className="add-task-form">
      <input
        type="text"
        placeholder="Enter task"
        value={taskInput}
        onChange={e => setTaskInput(e.target.value)}
        ref={inputRef}
        required
      />
      <input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} aria-label="Task deadline" />
      <button type="submit">{taskToEdit ? 'Update' : 'Add'}</button>
      {taskToEdit && <button type="button" onClick={cancelEdit}>Cancel</button>}
    </form>
  );
};

export default AddTask;
