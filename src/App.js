import React, { useReducer, useState, useMemo, useCallback } from 'react';
import AddTask from './components/AddTask';
import TaskList from './components/TaskList';
import SearchFilter from './components/SearchFilter';
import ThemeToggle from './components/ThemeToggle';
import { taskReducer } from './reducers/taskReducer';
import './styles.css';

const App = () => {
  const [tasks, dispatch] = useReducer(taskReducer, [], () => {
    const stored = localStorage.getItem('tasks');
    return stored ? JSON.parse(stored) : [];
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [taskToEdit, setTaskToEdit] = useState(null);

  React.useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = useCallback((task) => dispatch({ type: 'ADD_TASK', payload: task }), [dispatch]);
  const deleteTask = useCallback((id) => dispatch({ type: 'DELETE_TASK', payload: id }), [dispatch]);
  const editTask = useCallback((updatedTask) => {
    dispatch({ type: 'EDIT_TASK', payload: updatedTask });
    setTaskToEdit(null);
  }, [dispatch]);
  const toggleStatus = useCallback((id) => dispatch({ type: 'TOGGLE_TASK_STATUS', payload: id }), [dispatch]);

  const reorderTasks = useCallback((reorderedTasks) => {
    dispatch({ type: 'REORDER_TASKS', payload: reorderedTasks });
  }, [dispatch]);

  const startEdit = (task) => setTaskToEdit(task);
  const cancelEdit = () => setTaskToEdit(null);

  const filteredTasks = useMemo(() => 
    tasks.filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = 
        filterStatus === 'all' ||
        (filterStatus === 'completed' && task.completed) ||
        (filterStatus === 'not_completed' && !task.completed);
      return matchesSearch && matchesFilter;
    })
  , [tasks, searchTerm, filterStatus]);

  return (
    <div className="app-container">
      <header>
        <h1>Task Management App</h1>
        <ThemeToggle />
      </header>
      <AddTask addTask={addTask} editTask={editTask} taskToEdit={taskToEdit} cancelEdit={cancelEdit} />
      <SearchFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} filterStatus={filterStatus} setFilterStatus={setFilterStatus} />
      <TaskList tasks={filteredTasks} deleteTask={deleteTask} toggleStatus={toggleStatus} startEdit={startEdit} reorderTasks={reorderTasks} />
    </div>
  );
}

export default App;
