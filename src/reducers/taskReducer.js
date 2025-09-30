export const taskReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TASK':
      return [...state, action.payload];
    case 'DELETE_TASK':
      return state.filter(task => task.id !== action.payload);
    case 'EDIT_TASK':
      return state.map(task => task.id === action.payload.id ? action.payload : task);
    case 'TOGGLE_TASK_STATUS':
      return state.map(task => task.id === action.payload ? { ...task, completed: !task.completed } : task);
    case 'REORDER_TASKS':
      return action.payload;
    default:
      return state;
  }
};
