import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { state, dispatch } = useContext(ThemeContext);

  return (
    <button
      className="theme-toggle-btn"
      onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
      aria-label="Toggle dark/light mode"
    >
      {state.darkMode ? 'Light Mode' : 'Dark Mode'}
    </button>
  );
};

export default ThemeToggle;
