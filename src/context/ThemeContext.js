import React, { createContext, useReducer, useEffect } from 'react';

const initialState = {
  darkMode: false,
};

const ThemeContext = createContext();

const themeReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return { darkMode: !state.darkMode };
    case 'SET_THEME':
      return { darkMode: action.payload };
    default:
      return state;
  }
};

const ThemeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(themeReducer, initialState, () => {
    const saved = localStorage.getItem('darkMode');
    return saved ? { darkMode: JSON.parse(saved) } : initialState;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(state.darkMode));
    document.body.className = state.darkMode ? 'dark' : 'light';
  }, [state.darkMode]);

  return <ThemeContext.Provider value={{ state, dispatch }}>{children}</ThemeContext.Provider>;
};

export { ThemeContext, ThemeProvider };
